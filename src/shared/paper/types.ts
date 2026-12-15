import type { DtcgTokenType } from "../../../scripts/export-tokens"
import type { ThemeMode } from "../types/design-system"

export type PaperArtboardFilter = "all" | "foundations" | "components" | "blocks"

export type PaperThemeCategory =
  | "colors"
  | "typography"
  | "radii"
  | "spacing"
  | "sizes"
  | "breakpoints"
  | "shadows"

export interface PaperTokenEntry {
  path: string
  name: string
  category: string
  paperCategory: PaperThemeCategory
  kind: "primitive" | "semantic"
  type: DtcgTokenType
  cssVar: string
  obsidian: string
  light: string
  obsidianAlias?: string
  lightAlias?: string
}

export interface PaperTokenManifest {
  schemaVersion: string
  preset: string
  modes: [ThemeMode, ThemeMode]
  tokenCount: number
  paperCategories: {
    colors: {
      semantic: PaperTokenEntry[]
      primitive: PaperTokenEntry[]
    }
    typography: {
      fontFamilies: PaperTokenEntry[]
      fontSizes: PaperTokenEntry[]
    }
    radii: PaperTokenEntry[]
    spacing: PaperTokenEntry[]
    sizes: PaperTokenEntry[]
    breakpoints: PaperTokenEntry[]
    shadows: PaperTokenEntry[]
  }
}

export interface PaperArtboardExportItem {
  id: string
  artboardKey: string
  theme: ThemeMode
  name: string
  mcpArtboardName: string
  width: number
  height: number
  backgroundColor: string
  padding: string
  gap: string
  html: string
  childrenHtml: string[]
}

export interface PaperArtboardsManifest {
  schemaVersion: string
  generatedFrom: string
  artboardCount: number
  artboards: PaperArtboardExportItem[]
}
