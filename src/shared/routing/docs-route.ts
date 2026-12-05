import { BLOCK_REGISTRY } from "../blocks/block-registry"
import { COMPONENT_REGISTRY } from "../catalog/component-registry"
import type { ComponentCategory, DocsRoute } from "../types/design-system"

const VALID_CATEGORIES = new Set<ComponentCategory>([
  "primitives",
  "forms",
  "overlays",
  "navigation",
  "data-display",
])

function isComponentCategory(value: string): value is ComponentCategory {
  for (const category of VALID_CATEGORIES) {
    if (category === value) {
      return true
    }
  }
  return false
}

export function parseDocsHash(rawHash: string): DocsRoute {
  const cleaned = rawHash.replace(/^#\/?/, "").trim()
  if (!cleaned || cleaned === "docs") {
    return { kind: "home" }
  }
  if (cleaned === "docs/getting-started" || cleaned === "getting-started") {
    return { kind: "getting-started" }
  }
  if (cleaned === "docs/tokens" || cleaned === "tokens") {
    return { kind: "tokens" }
  }
  if (cleaned === "docs/architecture" || cleaned === "architecture") {
    return { kind: "architecture" }
  }
  if (cleaned === "themes" || cleaned === "docs/themes") {
    return { kind: "themes" }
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
    case "architecture":
      return "#/docs/architecture"
    case "themes":
      return "#/themes"
    case "ai-mcp":
      return "#/ai-mcp"
    case "community":
      return "#/community"
    default: {
      const exhaustiveCheck: never = route
      return exhaustiveCheck
    }
  }
}
