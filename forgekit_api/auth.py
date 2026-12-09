from __future__ import annotations

import hashlib
import json
import os
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler

from forgekit_api.http import ApiError
from forgekit_api.redis_client import expect_int, redis_command

DAILY_LIMIT = 1000
USAGE_TTL_SECONDS = 172800


def require_account(handler: BaseHTTPRequestHandler) -> dict[str, str]:
    presented = _presented_key(handler)
    if not presented:
        raise ApiError(401, "Missing API key.")
    if not presented.startswith("fk_") or len(presented) > 200:
        raise ApiError(401, "Invalid API key.")
    digest = keyed_digest(presented)
    stored = redis_command("GET", f"fk:key:{digest}")
    record = _record(stored)
    if record is None:
        raise ApiError(401, "Invalid API key.")
    _bump_daily(digest)
    return record


def keyed_digest(secret: str) -> str:
    material = f"{_pepper()}:{secret}".encode("utf-8")
    return hashlib.sha256(material).hexdigest()


def _presented_key(handler: BaseHTTPRequestHandler) -> str:
    authorization = handler.headers.get("Authorization") or ""
    scheme, _, rest = authorization.partition(" ")
    if scheme.lower() == "bearer" and rest.strip():
        return rest.strip()
    header = handler.headers.get("X-Api-Key")
    if header and header.strip():
        return header.strip()
    return ""


def _record(stored: object) -> dict[str, str] | None:
    if not isinstance(stored, str) or not stored:
        return None
    try:
        parsed = json.loads(stored)
    except json.JSONDecodeError:
        return None
    if not isinstance(parsed, dict):
        return None
    email = parsed.get("email")
    if not isinstance(email, str) or not email:
        return None
    return {"email": email, "plan": "free"}


def _bump_daily(digest: str) -> None:
    day = datetime.now(timezone.utc).strftime("%Y%m%d")
    key = f"fk:usage:{digest}:{day}"
    count = expect_int(redis_command("INCR", key))
    redis_command("EXPIRE", key, str(USAGE_TTL_SECONDS))
    if count > DAILY_LIMIT:
        raise ApiError(
            429,
            "Daily request limit reached.",
            {"Retry-After": str(_seconds_until_utc_midnight())},
        )


def _pepper() -> str:
    value = os.environ.get("FORGEKIT_KEY_PEPPER", "").strip()
    if not value:
        raise ApiError(500, "API key verification is not configured.")
    return value


def _seconds_until_utc_midnight() -> int:
    now = datetime.now(timezone.utc)
    tomorrow = (now + timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)
    return max(1, int((tomorrow - now).total_seconds()))
