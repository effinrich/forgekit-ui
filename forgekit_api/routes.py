from __future__ import annotations

from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit

from forgekit_api.auth import require_account
from forgekit_api.catalog import (
    get_block,
    get_component,
    get_tokens,
    list_blocks,
    list_components,
    search_components,
)
from forgekit_api.http import ApiError, query_value, read_json, resource_id, send_html, send_json, wants_json
from forgekit_api.keys import claim_key, claim_page, request_key
from forgekit_api.openapi_spec import build_openapi
from forgekit_api.validate import validate_snippet

MAX_CODE_CHARS = 100_000
MAX_ID_CHARS = 80


def route_account(handler: BaseHTTPRequestHandler) -> None:
    account = require_account(handler)
    send_json(handler, 200, {"plan": account["plan"], "email": account["email"]})


def route_request_key(handler: BaseHTTPRequestHandler) -> None:
    body = read_json(handler)
    email = body.get("email")
    if not isinstance(email, str):
        raise ApiError(400, "Enter a valid email address.")
    request_key(email)
    send_json(handler, 200, {"ok": True})


def route_claim_key(handler: BaseHTTPRequestHandler) -> None:
    token = query_value(handler, "token")
    if token is None or not token.strip():
        raise ApiError(400, "Missing token.")
    if len(token) > 200:
        raise ApiError(400, "This link is invalid or has expired.")
    api_key = claim_key(token)
    if wants_json(handler):
        send_json(handler, 200, {"key": api_key})
        return
    send_html(handler, 200, claim_page(api_key))


def route_components(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    send_json(
        handler,
        200,
        list_components(query_value(handler, "category"), query_value(handler, "recipeType")),
    )


def route_component_search(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    _send_component_search(handler)


def _send_component_search(handler: BaseHTTPRequestHandler) -> None:
    query = query_value(handler, "q")
    if query is None:
        raise ApiError(400, "Query parameter q is required.")
    if len(query) > 200:
        raise ApiError(400, "Query parameter q is too long.")
    send_json(handler, 200, search_components(query))


def route_component(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    path = urlsplit(handler.path).path.rstrip("/")
    component_id = resource_id(handler, "components")
    if path.endswith("/components/search") or component_id == "search":
        _send_component_search(handler)
        return
    component_id = _bounded_id(component_id, "component")
    send_json(handler, 200, get_component(component_id))


def route_blocks(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    send_json(handler, 200, list_blocks(query_value(handler, "category")))


def route_block(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    block_id = _bounded_id(resource_id(handler, "blocks"), "block")
    send_json(handler, 200, get_block(block_id))


def route_tokens(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    send_json(handler, 200, get_tokens())


def route_validate(handler: BaseHTTPRequestHandler) -> None:
    require_account(handler)
    body = read_json(handler)
    code = body.get("code")
    if not isinstance(code, str):
        raise ApiError(400, "Body must include code.")
    if len(code) > MAX_CODE_CHARS:
        raise ApiError(400, "Code is too large.")
    send_json(handler, 200, validate_snippet(code))


def route_openapi(handler: BaseHTTPRequestHandler) -> None:
    send_json(handler, 200, build_openapi(), {"Cache-Control": "public, max-age=300"})


def _bounded_id(value: str, label: str) -> str:
    cleaned = value.strip()
    if not cleaned:
        raise ApiError(400, f"Missing {label} id.")
    if len(cleaned) > MAX_ID_CHARS:
        raise ApiError(400, f"{label.capitalize()} id is too long.")
    return cleaned
