from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import Any

from forgekit_api.http import ApiError

COMPONENT_CATEGORIES = {"primitives", "forms", "overlays", "navigation", "data-display"}
BLOCK_CATEGORIES = {"shells", "auth", "forms", "saas", "ai"}
RECIPE_TYPES = {"cva", "sva"}
SOURCE_UNAVAILABLE = "// Source file unavailable"
MAX_SOURCE_CHARS = 200_000


def list_components(category: str | None, recipe_type: str | None) -> dict[str, Any]:
    items = _components()
    allowed_categories = COMPONENT_CATEGORIES | {
        item["category"] for item in items if isinstance(item.get("category"), str)
    }
    if category is not None and category not in allowed_categories:
        raise ApiError(400, "Unknown category.")
    allowed_recipes = RECIPE_TYPES | {
        item["recipeType"] for item in items if isinstance(item.get("recipeType"), str)
    }
    if recipe_type is not None and recipe_type not in allowed_recipes:
        raise ApiError(400, "Unknown recipeType.")
    selected = [
        item
        for item in items
        if (category is None or item.get("category") == category)
        and (recipe_type is None or item.get("recipeType") == recipe_type)
    ]
    components = [_component_summary(item) for item in selected]
    return {"total": len(components), "components": components}


def search_components(query: str) -> dict[str, Any]:
    needle = query.strip().lower()
    matches = [
        _component_match(item)
        for item in _components()
        if _component_matches(item, needle)
    ]
    return {"query": query, "count": len(matches), "matches": matches}


def get_component(component_id: str) -> dict[str, Any]:
    found = _find(_components(), component_id)
    if found is None:
        safe = _safe_id(component_id)
        raise ApiError(404, f'Component "{safe}" not found.')
    return _with_source(found)


def list_blocks(category: str | None) -> dict[str, Any]:
    items = _blocks()
    allowed = BLOCK_CATEGORIES | {
        item["category"] for item in items if isinstance(item.get("category"), str)
    }
    if category is not None and category not in allowed:
        raise ApiError(400, "Unknown category.")
    selected = [item for item in items if category is None or item.get("category") == category]
    blocks = [_block_summary(item) for item in selected]
    return {"total": len(blocks), "blocks": blocks}


def get_block(block_id: str) -> dict[str, Any]:
    found = _find(_blocks(), block_id)
    if found is None:
        safe = _safe_id(block_id)
        raise ApiError(404, f'Block "{safe}" not found.')
    return _with_source(found)


def get_tokens() -> dict[str, Any]:
    tokens = _registry().get("tokens")
    if not isinstance(tokens, dict):
        raise ApiError(500, "Catalog is unavailable.")
    return {
        "themes": tokens.get("themes") if isinstance(tokens.get("themes"), list) else ["obsidian", "light"],
        "semanticColors": tokens.get("semanticColors") if isinstance(tokens.get("semanticColors"), list) else [],
        "typography": tokens.get("typography") if isinstance(tokens.get("typography"), list) else [],
    }


def component_names() -> set[str]:
    return {item["name"] for item in _components() if isinstance(item.get("name"), str)}


def block_names() -> set[str]:
    return {item["name"] for item in _blocks() if isinstance(item.get("name"), str)}


def compound_components() -> list[tuple[str, list[str]]]:
    compounds: list[tuple[str, list[str]]] = []
    for item in _components():
        if item.get("recipeType") != "sva" or item.get("callable") is True:
            continue
        parts = item.get("parts")
        name = item.get("name")
        if not isinstance(name, str) or not isinstance(parts, list) or len(parts) <= 1:
            continue
        slot_names = [part for part in parts if isinstance(part, str)]
        if len(slot_names) > 1:
            compounds.append((name, slot_names))
    return compounds


def _component_summary(item: dict[str, Any]) -> dict[str, Any]:
    parts = item.get("parts")
    return {
        "id": item.get("id", ""),
        "name": item.get("name", ""),
        "category": item.get("category", ""),
        "engine": item.get("engine", ""),
        "recipeType": item.get("recipeType", ""),
        "partsCount": len(parts) if isinstance(parts, list) else 0,
        "summary": item.get("summary", ""),
    }


