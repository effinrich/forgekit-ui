import { BLOCK_REGISTRY } from "../blocks/block-registry"
import { COMPONENT_REGISTRY } from "../catalog/component-registry"
import type { ComponentCategory, DocsRoute } from "../types/design-system"

const VALID_CATEGORIES = new Set<ComponentCategory>([
  "primitives",
  "forms",
  "overlays",
  "navigation",
  "data-display"
])

function isComponentCategory(value: string): value is ComponentCategory {
  return (VALID_CATEGORIES as ReadonlySet<string>).has(value)
}

export function parseDocsHash(rawHash: string): DocsRoute {
  const withoutHash = rawHash.replace(/^#\/?/, "").trim()
  const queryIdx = withoutHash.indexOf("?")
  const cleaned = (queryIdx === -1 ? withoutHash : withoutHash.slice(0, queryIdx)).trim()
  if (!cleaned || cleaned === "docs") {
    return { kind: "home" }
  }
  if (cleaned === "pricing") {
    return { kind: "pricing" }
  }
  if (cleaned === "docs/api") {
    return { kind: "docs-api" }
  }
  if (cleaned === "keys") {
    return { kind: "keys" }
  }
  if (cleaned === "docs/getting-started" || cleaned === "getting-started") {
    return { kind: "getting-started" }
  }
  if (cleaned === "docs/tokens" || cleaned === "tokens") {
    return { kind: "tokens" }
  }
  if (cleaned === "docs/paper" || cleaned === "paper") {
    return { kind: "paper" }
  }
  if (cleaned === "docs/architecture" || cleaned === "architecture") {
    return { kind: "architecture" }
  }
  if (cleaned === "themes" || cleaned === "docs/themes") {
    return { kind: "themes" }
  }
  if (cleaned === "adopt" || cleaned === "docs/adopt") {
    return { kind: "adopt" }
  }
  if (cleaned === "ai-mcp" || cleaned === "docs/ai-mcp") {
    return { kind: "ai-mcp" }
  }
  if (
    cleaned === "community" ||
    cleaned === "suggestions" ||
    cleaned === "docs/community" ||
    cleaned === "docs/suggestions"
  ) {
    return { kind: "community" }
  }
  if (cleaned === "blocks" || cleaned === "docs/blocks") {
    return { kind: "blocks" }
  }
  if (cleaned.startsWith("blocks/") || cleaned.startsWith("docs/blocks/")) {
    const id = cleaned.replace(/^(?:docs\/)?blocks\//, "")
    const exists = BLOCK_REGISTRY.some((item) => item.id === id)
    return exists ? { kind: "blocks", blockId: id } : { kind: "blocks" }
  }
  if (cleaned === "docs/components" || cleaned === "components") {
    return { kind: "overview" }
  }
  if (cleaned.startsWith("docs/components/category/")) {
    const cat = cleaned.slice("docs/components/category/".length)
    return isComponentCategory(cat) ? { kind: "overview", category: cat } : { kind: "overview" }
  }
  if (cleaned.startsWith("docs/components/")) {
    const id = cleaned.slice("docs/components/".length)
    const exists = COMPONENT_REGISTRY.some((item) => item.id === id)
    if (exists) {
      return { kind: "component", componentId: id }
    }
    return { kind: "overview" }
  }
  return { kind: "home" }
}

export function serializeDocsRoute(route: DocsRoute): string {
  switch (route.kind) {
    case "home":
      return "#/docs"
    case "getting-started":
      return "#/docs/getting-started"
    case "overview":
      return route.category ? `#/docs/components/category/${route.category}` : "#/docs/components"
    case "component":
      return `#/docs/components/${route.componentId}`
    case "blocks":
      return route.blockId ? `#/blocks/${route.blockId}` : "#/blocks"
    case "tokens":
      return "#/docs/tokens"
    case "paper":
      return "#/docs/paper"
    case "architecture":
      return "#/docs/architecture"
    case "themes":
      return "#/themes"
    case "ai-mcp":
      return "#/ai-mcp"
    case "community":
      return "#/community"
    case "pricing":
      return "#/pricing"
    case "docs-api":
      return "#/docs/api"
    case "keys":
      return "#/keys"
    case "adopt":
      return "#/docs/adopt"
    default: {
      const exhaustiveCheck: never = route
      return exhaustiveCheck
    }
  }
}

const PUBLIC_PATH_ROUTES: ReadonlyArray<{ path: string; route: DocsRoute }> = [
  { path: "/pricing", route: { kind: "pricing" } },
  { path: "/docs/api", route: { kind: "docs-api" } },
  { path: "/keys", route: { kind: "keys" } },
  { path: "/paper", route: { kind: "paper" } },
  { path: "/adopt", route: { kind: "adopt" } }
]

export function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.replace(/\/+$/, "")
  }
  return pathname
}

export function parsePathnameRoute(pathname: string): DocsRoute | null {
  const normalized = normalizePathname(pathname)
  for (const entry of PUBLIC_PATH_ROUTES) {
    if (entry.path === normalized) {
      return entry.route
    }
  }
  return null
}

export function pathnameForDocsRoute(route: DocsRoute): string {
  switch (route.kind) {
    case "pricing":
      return "/pricing"
    case "docs-api":
      return "/docs/api"
    case "keys":
      return "/keys"
    case "paper":
      return "/paper"
    case "adopt":
      return "/adopt"
    case "home":
    case "getting-started":
    case "overview":
    case "component":
    case "blocks":
    case "tokens":
    case "architecture":
    case "themes":
    case "ai-mcp":
    case "community":
      return "/"
    default: {
      const exhaustiveCheck: never = route
      return exhaustiveCheck
    }
  }
}

function hashHasRoute(hash: string): boolean {
  return hash.replace(/^#\/?/, "").trim().length > 0
}

export function resolveLocationRoute(location: { pathname: string; hash: string }): DocsRoute {
  if (hashHasRoute(location.hash)) {
    return parseDocsHash(location.hash)
  }
  return parsePathnameRoute(location.pathname) ?? parseDocsHash(location.hash)
}

export function publicPathHashSync(location: {
  pathname: string
  search: string
  hash: string
}): string | null {
  if (hashHasRoute(location.hash)) {
    return null
  }
  const fromPath = parsePathnameRoute(location.pathname)
  if (!fromPath) {
    return null
  }
  const pathname = normalizePathname(location.pathname)
  return `${pathname}${location.search}${serializeDocsRoute(fromPath)}`
}
