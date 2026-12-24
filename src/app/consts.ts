import { BLOCK_REGISTRY } from "../shared/blocks/block-registry"
import { COMPONENT_REGISTRY } from "../shared/catalog/component-registry"
import type { DocsRoute } from "../shared/types/design-system"

export const THEME_STORAGE_KEY = "forgekit-ui-theme-v1"
export const THEME_BUILDER_STORAGE_KEY = "forgekit-theme-builder-v1"

export interface TopNavItem {
  id: "docs" | "components" | "blocks" | "themes" | "ai-mcp" | "community"
  label: string
  route: DocsRoute
}

export interface SidebarGuideItem {
  id: string
  label: string
  route: DocsRoute
  badge?: string
}

export interface DocsTocItem {
  value: string
  depth: number
  label: string
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { id: "docs", label: "Docs", route: { kind: "home" } },
  { id: "components", label: "Components", route: { kind: "overview" } },
  { id: "blocks", label: "Blocks", route: { kind: "blocks" } },
  { id: "themes", label: "Themes", route: { kind: "themes" } },
  { id: "ai-mcp", label: "AI & MCP", route: { kind: "ai-mcp" } },
  { id: "community", label: "Suggestions", route: { kind: "community" } }
]

export const SIDEBAR_GUIDE_ITEMS: SidebarGuideItem[] = [
  { id: "home", label: "Overview", route: { kind: "home" } },
  { id: "getting-started", label: "Getting Started", route: { kind: "getting-started" } },
  {
    id: "overview",
    label: "All Components",
    route: { kind: "overview" },
    badge: String(COMPONENT_REGISTRY.length)
  },
  {
    id: "blocks",
    label: "Page Blocks",
    route: { kind: "blocks" },
    badge: String(BLOCK_REGISTRY.length)
  },
  { id: "tokens", label: "Design Tokens", route: { kind: "tokens" } },
  { id: "paper", label: "Paper Design System", route: { kind: "paper" }, badge: "New" },
  { id: "architecture", label: "Preset & Recipes", route: { kind: "architecture" } },
  { id: "themes", label: "Theme Builder", route: { kind: "themes" } },
  { id: "adopt", label: "Adopt Your Brand", route: { kind: "adopt" }, badge: "New" },
  { id: "ai-mcp", label: "AI, Skills & MCP", route: { kind: "ai-mcp" } },
  { id: "community", label: "Suggestions & Discord", route: { kind: "community" }, badge: "New" },
  { id: "docs-api", label: "HTTP API", route: { kind: "docs-api" } },
  { id: "pricing", label: "API Pricing", route: { kind: "pricing" } },
  { id: "keys", label: "API Keys", route: { kind: "keys" } }
]

export function isTopNavActive(itemId: TopNavItem["id"], route: DocsRoute): boolean {
  switch (itemId) {
    case "docs":
      return (
        route.kind === "home" ||
        route.kind === "getting-started" ||
        route.kind === "tokens" ||
        route.kind === "paper" ||
        route.kind === "architecture"
      )
    case "components":
      return route.kind === "overview" || route.kind === "component"
    case "blocks":
      return route.kind === "blocks"
    case "themes":
      return route.kind === "themes" || route.kind === "adopt"
    case "ai-mcp":
      return route.kind === "ai-mcp"
    case "community":
      return route.kind === "community"
    default: {
      const exhaustiveCheck: never = itemId
      return exhaustiveCheck
    }
  }
}

export function isSidebarGuideActive(itemId: string, route: DocsRoute): boolean {
  if (itemId === "blocks") {
    return route.kind === "blocks" && !route.blockId
  }
  return route.kind === itemId
}

export function getTocItemsForRoute(route: DocsRoute): DocsTocItem[] {
  switch (route.kind) {
    case "home":
      return [
        { value: "overview", depth: 2, label: "Overview" },
        { value: "metrics", depth: 2, label: "Kit Metrics" },
        { value: "pillars", depth: 2, label: "Platform Pillars" },
        { value: "categories", depth: 2, label: "Component Categories" }
      ]
    case "getting-started":
      return [
        { value: "install", depth: 2, label: "01. Install Dependencies" },
        { value: "preset", depth: 2, label: "02. Panda Preset" },
        { value: "theming", depth: 2, label: "03. Dual-Theme Switching" },
        { value: "adopt-brand", depth: 2, label: "04. Adopt an Existing Brand" }
      ]
    case "component":
      return [
        { value: "preview", depth: 2, label: "Preview & Usage" },
        { value: "props", depth: 2, label: "Props API" },
        { value: "anatomy", depth: 2, label: "Compound Anatomy" },
        { value: "accessibility", depth: 2, label: "Accessibility & Contract" }
      ]
    case "blocks":
      return route.blockId
        ? []
        : BLOCK_REGISTRY.map((block) => ({
            value: block.id,
            depth: 2,
            label: block.name
          }))
    case "themes":
      return [
        { value: "saved-presets", depth: 2, label: "Saved Presets" },
        { value: "customize", depth: 2, label: "Live Customizer" },
        { value: "export", depth: 2, label: "Export Artifacts" }
      ]
    case "ai-mcp":
      return [
        { value: "upstream", depth: 2, label: "01. Upstream Ecosystem" },
        { value: "mcp-setup", depth: 2, label: "02. IDE & CLI MCP" },
        { value: "mcp-tools", depth: 2, label: "03. Local MCP Tools" },
        { value: "artifacts", depth: 2, label: "04. SKILL.md & llms.txt" }
      ]
    case "community":
      return [
        { value: "board", depth: 2, label: "01. Suggestion Board" },
        { value: "submit", depth: 2, label: "02. Propose a Feature" },
        { value: "discord", depth: 2, label: "03. Discord & GitHub" }
      ]
    case "pricing":
      return [
        { value: "plan", depth: 2, label: "Free plan" },
        { value: "included", depth: 2, label: "What a key can call" },
        { value: "get-key", depth: 2, label: "Get a key" }
      ]
    case "docs-api":
      return [
        { value: "auth", depth: 2, label: "Authentication" },
        { value: "endpoints", depth: 2, label: "Catalog Endpoints (/api/v1)" },
        { value: "adopt-api", depth: 2, label: "Brand Adoption API (/api/adopt)" },
        { value: "limits", depth: 2, label: "Limits" }
      ]
    case "keys":
      return [
        { value: "request", depth: 2, label: "Request a key" },
        { value: "claim", depth: 2, label: "One-time key" }
      ]
    case "paper":
      return [
        { value: "paper-overview", depth: 2, label: "Overview" },
        { value: "paper-artifacts", depth: 2, label: "Import Into Paper" },
        { value: "paper-foundations", depth: 2, label: "Foundations (143)" },
        { value: "paper-components", depth: 2, label: "Components (85)" },
        { value: "paper-blocks", depth: 2, label: "Page Blocks (10)" }
      ]
    case "adopt":
      return [
        { value: "adopt-extract", depth: 2, label: "Extract Brand" },
        { value: "adopt-tokens", depth: 2, label: "Tokens & Contrast" },
        { value: "adopt-package", depth: 2, label: "Branded Kit Export" },
        { value: "adopt-migration", depth: 2, label: "GitHub App Migration" },
        { value: "adopt-tiers", depth: 2, label: "Plans & Packaging" }
      ]
    case "overview":
    case "tokens":
    case "architecture":
      return []
    default: {
      const exhaustiveCheck: never = route
      return exhaustiveCheck
    }
  }
}