def _component_match(item: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": item.get("id", ""),
        "name": item.get("name", ""),
        "category": item.get("category", ""),
        "engine": item.get("engine", ""),
        "summary": item.get("summary", ""),
    }


def _component_matches(item: dict[str, Any], needle: str) -> bool:
    haystacks = [
        item.get("id"),
        item.get("name"),
        item.get("engine"),
        item.get("summary"),
    ]
    for value in haystacks:
        if isinstance(value, str) and needle in value.lower():
            return True
    parts = item.get("parts")
    if isinstance(parts, list):
        for part in parts:
            if isinstance(part, str) and needle in part.lower():
                return True
    return False


def _block_summary(item: dict[str, Any]) -> dict[str, Any]:
    primitives = item.get("primitives")
    return {
        "id": item.get("id", ""),
        "name": item.get("name", ""),
        "category": item.get("category", ""),
        "summary": item.get("summary", ""),
        "primitives": primitives if isinstance(primitives, list) else [],
    }


def _with_source(item: dict[str, Any]) -> dict[str, Any]:
    detail = dict(item)
    detail["source"] = _read_source(item.get("sourcePath"))
    return detail


def _find(items: list[dict[str, Any]], raw_id: str) -> dict[str, Any] | None:
    needle = raw_id.strip().lower()
    if not needle:
        return None
    for item in items:
        item_id = item.get("id")
        name = item.get("name")
        if isinstance(item_id, str) and item_id.lower() == needle:
            return item
        if isinstance(name, str) and name.lower() == needle:
            return item
    return None


def _read_source(relative: object) -> str:
    if not isinstance(relative, str) or not relative or relative.startswith(("/", "\\")):
        return SOURCE_UNAVAILABLE
    root = _repo_root().resolve()
    path = (root / relative).resolve()
    if not path.is_relative_to(root):
        return SOURCE_UNAVAILABLE
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return SOURCE_UNAVAILABLE
    if len(text) > MAX_SOURCE_CHARS:
        return text[:MAX_SOURCE_CHARS] + "\n// Source truncated\n"
    return text


def _components() -> list[dict[str, Any]]:
    return _entries("components")


def _blocks() -> list[dict[str, Any]]:
    return _entries("blocks")


def _entries(key: str) -> list[dict[str, Any]]:
    value = _registry().get(key)
    if not isinstance(value, list):
        raise ApiError(500, "Catalog is unavailable.")
    return [item for item in value if isinstance(item, dict) and isinstance(item.get("id"), str)]


@lru_cache(maxsize=1)
def _registry() -> dict[str, Any]:
    path = _registry_path()
    try:
        parsed = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ApiError(500, "Catalog is unavailable.") from exc
    if not isinstance(parsed, dict):
        raise ApiError(500, "Catalog is unavailable.")
    return parsed


def _registry_path() -> Path:
    root = _repo_root()
    for relative in (Path("public") / "registry.json", Path("dist") / "registry.json"):
        candidate = root / relative
        if candidate.is_file():
            return candidate
    raise ApiError(500, "Catalog is unavailable.")


@lru_cache(maxsize=1)
def known_helper_exports() -> frozenset[str]:
    path = _repo_root() / "public" / "validate-helpers.json"
    try:
        parsed = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ApiError(500, "Validate helpers list is unavailable.") from exc
    if not isinstance(parsed, list) or not all(isinstance(item, str) for item in parsed):
        raise ApiError(500, "Validate helpers list is unavailable.")
    return frozenset(parsed)


@lru_cache(maxsize=1)
def _repo_root() -> Path:
    for parent in Path(__file__).resolve().parents:
        if (parent / "public" / "registry.json").is_file():
            return parent
        if (parent / "dist" / "registry.json").is_file():
            return parent
    cwd = Path.cwd()
    if (cwd / "public" / "registry.json").is_file() or (cwd / "dist" / "registry.json").is_file():
        return cwd
    raise ApiError(500, "Catalog is unavailable.")


def _safe_id(value: str) -> str:
    cleaned = value.replace("\r", " ").replace("\n", " ").strip()
    if len(cleaned) > 80:
        return cleaned[:80]
    return cleaned
