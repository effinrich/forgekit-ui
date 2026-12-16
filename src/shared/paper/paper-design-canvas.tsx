import { css } from "styled-system/css"
import type { ThemeMode } from "../types/design-system"
import { PAPER_LIGHT_SCOPE_CLASS, PAPER_OBSIDIAN_SCOPE_CLASS } from "./generated-paper-tokens"
import { PaperBlocksArtboard } from "./paper-blocks-artboard"
import { PaperComponentsArtboard } from "./paper-components-artboard"
import { PaperFoundationsArtboard } from "./paper-foundations-artboard"
import type { PaperArtboardFilter } from "./types"

const canvasSurface = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
  p: { base: "4", md: "6" },
  borderRadius: "lg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  color: "fg.default"
})

const canvasBanner = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  px: "3",
  py: "2",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.subtle",
  bg: "bg.panel",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

export interface PaperDesignCanvasProps {
  theme: ThemeMode
  filter?: PaperArtboardFilter
  staticExport?: boolean
  onSelectComponent?: (componentId: string) => void
  onSelectBlock?: (blockId: string) => void
  onCopyArtboard?: (artboardKey: string) => void
  copiedArtboardKey?: string | null
}

export function PaperDesignCanvas({
  theme,
  filter = "all",
  staticExport = false,
  onSelectComponent,
  onSelectBlock,
  onCopyArtboard,
  copiedArtboardKey = null
}: PaperDesignCanvasProps) {
  const themeClass =
    theme === "light" ? `light ${PAPER_LIGHT_SCOPE_CLASS}` : `dark ${PAPER_OBSIDIAN_SCOPE_CLASS}`

  const showFoundations = filter === "all" || filter === "foundations"
  const showComponents = filter === "all" || filter === "components"
  const showBlocks = filter === "all" || filter === "blocks"

  return (
    <div
      data-paper-canvas-theme={theme}
      data-theme={theme}
      className={`${canvasSurface} ${themeClass}`}
    >
      <div className={canvasBanner}>
        <span>
          Artboard Surface: {theme === "light" ? "Alabaster High-Contrast Light" : "Obsidian Dark"}
        </span>
        <span>143 tokens · 85 components · 10 page blocks</span>
      </div>

      {showFoundations ? (
        <PaperFoundationsArtboard
          staticExport={staticExport}
          onCopyArtboard={onCopyArtboard}
          copiedArtboardKey={copiedArtboardKey}
        />
      ) : null}
      {showComponents ? (
        <PaperComponentsArtboard
          staticExport={staticExport}
          onSelectComponent={onSelectComponent}
          onCopyArtboard={onCopyArtboard}
          copiedArtboardKey={copiedArtboardKey}
        />
      ) : null}
      {showBlocks ? (
        <PaperBlocksArtboard
          staticExport={staticExport}
          onSelectBlock={onSelectBlock}
          onCopyArtboard={onCopyArtboard}
          copiedArtboardKey={copiedArtboardKey}
        />
      ) : null}
    </div>
  )
}
