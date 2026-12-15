import { Check, Copy } from "lucide-react"
import { css } from "styled-system/css"
import { Button, Heading, Text } from "../ui"
import {
  PAPER_COLOR_SWATCH_CLASSES,
  PAPER_FONT_FAMILY_CLASSES,
  PAPER_FONT_SIZE_CLASSES,
  PAPER_RADIUS_CLASSES,
  PAPER_SHADOW_CLASSES,
  PAPER_SPACING_BAR_CLASSES,
  PAPER_TOKENS
} from "./generated-paper-tokens"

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

const metaText = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const groupStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3"
})

const colorGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "repeat(2, minmax(0, 1fr))",
    sm: "repeat(3, minmax(0, 1fr))",
    lg: "repeat(5, minmax(0, 1fr))"
  },
  gap: "3"
})

const swatchTile = css({
  display: "flex",
  flexDirection: "column",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  overflow: "hidden"
})

const swatchChip = css({
  h: "10",
  w: "full",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})

const tileBody = css({
  display: "flex",
  flexDirection: "column",
  gap: "1",
  p: "2.5"
})

const tokenName = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
  wordBreak: "break-word"
})

const tokenValue = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums",
  wordBreak: "break-word"
})

const typeGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    md: "repeat(2, minmax(0, 1fr))"
  },
  gap: "3"
})

const specimenRowCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  p: "3.5",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas"
})

const sampleText = css({
  color: "fg.strong",
  lineHeight: "1.35"
})

const geometryGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "repeat(2, minmax(0, 1fr))",
    sm: "repeat(3, minmax(0, 1fr))",
    lg: "repeat(6, minmax(0, 1fr))"
  },
  gap: "3"
})

const radiusBox = css({
  h: "10",
  w: "full",
  bg: "bg.subtle",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.strong"
})

const shadowBox = css({
  h: "10",
  w: "full",
  borderRadius: "md",
  bg: "bg.panel",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default"
})

const scaleGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    sm: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))"
  },
  gap: "2.5"
})

const scaleItem = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
  p: "2.5",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas"
})

const scaleTopRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2"
})

const barTrack = css({
  h: "2",
  w: "full",
  borderRadius: "xs",
  bg: "bg.subtle",
  overflow: "hidden"
})

const barFill = css({
  h: "full",
  bg: "accent.default"
})

const semanticColors = PAPER_TOKENS.filter(
  (item) => item.category === "colors" && item.kind === "semantic"
)
const primitiveColors = PAPER_TOKENS.filter(
  (item) => item.category === "colors" && item.kind === "primitive"
)
const fontFamilies = PAPER_TOKENS.filter((item) => item.category === "fonts")
const fontSizes = PAPER_TOKENS.filter((item) => item.category === "fontSizes")
const radiiTokens = PAPER_TOKENS.filter((item) => item.category === "radii")
const shadowTokens = PAPER_TOKENS.filter((item) => item.category === "shadows")
const spacingTokens = PAPER_TOKENS.filter((item) => item.category === "spacing")
const sizeTokens = PAPER_TOKENS.filter((item) => item.category === "sizes")
const breakpointTokens = PAPER_TOKENS.filter((item) => item.category === "breakpoints")

const headerRightRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3"
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

export interface PaperFoundationsArtboardProps {
  staticExport?: boolean
  onCopyArtboard?: (artboardKey: string) => void
  copiedArtboardKey?: string | null
}

