from __future__ import annotations

import re
from typing import Any

from forgekit_api.catalog import block_names, component_names, compound_components

KNOWN_HELPER_EXPORTS = frozenset(
    {
        "createSelectCollection",
        "createComboboxCollection",
        "createListboxCollection",
        "createTreeCollection",
        "Highlight",
        "parseColor",
        "useTour",
        "Toaster",
        "createToaster",
        "createForgekitPreset",
        "forgekitPreset",
        "obsidianPreset",
        "COMPONENT_REGISTRY",
        "CATALOG_CATEGORIES",
        "BLOCK_REGISTRY",
        "BLOCK_CATEGORIES",
    }
)

STYLE_RE = re.compile(r"\bstyle\s*=\s*\{")
RAW_HTML_RE = re.compile(r"\bdangerouslySetInnerHTML\b")
IMPORT_RE = re.compile(
    r"""import\s*\{([^{}]+)\}\s*from\s*['"]((?:@forgekit/ui|forgekit-ui)(?:/blocks)?|(?:\.\.?/)+(?:shared/)?ui)['"]"""
)
HEX_RE = re.compile(r"""['"]#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})['"]""")
TAILWIND_RE = re.compile(
    r"""className\s*=\s*["'][^"']*\b(?:bg-(?:slate|gray|zinc|neutral|stone|emerald|blue|red)-\d{2,3}|text-(?:slate|gray|zinc|neutral|stone|white|black)|px-\d|py-\d|rounded-(?:md|lg|xl|full))\b[^"']*["']"""
)


def validate_snippet(code: str) -> dict[str, Any]:
    issues: list[dict[str, Any]] = []
    for match in STYLE_RE.finditer(code):
        issues.append(
            {
                "rule": "zero-inline-styles",
                "severity": "error",
                "line": _line(code, match.start()),
                "message": "Inline `style={...}` props are forbidden by NoInlineStyle<P> and Oxlint.",
                "fix": "Move styles into a Panda CSS `css({ ... })` class and pass `className={...}` instead.",
            }
        )
    for match in RAW_HTML_RE.finditer(code):
        issues.append(
            {
                "rule": "no-raw-html",
                "severity": "error",
                "line": _line(code, match.start()),
                "message": "Avoid dangerouslySetInnerHTML in ForgeKit UI components.",
                "fix": "Render structured JSX elements using safe React bindings.",
            }
        )
    known = component_names() | block_names() | KNOWN_HELPER_EXPORTS
    for match in IMPORT_RE.finditer(code):
        specifier_list = match.group(1) or ""
        source_module = match.group(2) or ""
        line = _line(code, match.start())
        for raw_item in (part.strip() for part in specifier_list.split(",")):
            if not raw_item or raw_item.startswith("type "):
                continue
            imported = re.split(r"\s+as\s+", raw_item, maxsplit=1)[0].strip()
            if not imported or imported.endswith("Recipe") or imported.endswith("Props"):
                continue
            if imported not in known:
                issues.append(
                    {
                        "rule": "valid-forgekit-imports",
                        "severity": "error",
                        "line": line,
                        "message": f'"{imported}" is not an exported component or block in "{source_module}".',
                        "fix": "Call list or search components to find the exact ForgeKit export name.",
                    }
                )
    for component_name, parts in compound_components():
        bare = re.compile(rf"<{re.escape(component_name)}(?=[\s/>])")
        hint = (
            "<Separator.Root><Separator.Line /></Separator.Root>"
            if component_name == "Separator" and "Line" in parts
            else f"<{component_name}.Root>...</{component_name}.Root>"
        )
        for match in bare.finditer(code):
            issues.append(
                {
                    "rule": "compound-anatomy",
                    "severity": "error",
                    "line": _line(code, match.start()),
                    "message": f"<{component_name}> requires composing its slot parts.",
                    "fix": f"Compose using {hint} (available parts: {', '.join(parts)}).",
                }
            )
    for match in HEX_RE.finditer(code):
        issues.append(
            {
                "rule": "semantic-tokens-only",
                "severity": "warning",
                "line": _line(code, match.start()),
                "message": (
                    f"Hardcoded hex color {match.group(0)} breaks Obsidian Dark / "
                    "Alabaster Light automatic theming."
                ),
                "fix": "Replace with a semantic token such as bg.panel, fg.strong, border.default, or accent.default.",
            }
        )
    for match in TAILWIND_RE.finditer(code):
        issues.append(
            {
                "rule": "panda-css-only",
                "severity": "warning",
                "line": _line(code, match.start()),
                "message": "Detected literal Tailwind utility classes on className.",
                "fix": "Use Panda CSS v2 `css({ ... })` with ForgeKit semantic tokens instead of Tailwind utility strings.",
            }
        )
    error_count = sum(1 for issue in issues if issue["severity"] == "error")
    warning_count = sum(1 for issue in issues if issue["severity"] == "warning")
    return {
        "valid": error_count == 0,
        "errorCount": error_count,
        "warningCount": warning_count,
        "issues": issues,
    }


def _line(source: str, index: int) -> int:
    return source[:index].count("\n") + 1
