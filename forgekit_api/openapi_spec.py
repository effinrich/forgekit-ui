from __future__ import annotations

import os
from typing import Any

from forgekit_api.auth import DAILY_LIMIT


def build_openapi() -> dict[str, Any]:
    origin = os.environ.get("APP_URL", "").strip().rstrip("/") or "https://ui.forgekit.cloud"
    error = {
        "type": "object",
        "required": ["error"],
        "properties": {"error": {"type": "string"}},
    }
    key_security = [{"bearerAuth": []}, {"apiKeyHeader": []}]
    return {
        "openapi": "3.1.0",
        "info": {
            "title": "ForgeKit API",
            "version": "0.1.5",
            "description": (
                "Free keyed HTTP API for the ForgeKit UI catalog. "
                f"Authenticated routes allow {DAILY_LIMIT} calls per key per UTC day."
            ),
        },
        "servers": [{"url": origin}],
        "components": {
            "securitySchemes": {
                "bearerAuth": {"type": "http", "scheme": "bearer"},
                "apiKeyHeader": {"type": "apiKey", "in": "header", "name": "X-Api-Key"},
            },
            "schemas": {"Error": error},
        },
        "paths": {
            "/api/v1/account": {
                "get": {
                    "operationId": "getAccount",
                    "summary": "Probe a key.",
                    "security": key_security,
                    "responses": {
                        "200": {
                            "description": "Key is valid.",
                            "content": {
                                "application/json": {
                                    "schema": {
                                        "type": "object",
                                        "required": ["plan", "email"],
                                        "properties": {
                                            "plan": {"type": "string", "const": "free"},
                                            "email": {"type": "string"},
                                        },
                                    }
                                }
                            },
                        },
                        "401": _error_response("Missing or invalid key."),
                        "429": _error_response("Daily limit reached."),
                    },
                }
            },
            "/api/v1/keys/request": {
                "post": {
                    "operationId": "requestApiKey",
                    "summary": "Email a magic link that mints a key.",
                    "security": [],
                    "requestBody": {
                        "required": True,
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "required": ["email"],
                                    "properties": {"email": {"type": "string", "format": "email"}},
                                }
                            }
                        },
                    },
                    "responses": {
                        "200": {"description": "Magic link sent."},
                        "400": _error_response("Email is missing or invalid."),
                        "429": _error_response("Too many emails for this address."),
                    },
                }
            },
            "/api/v1/keys/claim": {
                "get": {
                    "operationId": "claimApiKey",
                    "summary": "Exchange a one-time token for an API key.",
                    "security": [],
                    "parameters": [
                        {
                            "name": "token",
                            "in": "query",
                            "required": True,
                            "schema": {"type": "string"},
                        }
                    ],
                    "responses": {
                        "200": {
                            "description": "Key revealed once. JSON when Accept is application/json.",
                            "content": {
                                "application/json": {
                                    "schema": {
                                        "type": "object",
                                        "required": ["key"],
                                        "properties": {"key": {"type": "string"}},
                                    }
                                }
                            },
                        },
                        "400": _error_response("Token is missing, used, or expired."),
                    },
                }
            },
            "/api/v1/components": _catalog_get(
                "listComponents",
                "List components.",
                [
                    _query_param("category", "primitives | forms | overlays | navigation | data-display"),
                    _query_param("recipeType", "cva | sva"),
                ],
            ),
            "/api/v1/components/search": _catalog_get(
                "searchComponents",
                "Search components.",
                [_query_param("q", "Search text", required=True)],
            ),
            "/api/v1/components/{id}": _catalog_get(
                "getComponent",
                "Get one component.",
                [_path_param("id")],
            ),
            "/api/v1/blocks": _catalog_get(
                "listBlocks",
                "List blocks.",
                [_query_param("category", "shells | auth | forms | saas | ai")],
            ),
            "/api/v1/blocks/{id}": _catalog_get(
                "getBlock",
                "Get one block.",
                [_path_param("id")],
            ),
            "/api/v1/tokens": _catalog_get("getTokens", "Semantic tokens and typography.", []),
            "/api/v1/validate": {
                "post": {
                    "operationId": "validateSnippet",
                    "summary": "Validate a TSX snippet.",
                    "security": key_security,
                    "requestBody": {
                        "required": True,
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "required": ["code"],
                                    "properties": {"code": {"type": "string"}},
                                }
                            }
                        },
                    },
                    "responses": {
                        "200": {"description": "Validation result."},
                        "400": _error_response("Body must include code."),
                        "401": _error_response("Missing or invalid key."),
                        "429": _error_response("Daily limit reached."),
                    },
                }
            },
            "/api/v1/openapi.json": {
                "get": {
                    "operationId": "getOpenApi",
                    "summary": "This document.",
                    "security": [],
                    "responses": {"200": {"description": "OpenAPI document."}},
                }
            },
        },
    }


def _catalog_get(
    operation_id: str,
    summary: str,
    parameters: list[dict[str, Any]],
) -> dict[str, Any]:
    return {
        "get": {
            "operationId": operation_id,
            "summary": summary,
            "security": [{"bearerAuth": []}, {"apiKeyHeader": []}],
            "parameters": parameters,
            "responses": {
                "200": {"description": "Catalog payload."},
                "401": _error_response("Missing or invalid key."),
                "404": _error_response("Not found."),
                "429": _error_response("Daily limit reached."),
            },
        }
    }


def _query_param(name: str, description: str, required: bool = False) -> dict[str, Any]:
    return {
        "name": name,
        "in": "query",
        "required": required,
        "description": description,
        "schema": {"type": "string"},
    }


def _path_param(name: str) -> dict[str, Any]:
    return {
        "name": name,
        "in": "path",
        "required": True,
        "schema": {"type": "string"},
    }


def _error_response(description: str) -> dict[str, Any]:
    return {
        "description": description,
        "content": {
            "application/json": {
                "schema": {"$ref": "#/components/schemas/Error"},
            }
        },
    }
