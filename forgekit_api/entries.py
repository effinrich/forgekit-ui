from __future__ import annotations

import traceback
from collections.abc import Callable
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit

from forgekit_api.http import ApiError, send_empty, send_json

Route = Callable[[BaseHTTPRequestHandler], None]


def bind(*, get: Route | None = None, post: Route | None = None) -> type[BaseHTTPRequestHandler]:
    allowed = ["OPTIONS"]
    if get is not None:
        allowed.append("GET")
    if post is not None:
        allowed.append("POST")
    allow_header = ", ".join(allowed)

    class handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def do_OPTIONS(self) -> None:
            send_empty(self, 204, {"Allow": allow_header})

        def do_GET(self) -> None:
            _dispatch(self, get, allow_header)

        def do_POST(self) -> None:
            _dispatch(self, post, allow_header)

        def log_request(self, code: int | str = "-", size: int | str = "-") -> None:
            path = urlsplit(self.path).path
            self.log_message("%s %s %s", self.command, path, code)

    return handler


def _dispatch(
    handler: BaseHTTPRequestHandler,
    route: Route | None,
    allow_header: str,
) -> None:
    if route is None:
        send_json(handler, 405, {"error": "Method not allowed."}, {"Allow": allow_header})
        return
    try:
        route(handler)
    except ApiError as exc:
        send_json(handler, exc.status, {"error": exc.message}, exc.headers)
    except Exception:
        traceback.print_exc()
        send_json(handler, 500, {"error": "The API hit an unexpected error."})
