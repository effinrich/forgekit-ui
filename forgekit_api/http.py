from __future__ import annotations

import json
from http.server import BaseHTTPRequestHandler
from typing import Any
from urllib.parse import parse_qs, unquote, urlsplit

MAX_BODY_BYTES = 200_000

DEFAULT_HEADERS = (
    ("Access-Control-Allow-Origin", "*"),
    ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"),
    ("Access-Control-Allow-Headers", "Authorization, X-Api-Key, Content-Type, Accept"),
    ("Access-Control-Max-Age", "86400"),
    ("X-Content-Type-Options", "nosniff"),
    ("Referrer-Policy", "no-referrer"),
    ("X-Robots-Tag", "noindex"),
    ("Cache-Control", "no-store"),
)

PATH_HEADERS = (
    "x-vercel-original-url",
    "x-invoke-path",
    "x-original-url",
    "x-forwarded-uri",
)


class ApiError(Exception):
    def __init__(
        self,
        status: int,
        message: str,
        headers: dict[str, str] | None = None,
    ) -> None:
        super().__init__(message)
        self.status = status
        self.message = message
        self.headers = headers or {}


def query_value(handler: BaseHTTPRequestHandler, name: str) -> str | None:
    values = parse_qs(urlsplit(handler.path).query, keep_blank_values=True).get(name)
    if not values:
        return None
    return values[0]


def resource_id(handler: BaseHTTPRequestHandler, collection: str) -> str:
    parsed = urlsplit(handler.path)
    from_query = _first_query(parsed.query)
    if from_query:
        return from_query
    from_path = _id_from_path(parsed.path, collection)
    if from_path:
        return from_path
    for header in PATH_HEADERS:
        raw = handler.headers.get(header)
        if not raw:
            continue
        header_url = urlsplit(raw)
        from_header_query = _first_query(header_url.query)
        if from_header_query:
            return from_header_query
        from_header_path = _id_from_path(header_url.path, collection)
        if from_header_path:
            return from_header_path
    return ""


def wants_json(handler: BaseHTTPRequestHandler) -> bool:
    if query_value(handler, "format") == "json":
        return True
    accept = (handler.headers.get("Accept") or "").lower()
    return "application/json" in accept


def read_json(handler: BaseHTTPRequestHandler) -> dict[str, Any]:
    length_header = handler.headers.get("Content-Length")
    try:
        length = int(length_header or "0")
    except ValueError as exc:
        raise ApiError(400, "Request body must be JSON.") from exc
    if length < 0 or length > MAX_BODY_BYTES:
        raise ApiError(413, "Request body is too large.")
    raw = handler.rfile.read(length) if length else b""
    if not raw.strip():
        return {}
    try:
        parsed = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ApiError(400, "Request body must be JSON.") from exc
    if not isinstance(parsed, dict):
        raise ApiError(400, "Request body must be a JSON object.")
    return parsed


def send_json(
    handler: BaseHTTPRequestHandler,
    status: int,
    payload: object,
    headers: dict[str, str] | None = None,
) -> None:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    _write_headers(
        handler,
        {"Content-Type": "application/json; charset=utf-8", "Content-Length": str(len(body))},
        headers,
    )
    handler.end_headers()
    handler.wfile.write(body)


def send_html(
    handler: BaseHTTPRequestHandler,
    status: int,
    markup: str,
    headers: dict[str, str] | None = None,
) -> None:
    body = markup.encode("utf-8")
    handler.send_response(status)
    _write_headers(
        handler,
        {"Content-Type": "text/html; charset=utf-8", "Content-Length": str(len(body))},
        headers,
    )
    handler.end_headers()
    handler.wfile.write(body)


def send_empty(
    handler: BaseHTTPRequestHandler,
    status: int,
    headers: dict[str, str] | None = None,
) -> None:
    handler.send_response(status)
    _write_headers(handler, {"Content-Length": "0"}, headers)
    handler.end_headers()


def _write_headers(
    handler: BaseHTTPRequestHandler,
    required: dict[str, str],
    extra: dict[str, str] | None = None,
) -> None:
    merged = dict(required)
    if extra:
        merged.update(extra)
    overrides = {key.lower() for key in merged}
    for key, value in DEFAULT_HEADERS:
        if key.lower() in overrides:
            continue
        handler.send_header(key, value)
    for key, value in merged.items():
        handler.send_header(key, value)


def _first_query(query: str) -> str:
    values = parse_qs(query, keep_blank_values=True).get("id")
    if not values:
        return ""
    return values[0].strip()


def _id_from_path(path: str, collection: str) -> str:
    parts = [unquote(part) for part in path.split("/") if part]
    if collection not in parts:
        return ""
    index = parts.index(collection)
    if index + 1 >= len(parts):
        return ""
    candidate = parts[index + 1].strip()
    if not candidate or candidate == "search":
        return ""
    if candidate.startswith("[") and candidate.endswith("]"):
        return ""
    return candidate