export function PaperFoundationsArtboard({
  staticExport = false,
  onCopyArtboard,
  copiedArtboardKey = null
}: PaperFoundationsArtboardProps = {}) {
  const isCopied = copiedArtboardKey === "foundations"
  return (
    <section
      id="paper-foundations"
      data-paper-artboard="foundations"
      aria-label="Foundations and Design Tokens Artboard"
      className={artboardSection}
    >
      <header className={artboardHeader}>
        <div>
          <Heading size="lg">01. Foundations &amp; Design Tokens</Heading>
          <Text size="xs" tone="muted">
            Canonical 143-token preset mapped to CSS custom properties and Paper Theme categories.
          </Text>
        </div>
        <div className={headerRightRow}>
          <div className={metaText}>
            <span>{PAPER_TOKENS.length} tokens</span>
            <span aria-hidden="true">·</span>
            <span>{semanticColors.length} semantic</span>
            <span aria-hidden="true">·</span>
            <span>{PAPER_TOKENS.length - semanticColors.length} primitive</span>
          </div>
          {!staticExport && onCopyArtboard ? (
            <div data-paper-export-ignore="true">
              <Button
                variant="outline"
                size="sm"
                aria-label="Copy 01. Foundations & Design Tokens HTML for Paper"
                onClick={() => onCopyArtboard("foundations")}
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

      <div className={groupStack}>
        <Heading size="sm">Semantic Color Tokens ({semanticColors.length})</Heading>
        <div className={colorGrid}>
          {semanticColors.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={swatchTile}
            >
              <div
                className={`${swatchChip} ${PAPER_COLOR_SWATCH_CLASSES[token.path] ?? ""}`}
                aria-hidden="true"
              />
              <div className={tileBody}>
                <span className={tokenName}>{token.name}</span>
                <span className={tokenValue}>{token.cssVar}</span>
                <span className={tokenValue}>
                  {token.obsidian} · {token.light}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={groupStack}>
        <Heading size="sm">Primitive Color Palettes ({primitiveColors.length})</Heading>
        <div className={colorGrid}>
          {primitiveColors.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={swatchTile}
            >
              <div
                className={`${swatchChip} ${PAPER_COLOR_SWATCH_CLASSES[token.path] ?? ""}`}
                aria-hidden="true"
              />
              <div className={tileBody}>
                <span className={tokenName}>{token.name}</span>
                <span className={tokenValue}>
                  {token.cssVar} · {token.obsidian}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={groupStack}>
        <Heading size="sm">
          Typography Families &amp; Scale ({fontFamilies.length + fontSizes.length})
        </Heading>
        <div className={typeGrid}>
          {fontFamilies.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={specimenRowCard}
            >
              <div className={scaleTopRow}>
                <span className={tokenName}>fonts.{token.name}</span>
                <span className={tokenValue}>{token.cssVar}</span>
              </div>
              <p className={`${sampleText} ${PAPER_FONT_FAMILY_CLASSES[token.path] ?? ""}`}>
                ForgeKit Design System · 0123456789
              </p>
              <span className={tokenValue}>{token.obsidian}</span>
            </div>
          ))}
          {fontSizes.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={specimenRowCard}
            >
              <div className={scaleTopRow}>
                <span className={tokenName}>fontSizes.{token.name}</span>
                <span className={tokenValue}>
                  {token.obsidian} · {token.cssVar}
                </span>
              </div>
              <p className={`${sampleText} ${PAPER_FONT_SIZE_CLASSES[token.path] ?? ""}`}>
                Typed tokens &amp; zero inline styles
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={groupStack}>
        <Heading size="sm">
          Radii &amp; Elevation ({radiiTokens.length + shadowTokens.length})
        </Heading>
        <div className={geometryGrid}>
          {radiiTokens.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={specimenRowCard}
            >
              <div
                className={`${radiusBox} ${PAPER_RADIUS_CLASSES[token.path] ?? ""}`}
                aria-hidden="true"
              />
              <span className={tokenName}>radii.{token.name}</span>
              <span className={tokenValue}>
                {token.obsidian} · {token.cssVar}
              </span>
            </div>
          ))}
          {shadowTokens.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={specimenRowCard}
            >
              <div
                className={`${shadowBox} ${PAPER_SHADOW_CLASSES[token.path] ?? ""}`}
                aria-hidden="true"
              />
              <span className={tokenName}>shadows.{token.name}</span>
              <span className={tokenValue}>{token.cssVar}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={groupStack}>
        <Heading size="sm">Spacing Scale ({spacingTokens.length})</Heading>
        <div className={scaleGrid}>
          {spacingTokens.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={scaleItem}
            >
              <div className={scaleTopRow}>
                <span className={tokenName}>spacing.{token.name}</span>
                <span className={tokenValue}>{token.obsidian}</span>
              </div>
              <div className={barTrack} aria-hidden="true">
                <div className={`${barFill} ${PAPER_SPACING_BAR_CLASSES[token.path] ?? ""}`} />
              </div>
              <span className={tokenValue}>{token.cssVar}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={groupStack}>
        <Heading size="sm">
          Container Sizes &amp; Breakpoints ({sizeTokens.length + breakpointTokens.length})
        </Heading>
        <div className={scaleGrid}>
          {sizeTokens.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={scaleItem}
            >
              <div className={scaleTopRow}>
                <span className={tokenName}>sizes.{token.name}</span>
                <span className={tokenValue}>{token.obsidian}</span>
              </div>
              <span className={tokenValue}>{token.cssVar}</span>
            </div>
          ))}
          {breakpointTokens.map((token) => (
            <div
              key={token.path}
              data-paper-token={token.path}
              data-paper-token-category={token.paperCategory}
              className={scaleItem}
            >
              <div className={scaleTopRow}>
                <span className={tokenName}>breakpoints.{token.name}</span>
                <span className={tokenValue}>{token.obsidian}</span>
              </div>
              <span className={tokenValue}>{token.cssVar}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
