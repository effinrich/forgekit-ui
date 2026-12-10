from __future__ import annotations

import json
import os
import urllib.error
import urllib.request

from forgekit_api.http import ApiError


def send_magic_link(email: str, link: str) -> None:
    from_email = os.environ.get("RESEND_FROM_EMAIL", "").strip()
    api_key = os.environ.get("RESEND_API_KEY", "").strip()
    if not from_email or not api_key:
        raise ApiError(500, "Email sending is not configured.")
    safe_link = _escape(link)
    payload = {
        "from": from_email,
        "to": [email],
        "subject": "Your ForgeKit API key link",
        "text": (
            "Use this link to create your ForgeKit API key. "
            f"It expires in 15 minutes.\n\n{link}\n"
        ),
        "html": (
            "<p>Use this link to create your ForgeKit API key. It expires in 15 minutes.</p>"
            f'<p><a href="{safe_link}">Create API key</a></p>'
        ),
    }
    request = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "forgekit-api",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            response.read()
    except urllib.error.HTTPError as exc:
        raise _resend_error(exc) from exc
    except (urllib.error.URLError, TimeoutError) as exc:
        raise ApiError(502, "Could not send the magic link.") from exc


def _resend_error(exc: urllib.error.HTTPError) -> ApiError:
    raw = exc.read().decode("utf-8", "replace")[:500]
    message = "Could not send the magic link."
    try:
        parsed = json.loads(raw)
    except json.JSONDecodeError:
        parsed = None
    if isinstance(parsed, dict):
        provider = parsed.get("message")
        if isinstance(provider, str) and 0 < len(provider) <= 240:
            lower = provider.lower()
            if "re_" not in lower and "bearer " not in lower:
                message = provider
    return ApiError(502, message)


def _escape(value: str) -> str:
    return (
        value.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )
