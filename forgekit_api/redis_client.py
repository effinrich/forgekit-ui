from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from typing import Any

from forgekit_api.http import ApiError


class RedisError(Exception):
    def __init__(self, detail: str) -> None:
        super().__init__(detail)
        self.detail = detail


def redis_command(*parts: str) -> Any:
    try:
        return _execute(*parts)
    except RedisError as exc:
        sys.stderr.write("redis command failed\n")
        raise ApiError(503, "Key store is unavailable.") from exc


def redis_getdel(key: str) -> Any:
    try:
        return _execute("GETDEL", key)
    except RedisError as exc:
        if "unknown" not in exc.detail.lower():
            sys.stderr.write("redis command failed\n")
            raise ApiError(503, "Key store is unavailable.") from exc
        try:
            stored = _execute("GET", key)
            if stored is not None:
                _execute("DEL", key)
        except RedisError as nested:
            sys.stderr.write("redis command failed\n")
            raise ApiError(503, "Key store is unavailable.") from nested
        return stored


def expect_int(value: object) -> int:
    if isinstance(value, bool) or value is None:
        raise ApiError(503, "Key store is unavailable.")
    if isinstance(value, int):
        return value
    if isinstance(value, str):
        try:
            return int(value)
        except ValueError as exc:
            raise ApiError(503, "Key store is unavailable.") from exc
    raise ApiError(503, "Key store is unavailable.")


def _execute(*parts: str) -> Any:
    url, token = _config()
    request = urllib.request.Request(
        url,
        data=json.dumps(list(parts)).encode("utf-8"),
        method="POST",
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "forgekit-api",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            raw = response.read()
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:300]
        sys.stderr.write(f"redis HTTP {exc.code}\n")
        raise RedisError(detail) from exc
    except urllib.error.URLError as exc:
        sys.stderr.write("redis connection failed\n")
        raise RedisError("connection failed") from exc
    try:
        payload = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise RedisError("invalid response") from exc
    if isinstance(payload, dict) and payload.get("error"):
        raise RedisError(str(payload.get("error"))[:300])
    if isinstance(payload, dict) and "result" in payload:
        return payload["result"]
    return payload


def _config() -> tuple[str, str]:
    url = os.environ.get("KV_REST_API_URL", "").strip().rstrip("/")
    token = os.environ.get("KV_REST_API_TOKEN", "").strip()
    if not url or not token:
        raise ApiError(500, "Key store is not configured.")
    return url, token
