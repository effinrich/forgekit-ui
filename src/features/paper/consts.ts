import { BLOCK_REGISTRY } from "../../shared/blocks/block-registry"
import { COMPONENT_REGISTRY } from "../../shared/catalog/component-registry"
import { PAPER_TOKENS } from "../../shared/paper/generated-paper-tokens"
import type { PaperArtboardFilter } from "../../shared/paper/types"

export interface PaperFilterTabOption {
  id: PaperArtboardFilter
  label: string
  count: number
}

export const PAPER_FILTER_TABS: readonly PaperFilterTabOption[] = [
  { id: "all", label: "All Artboards", count: 7 },
  { id: "foundations", label: "Foundations", count: PAPER_TOKENS.length },
  { id: "components", label: "Components", count: COMPONENT_REGISTRY.length },
  { id: "blocks", label: "Page Blocks", count: BLOCK_REGISTRY.length }
]

export const PAPER_MCP_PROMPT = `Populate the open Paper file with the ForgeKit UI design system using Paper MCP:
1. Read public/paper-artboards.json (14 inline-styled 1440px artboards across Obsidian Dark and Alabaster Light covering 143 tokens, 85 components with open overlay surfaces, and 10 Page Blocks).
2. For each artboard entry, call create_artboard with its mcpArtboardName and 1440px flex-column styles, then pass each entry in childrenHtml (already serialized with inline style="..." and layer-name="...") to write_html with targetNodeId set to the created artboard ID and mode="insert-children".`
