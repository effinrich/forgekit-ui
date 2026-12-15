import { Check, Copy } from "lucide-react"
import { css } from "styled-system/css"
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from "../catalog/component-registry"
import { renderComponentPreview } from "../catalog/previews"
import { Button, Heading, Text } from "../ui"
import { PaperOverlaySpecimen, isFloatingOverlaySpecimen } from "./paper-overlay-specimen"

const stack = css({
  display: "flex",
  flexDirection: "column",
  gap: "6"
})

const categoryArtboard = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  p: { base: "5", md: "6" },
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})

const categoryHeader = css({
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

const componentGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    lg: "repeat(2, minmax(0, 1fr))"
  },
  gap: "4"
})

const componentFrame = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  minW: "0"
})

const componentFrameTop = css({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "3",
  pb: "2.5",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.subtle"
})

const titleGroup = css({
  display: "flex",
  flexDirection: "column",
  gap: "1",
  minW: "0"
})

const specimenStage = css({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "flex-start",
  minH: "24",
  w: "full",
  overflowX: "auto",
  py: "2"
})

const headerRightRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3"
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

export interface PaperComponentsArtboardProps {
  staticExport?: boolean
  onSelectComponent?: (componentId: string) => void
  onCopyArtboard?: (artboardKey: string) => void
  copiedArtboardKey?: string | null
}

export function PaperComponentsArtboard({
  staticExport = false,
  onSelectComponent,
  onCopyArtboard,
  copiedArtboardKey = null
}: PaperComponentsArtboardProps) {
  return (
    <div id="paper-components" className={stack}>
      {CATALOG_CATEGORIES.map((category, index) => {
        const items = COMPONENT_REGISTRY.filter((item) => item.category === category.id)
        const artboardKey = `components-${category.id}`
        const artboardLabel = `0${index + 2}. ${category.label}`
        const isCopied = copiedArtboardKey === artboardKey
        return (
          <section
            key={category.id}
            data-paper-artboard={artboardKey}
            aria-label={`${category.label} Components Artboard`}
            className={categoryArtboard}
          >
            <header className={categoryHeader}>
              <div>
                <Heading size="lg">{artboardLabel}</Heading>
                <Text size="xs" tone="muted">
                  {category.summary}
                </Text>
              </div>
              <div className={headerRightRow}>
                <div className={metaRow}>
                  <span>{items.length} components</span>
                  <span aria-hidden="true">·</span>
                  <span>Ark UI v5 + Panda CSS v2</span>
                </div>
                {!staticExport && onCopyArtboard ? (
                  <div data-paper-export-ignore="true">
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`Copy ${artboardLabel} HTML for Paper`}
                      onClick={() => onCopyArtboard(artboardKey)}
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

            <div className={componentGrid}>
              {items.map((item) => (
                <article
                  key={item.id}
                  data-paper-component={item.id}
                  data-paper-category={item.category}
                  className={componentFrame}
                >
                  <div className={componentFrameTop}>
                    <div className={titleGroup}>
                      <Heading size="sm">{item.name}</Heading>
                      <div className={metaRow}>
                        <span>{item.recipeType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.engine}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.parts.length} parts</span>
                      </div>
                    </div>
                    {!staticExport && onSelectComponent ? (
                      <Button variant="ghost" size="sm" onClick={() => onSelectComponent(item.id)}>
                        Docs
                      </Button>
                    ) : null}
                  </div>

                  <div className={specimenStage}>
                    {isFloatingOverlaySpecimen(item.id) ? (
                      <PaperOverlaySpecimen componentId={item.id} />
                    ) : (
                      renderComponentPreview(item.id)
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
