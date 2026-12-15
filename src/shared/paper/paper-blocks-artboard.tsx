import { Check, Copy } from "lucide-react"
import { css } from "styled-system/css"
import { BLOCK_REGISTRY } from "../blocks/block-registry"
import { renderBlockPreview } from "../blocks"
import { Button, Heading, Text } from "../ui"

const artboardSection = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
  p: { base: "5", md: "6" },
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})

const artboardHeader = css({
  display: "flex",
  flexDirection: { base: "column", md: "row" },
  alignItems: { base: "flex-start", md: "flex-end" },
  justifyContent: "space-between",
  gap: "3",
  pb: "4",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})

const metaRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const blocksStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "5"
})

const blockFrame = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: { base: "4", md: "5" },
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  minW: "0"
})

const blockFrameHeader = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "3",
  pb: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.subtle"
})

const blockTitleStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "1"
})

const blockViewport = css({
  w: "full",
  overflowX: "auto"
})

const headerRightRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3"
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

export interface PaperBlocksArtboardProps {
  staticExport?: boolean
  onSelectBlock?: (blockId: string) => void
  onCopyArtboard?: (artboardKey: string) => void
  copiedArtboardKey?: string | null
}

export function PaperBlocksArtboard({
  staticExport = false,
  onSelectBlock,
  onCopyArtboard,
  copiedArtboardKey = null
}: PaperBlocksArtboardProps) {
  const isCopied = copiedArtboardKey === "blocks"
  return (
    <section
      id="paper-blocks"
      data-paper-artboard="blocks"
      aria-label="Page Blocks Artboard"
      className={artboardSection}
    >
      <header className={artboardHeader}>
        <div>
          <Heading size="lg">07. Composed Page Blocks</Heading>
          <Text size="xs" tone="muted">
            10 prop-driven SaaS, authentication, workflow, and AI workspace compositions built
            strictly from ForgeKit primitives.
          </Text>
        </div>
        <div className={headerRightRow}>
          <div className={metaRow}>
            <span>{BLOCK_REGISTRY.length} page blocks</span>
            <span aria-hidden="true">·</span>
            <span>import from forgekit-ui</span>
          </div>
          {!staticExport && onCopyArtboard ? (
            <div data-paper-export-ignore="true">
              <Button
                variant="outline"
                size="sm"
                aria-label="Copy 07. Composed Page Blocks HTML for Paper"
                onClick={() => onCopyArtboard("blocks")}
              >
                {isCopied ? (
                  <Check className={iconSm} aria-hidden="true" />
                ) : (
                  <Copy className={iconSm} aria-hidden="true" />
                )}
                <span>{isCopied ? "Copied for Paper" : "Copy for Paper"}</span>
              </Button>
            </div>
          ) : null}
        </div>
      </header>

      <div className={blocksStack}>
        {BLOCK_REGISTRY.map((block) => (
          <article
            key={block.id}
            data-paper-block={block.id}
            data-paper-block-category={block.category}
            className={blockFrame}
          >
            <div className={blockFrameHeader}>
              <div className={blockTitleStack}>
                <Heading size="md">{block.name}</Heading>
                <div className={metaRow}>
                  <span>{block.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{block.primitives.join(", ")}</span>
                </div>
              </div>
              {!staticExport && onSelectBlock ? (
                <Button variant="outline" size="sm" onClick={() => onSelectBlock(block.id)}>
                  Inspect Block
                </Button>
              ) : null}
            </div>

            <div className={blockViewport}>{renderBlockPreview(block.id)}</div>
          </article>
        ))}
      </div>
    </section>
  )
}
