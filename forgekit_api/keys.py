from __future__ import annotations

import hashlib
import html
import json
import os
import re
import secrets
from datetime import datetime, timezone
from urllib.parse import quote

from forgekit_api.auth import keyed_digest
from forgekit_api.emailer import send_magic_link
from forgekit_api.http import ApiError
from forgekit_api.redis_client import expect_int, redis_command, redis_getdel

MAGIC_TTL_SECONDS = 15 * 60
MAIL_LIMIT = 10
MAIL_WINDOW_SECONDS = 3600
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def request_key(email: str) -> None:
    normalized = normalize_email(email)
    app_url = os.environ.get("APP_URL", "").strip().rstrip("/")
    if not app_url:
        raise ApiError(500, "APP_URL is not configured.")
    _bump_mail(normalized)
    token = secrets.token_urlsafe(32)
    magic_key = ""
    try:
        magic_key = f"fk:magic:{keyed_digest(token)}"
        redis_command("SET", magic_key, normalized, "EX", str(MAGIC_TTL_SECONDS))
        send_magic_link(normalized, f"{app_url}/keys?token={quote(token)}")
    except ApiError:
        _debit_mail(normalized)
        if magic_key:
            try:
                redis_command("DEL", magic_key)
            except ApiError:
                pass
        raise


def claim_key(token: str) -> str:
    stored = redis_getdel(f"fk:magic:{keyed_digest(token.strip())}")
    if not isinstance(stored, str) or not stored:
        raise ApiError(400, "This link is invalid or has expired.")
    api_key = "fk_live_" + secrets.token_urlsafe(32)
    record = json.dumps(
        {
            "email": stored,
            "plan": "free",
            "createdAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        },
        separators=(",", ":"),
    )
    redis_command("SET", f"fk:key:{keyed_digest(api_key)}", record)
    return api_key


def claim_page(api_key: str) -> str:
    safe = html.escape(api_key, quote=True)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ForgeKit API key</title>
<style>
body {{ font-family: "Segoe UI", sans-serif; margin: 3rem auto; max-width: 40rem; padding: 0 1rem; color: #111; }}
code {{ display: block; padding: 1rem; background: #f4f4f5; word-break: break-all; }}
p code {{ display: inline; padding: 0; background: transparent; }}
</style>
</head>
<body>
<h1>Your ForgeKit API key</h1>
<p>Copy this key now. ForgeKit shows it once.</p>
<code>{safe}</code>
<p>Send it as <code>Authorization: Bearer</code> or <code>X-Api-Key</code>.</p>
</body>
</html>
"""


def normalize_email(email: str) -> str:
    normalized = email.strip().lower()
    if len(normalized) > 254 or not EMAIL_RE.fullmatch(normalized):
        raise ApiError(400, "Enter a valid email address.")
    return normalized


def _bump_mail(email: str) -> None:
    count = expect_int(redis_command("INCR", _mail_key(email)))
    redis_command("EXPIRE", _mail_key(email), str(MAIL_WINDOW_SECONDS))
    if count > MAIL_LIMIT:
        raise ApiError(429, "Too many key emails for this address. Try again later.")


def _debit_mail(email: str) -> None:
    try:
        redis_command("DECR", _mail_key(email))
    except ApiError:
        return


def _mail_key(email: str) -> str:
    digest = hashlib.sha256(email.encode("utf-8")).hexdigest()
    hour = datetime.now(timezone.utc).strftime("%Y%m%d%H")
    return f"fk:mail:{digest}:{hour}"
