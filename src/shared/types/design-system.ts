export type ThemeMode = "obsidian" | "light"

export type StudioSection = "catalog" | "tokens" | "architecture"

export type ComponentCategory = "primitives" | "forms" | "overlays" | "navigation" | "data-display"

export type BlockCategory = "shells" | "auth" | "forms" | "saas" | "ai"

export interface ComponentCatalogItem {
  id: string
  name: string
  category: ComponentCategory
  engine: string
  recipeType: "cva" | "sva"
  parts: string[]
  summary: string
  usage: string
}

export interface BlockCatalogItem {
  id: string
  name: string
  category: BlockCategory
  summary: string
  primitives: string[]
}

export type DocsRoute =
  | { kind: "home" }
  | { kind: "getting-started" }
  | { kind: "overview"; category?: ComponentCategory }
  | { kind: "component"; componentId: string }
  | { kind: "blocks"; blockId?: string }
  | { kind: "tokens" }
  | { kind: "architecture" }
  | { kind: "themes" }
  | { kind: "ai-mcp" }
  | { kind: "community" }
  | { kind: "pricing" }
  | { kind: "docs-api" }
  | { kind: "keys" }
  | { kind: "paper" }

export type NeutralPresetId = "obsidian" | "slate" | "zinc" | "stone"
export type AccentPresetId = "emerald" | "cobalt" | "amber" | "rose" | "violet" | "custom"
export type RadiusScaleId = "none" | "sm" | "md" | "lg"
export type TypographyPresetId = "obsidian" | "editorial" | "technical"

export interface ThemeBuilderConfig {
  neutral: NeutralPresetId
  accent: AccentPresetId
  customAccentHex: string
  radius: RadiusScaleId
  typography: TypographyPresetId
  applyGlobally: boolean
  packageName: string
  includeLightTheme: boolean
  enforceZeroInlineStyles: boolean
}
