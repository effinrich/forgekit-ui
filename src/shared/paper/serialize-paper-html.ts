import type { ThemeMode } from "../types/design-system"
import type { PaperArtboardExportItem } from "./types"

export interface SerializePaperElementOptions {
  layerName?: string
  forceRootWidthPx?: number
}

export const PAPER_ARTBOARD_LABELS: Readonly<Record<string, string>> = {
  foundations: "01. Foundations & Design Tokens",
  "components-primitives": "02. Primitives",
  "components-forms": "03. Form Controls",
  "components-overlays": "04. Overlays & Floating",
  "components-navigation": "05. Navigation",
  "components-data-display": "06. Data Display",
  blocks: "07. Composed Page Blocks"
}

const SKIPPED_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"])

const TEXT_BEARING_TAGS = new Set([
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "SPAN",
  "A",
  "CODE",
  "PRE",
  "LABEL",
  "BUTTON",
  "TH",
  "TD",
  "LI",
  "STRONG",
  "EM",
  "SMALL"
])

const SVG_ALLOWED_ATTRS = [
  "viewBox",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "points",
  "width",
  "height",
  "transform",
  "opacity",
  "fill-rule",
  "clip-rule"
]

export function getPaperArtboardLabel(artboardKey: string): string {
  return PAPER_ARTBOARD_LABELS[artboardKey] ?? artboardKey
}

function escapeHtmlText(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function sanitizeCssValue(value: string): string {
  return value.replace(/"/g, "'").trim()
}

function isTransparentColor(value: string): boolean {
  const clean = value.trim().toLowerCase()
  return clean === "" || clean === "transparent" || clean === "rgba(0, 0, 0, 0)"
}

function hasDirectNonEmptyText(el: Element): boolean {
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === 3 && (child.textContent ?? "").trim().length > 0) {
      return true
    }
  }
  return false
}

function resolveLayerName(
  el: Element,
  isRoot: boolean,
  options: SerializePaperElementOptions
): string | null {
  if (isRoot && options.layerName) {
    return options.layerName
  }
  const explicit = el.getAttribute("layer-name")
  if (explicit && explicit.trim()) {
    return explicit.trim()
  }
  const artboardKey = el.getAttribute("data-paper-artboard")
  if (artboardKey) {
    return PAPER_ARTBOARD_LABELS[artboardKey] ?? artboardKey
  }
  const tokenPath = el.getAttribute("data-paper-token")
  if (tokenPath) {
    return `Token / ${tokenPath}`
  }
  const componentId = el.getAttribute("data-paper-component")
  if (componentId) {
    return `Component / ${componentId}`
  }
  const blockId = el.getAttribute("data-paper-block")
  if (blockId) {
    return `Block / ${blockId}`
  }
  const ariaLabel = el.getAttribute("aria-label")
  if (ariaLabel && ariaLabel.trim()) {
    return ariaLabel.trim()
  }
  return null
}

function buildDataPaperAttributes(el: Element): string {
  const preserved = [
    "data-paper-artboard",
    "data-paper-token",
    "data-paper-token-category",
    "data-paper-component",
    "data-paper-category",
    "data-paper-block",
    "data-paper-block-category",
    "data-theme"
  ]
  const parts: string[] = []
  for (const attrName of preserved) {
    const val = el.getAttribute(attrName)
    if (val !== null) {
      parts.push(`${attrName}="${escapeAttr(val)}"`)
    }
  }
  return parts.length > 0 ? ` ${parts.join(" ")}` : ""
}

function serializeSvgNode(svgEl: Element, isRootSvg: boolean): string {
  const computed = window.getComputedStyle(svgEl)
  if (computed.display === "none" || computed.visibility === "hidden") {
    return ""
  }
  const tag = svgEl.tagName.toLowerCase()
  const attrs: string[] = []
  if (isRootSvg) {
    attrs.push('xmlns="http://www.w3.org/2000/svg"')
    const rect = svgEl.getBoundingClientRect()
    const w = Math.max(Math.round(rect.width), 12)
    const h = Math.max(Math.round(rect.height), 12)
    attrs.push(`width="${w}"`, `height="${h}"`)
    for (const attr of SVG_ALLOWED_ATTRS) {
      if (attr === "width" || attr === "height") {
        continue
      }
      const val = svgEl.getAttribute(attr)
      if (val !== null) {
        attrs.push(`${attr}="${escapeAttr(val)}"`)
      }
    }
    const color = sanitizeCssValue(computed.color)
    attrs.push(
      `style="${escapeAttr(`width: ${w}px; height: ${h}px; color: ${color}; flex-shrink: 0; display: block;`)}"`
    )
  } else {
    for (const attr of SVG_ALLOWED_ATTRS) {
      const val = svgEl.getAttribute(attr)
      if (val !== null) {
        attrs.push(`${attr}="${escapeAttr(val)}"`)
      }
    }
  }

  const childMarkup = Array.from(svgEl.children)
    .map((child) => serializeSvgNode(child, false))
    .join("")

  return childMarkup.length > 0
    ? `<${tag} ${attrs.join(" ")}>${childMarkup}</${tag}>`
    : `<${tag} ${attrs.join(" ")} />`
}

function formatBoxShorthand(
  top: string,
  right: string,
  bottom: string,
  left: string
): string | null {
  if (top === "0px" && right === "0px" && bottom === "0px" && left === "0px") {
    return null
  }
  if (top === right && right === bottom && bottom === left) {
    return top
  }
  if (top === bottom && left === right) {
    return `${top} ${right}`
  }
  return `${top} ${right} ${bottom} ${left}`
}

const TABLE_SECTION_TAGS = new Set(["TABLE", "THEAD", "TBODY", "TFOOT"])

function parseGridTrackCount(gridTemplateColumns: string): number {
  const trimmed = gridTemplateColumns.trim()
  if (!trimmed || trimmed === "none") {
    return 0
  }
  return trimmed.split(/\s+/).filter((token) => token.length > 0).length
}

function buildInlineStyles(
  el: Element,
  parentContext: { display: string; gridColumns: number },
  isRoot: boolean,
  options: SerializePaperElementOptions
): string {
  const computed = window.getComputedStyle(el)
  const rect = el.getBoundingClientRect()
  const styles: string[] = []
  const tagUpper = el.tagName.toUpperCase()

  const visibleElementChildren = Array.from(el.children).filter((child) => {
    if (SKIPPED_TAGS.has(child.tagName.toUpperCase())) {
      return false
    }
    if (child.getAttribute("data-paper-export-ignore") === "true") {
      return false
    }
    const cs = window.getComputedStyle(child)
    return cs.display !== "none" && cs.visibility !== "hidden" && !child.hasAttribute("hidden")
  })
  const hasText = hasDirectNonEmptyText(el)
  const isVisualEmptyBox = visibleElementChildren.length === 0 && !hasText

  const rawDisplay = computed.display
  const isOriginalFlex = rawDisplay === "flex" || rawDisplay === "inline-flex"
  const isOriginalGrid = rawDisplay === "grid" || rawDisplay === "inline-grid"
  const gridTrackCount = isOriginalGrid ? parseGridTrackCount(computed.gridTemplateColumns) : 0

  if (TABLE_SECTION_TAGS.has(tagUpper)) {
    styles.push("display: flex", "flex-direction: column", "width: 100%")
  } else if (tagUpper === "TR") {
    styles.push("display: flex", "flex-direction: row", "align-items: center", "width: 100%")
  } else if (tagUpper === "TH" || tagUpper === "TD") {
    styles.push("display: flex", "align-items: center")
  } else if (isOriginalGrid) {
    styles.push("display: flex")
    if (gridTrackCount > 1) {
      styles.push("flex-direction: row", "flex-wrap: wrap")
    } else {
      styles.push("flex-direction: column")
    }
  } else if (isOriginalFlex) {
    styles.push("display: flex")
  } else if (rawDisplay === "inline-block") {
    styles.push(visibleElementChildren.length > 0 ? "display: flex" : "display: block")
  } else if (rawDisplay === "inline") {
    styles.push(visibleElementChildren.length > 0 ? "display: flex" : "display: block")
  } else if (visibleElementChildren.length > 0 && !hasText) {
    styles.push("display: flex", "flex-direction: column")
  } else {
    styles.push("display: block")
  }

  const position = computed.position
  if (position && position !== "static") {
    const normalizedPos = position === "fixed" ? "relative" : position
    styles.push(`position: ${normalizedPos}`)
    if (normalizedPos === "absolute") {
      for (const edge of ["top", "right", "bottom", "left"] as const) {
        const val = computed[edge]
        if (val && val !== "auto") {
          styles.push(`${edge}: ${val}`)
        }
      }
    }
    if (computed.zIndex && computed.zIndex !== "auto") {
      styles.push(`z-index: ${computed.zIndex}`)
    }
  }

  if (isOriginalFlex) {
    if (computed.flexDirection && computed.flexDirection !== "row") {
      styles.push(`flex-direction: ${computed.flexDirection}`)
    }
    if (computed.flexWrap && computed.flexWrap !== "nowrap") {
      styles.push(`flex-wrap: ${computed.flexWrap}`)
    }
    if (computed.alignItems && computed.alignItems !== "normal") {
      styles.push(`align-items: ${computed.alignItems}`)
    }
    if (computed.justifyContent && computed.justifyContent !== "normal") {
      styles.push(`justify-content: ${computed.justifyContent}`)
    }
  } else if (isOriginalGrid) {
    if (
      computed.alignItems &&
      computed.alignItems !== "normal" &&
      computed.alignItems !== "stretch"
    ) {
      styles.push(`align-items: ${computed.alignItems}`)
    }
  }

  if (isOriginalFlex || isOriginalGrid) {
    const rowGap = computed.rowGap
    const colGap = computed.columnGap
    const hasRowGap = Boolean(rowGap && rowGap !== "normal" && rowGap !== "0px")
    const hasColGap = Boolean(colGap && colGap !== "normal" && colGap !== "0px")
    if (hasRowGap && hasColGap && rowGap === colGap) {
      styles.push(`gap: ${rowGap}`)
    } else {
      if (hasRowGap) {
        styles.push(`row-gap: ${rowGap}`)
      }
      if (hasColGap) {
        styles.push(`column-gap: ${colGap}`)
      }
    }
  }

  const parentIsFlex = parentContext.display.includes("flex")
  const parentIsMultiColGrid =
    parentContext.display.includes("grid") && parentContext.gridColumns > 1
  const parentIsSingleColGrid =
    parentContext.display.includes("grid") && parentContext.gridColumns <= 1

  if (parentIsMultiColGrid && rect.width > 0) {
    styles.push(`width: ${Math.max(Math.floor(rect.width), 1)}px`, "flex-shrink: 0")
  } else if (parentIsSingleColGrid) {
    styles.push("width: 100%")
  } else if (tagUpper === "TH" || tagUpper === "TD") {
    if (rect.width > 0) {
      styles.push(`width: ${Math.max(Math.floor(rect.width), 1)}px`, "flex-shrink: 0")
    }
  } else if (parentIsFlex) {
    if (computed.flexGrow && computed.flexGrow !== "0") {
      styles.push(`flex-grow: ${computed.flexGrow}`)
    }
    if (computed.flexShrink && computed.flexShrink !== "1") {
      styles.push(`flex-shrink: ${computed.flexShrink}`)
    }
    if (computed.flexBasis && computed.flexBasis !== "auto") {
      styles.push(`flex-basis: ${computed.flexBasis}`)
    }
    if (computed.alignSelf && computed.alignSelf !== "auto" && computed.alignSelf !== "normal") {
      styles.push(`align-self: ${computed.alignSelf}`)
    }
  }

  const assignedExplicitWidth =
    parentIsMultiColGrid || parentIsSingleColGrid || tagUpper === "TH" || tagUpper === "TD"

  if (isRoot) {
    const rootW = options.forceRootWidthPx ?? Math.max(Math.round(rect.width), 320)
    styles.push(`width: ${rootW}px`)
  } else if (isVisualEmptyBox && rect.width > 0 && rect.height > 0) {
    if (!assignedExplicitWidth) {
      styles.push(`width: ${Math.round(rect.width)}px`)
    }
    styles.push(`height: ${Math.round(rect.height)}px`)
  } else if (
    tagUpper === "BUTTON" ||
    tagUpper === "INPUT" ||
    tagUpper === "TEXTAREA" ||
    tagUpper === "SELECT"
  ) {
    if (rect.height > 0) {
      styles.push(`min-height: ${Math.round(rect.height)}px`)
    }
    if (
      !assignedExplicitWidth &&
      (tagUpper === "INPUT" || tagUpper === "TEXTAREA" || tagUpper === "SELECT") &&
      rect.width > 0
    ) {
      styles.push(`width: ${Math.round(rect.width)}px`)
    }
  } else {
    if (computed.minWidth && computed.minWidth !== "0px" && computed.minWidth !== "auto") {
      styles.push(`min-width: ${computed.minWidth}`)
    } else if (parentIsFlex && computed.minWidth === "0px") {
      styles.push("min-width: 0px")
    }
    if (
      computed.maxWidth &&
      computed.maxWidth !== "none" &&
      parseFloat(computed.maxWidth) < 10000
    ) {
      styles.push(`max-width: ${computed.maxWidth}`)
    }
    if (computed.minHeight && computed.minHeight !== "0px" && computed.minHeight !== "auto") {
      styles.push(`min-height: ${computed.minHeight}`)
    }
  }

  const padding = formatBoxShorthand(
    computed.paddingTop,
    computed.paddingRight,
    computed.paddingBottom,
    computed.paddingLeft
  )
  if (padding) {
    styles.push(`padding: ${padding}`)
  }

  if (!isTransparentColor(computed.backgroundColor)) {
    styles.push(`background-color: ${sanitizeCssValue(computed.backgroundColor)}`)
  }
  if (computed.backgroundImage && computed.backgroundImage !== "none") {
    styles.push(`background-image: ${sanitizeCssValue(computed.backgroundImage)}`)
  }

  const bt =
    computed.borderTopWidth !== "0px" && computed.borderTopStyle !== "none"
      ? `${computed.borderTopWidth} ${computed.borderTopStyle} ${sanitizeCssValue(computed.borderTopColor)}`
      : null
  const br =
    computed.borderRightWidth !== "0px" && computed.borderRightStyle !== "none"
      ? `${computed.borderRightWidth} ${computed.borderRightStyle} ${sanitizeCssValue(computed.borderRightColor)}`
      : null
  const bb =
    computed.borderBottomWidth !== "0px" && computed.borderBottomStyle !== "none"
      ? `${computed.borderBottomWidth} ${computed.borderBottomStyle} ${sanitizeCssValue(computed.borderBottomColor)}`
      : null
  const bl =
    computed.borderLeftWidth !== "0px" && computed.borderLeftStyle !== "none"
      ? `${computed.borderLeftWidth} ${computed.borderLeftStyle} ${sanitizeCssValue(computed.borderLeftColor)}`
      : null

  if (bt && bt === br && br === bb && bb === bl) {
    styles.push(`border: ${bt}`)
  } else {
    if (bt) {
      styles.push(`border-top: ${bt}`)
    }
    if (br) {
      styles.push(`border-right: ${br}`)
    }
    if (bb) {
      styles.push(`border-bottom: ${bb}`)
    }
    if (bl) {
      styles.push(`border-left: ${bl}`)
    }
  }

  if (computed.borderRadius && computed.borderRadius !== "0px") {
    styles.push(`border-radius: ${computed.borderRadius}`)
  }
  if (computed.boxShadow && computed.boxShadow !== "none") {
    styles.push(`box-shadow: ${sanitizeCssValue(computed.boxShadow)}`)
  }
  if (computed.opacity && computed.opacity !== "1") {
    styles.push(`opacity: ${computed.opacity}`)
  }
  if (computed.overflowX === "hidden" && computed.overflowY === "hidden") {
    styles.push("overflow: hidden")
  }

  const needsTextStyles =
    hasText ||
    TEXT_BEARING_TAGS.has(tagUpper) ||
    tagUpper === "INPUT" ||
    tagUpper === "TEXTAREA" ||
    tagUpper === "SELECT"

  if (needsTextStyles) {
    styles.push(`color: ${sanitizeCssValue(computed.color)}`)
    styles.push(`font-family: ${sanitizeCssValue(computed.fontFamily)}`)
    styles.push(`font-size: ${computed.fontSize}`)
    styles.push(`font-weight: ${computed.fontWeight}`)
    if (computed.fontStyle && computed.fontStyle !== "normal") {
      styles.push(`font-style: ${computed.fontStyle}`)
    }
    if (computed.lineHeight && computed.lineHeight !== "normal") {
      styles.push(`line-height: ${computed.lineHeight}`)
    }
    if (
      computed.letterSpacing &&
      computed.letterSpacing !== "normal" &&
      computed.letterSpacing !== "0px"
    ) {
      styles.push(`letter-spacing: ${computed.letterSpacing}`)
    }
    if (computed.textTransform && computed.textTransform !== "none") {
      styles.push(`text-transform: ${computed.textTransform}`)
    }
    if (computed.textDecorationLine && computed.textDecorationLine !== "none") {
      styles.push(`text-decoration: ${computed.textDecorationLine}`)
    }
    if (computed.textAlign && computed.textAlign !== "start" && computed.textAlign !== "left") {
      styles.push(`text-align: ${computed.textAlign}`)
    }
    if (computed.whiteSpace && computed.whiteSpace !== "normal") {
      styles.push(`white-space: ${computed.whiteSpace}`)
    }
    if (computed.fontVariantNumeric && computed.fontVariantNumeric !== "normal") {
      styles.push(`font-variant-numeric: ${computed.fontVariantNumeric}`)
    }
    if (computed.wordBreak && computed.wordBreak !== "normal") {
      styles.push(`word-break: ${computed.wordBreak}`)
    }
  }

  return styles.join("; ")
}

function normalizeTagForPaper(tagUpper: string): string {
  if (
    tagUpper === "BUTTON" ||
    tagUpper === "FIELDSET" ||
    tagUpper === "FORM" ||
    tagUpper === "SELECT" ||
    tagUpper === "TABLE" ||
    tagUpper === "THEAD" ||
    tagUpper === "TBODY" ||
    tagUpper === "TFOOT" ||
    tagUpper === "TR" ||
    tagUpper === "TH" ||
    tagUpper === "TD" ||
    tagUpper === "UL" ||
    tagUpper === "OL" ||
    tagUpper === "LI"
  ) {
    return "div"
  }
  return tagUpper.toLowerCase()
}

function serializeNode(
  node: Node,
  parentContext: { display: string; gridColumns: number },
  isRoot: boolean,
  options: SerializePaperElementOptions
): string {
  if (node.nodeType === 3) {
    const raw = node.textContent ?? ""
    if (raw.trim().length === 0) {
      return raw.includes(" ") ? " " : ""
    }
    return escapeHtmlText(raw)
  }

  if (!(node instanceof Element)) {
    return ""
  }

  const el = node
  const tagUpper = el.tagName.toUpperCase()
  if (SKIPPED_TAGS.has(tagUpper)) {
    return ""
  }
  if (el.getAttribute("data-paper-export-ignore") === "true" || el.hasAttribute("hidden")) {
    return ""
  }

  if (tagUpper === "SVG") {
    return serializeSvgNode(el, true)
  }

  const computed = window.getComputedStyle(el)
  if (computed.display === "none" || computed.visibility === "hidden") {
    return ""
  }

  if (
    tagUpper === "INPUT" &&
    computed.position === "absolute" &&
    (computed.opacity === "0" || parseFloat(computed.width) <= 1)
  ) {
    return ""
  }

  const layerName = resolveLayerName(el, isRoot, options)
  const layerAttr = layerName ? ` layer-name="${escapeAttr(layerName)}"` : ""
  const dataAttrs = buildDataPaperAttributes(el)
  const inlineStyle = buildInlineStyles(el, parentContext, isRoot, options)
  const styleAttr = inlineStyle ? ` style="${escapeAttr(inlineStyle)}"` : ""

  if (el instanceof HTMLInputElement) {
    if (el.type === "checkbox" || el.type === "radio" || el.type === "hidden") {
      return ""
    }
    const displayValue = el.value || el.placeholder || ""
    return `<div${layerAttr}${dataAttrs}${styleAttr}>${escapeHtmlText(displayValue)}</div>`
  }

  if (el instanceof HTMLTextAreaElement) {
    const displayValue = el.value || el.placeholder || ""
    return `<div${layerAttr}${dataAttrs}${styleAttr}>${escapeHtmlText(displayValue)}</div>`
  }

  if (tagUpper === "IMG" && el instanceof HTMLImageElement) {
    const srcAttr = el.getAttribute("src")
      ? ` src="${escapeAttr(el.getAttribute("src") ?? "")}"`
      : ""
    const altAttr = ` alt="${escapeAttr(el.alt || "")}"`
    return `<img${layerAttr}${srcAttr}${altAttr}${styleAttr} />`
  }

  if (tagUpper === "HR" || tagUpper === "BR") {
    return `<div${styleAttr}></div>`
  }

  const normalizedTag = normalizeTagForPaper(tagUpper)

  const currentDisplay = computed.display || "block"
  const currentGridCols =
    currentDisplay === "grid" || currentDisplay === "inline-grid"
      ? parseGridTrackCount(computed.gridTemplateColumns)
      : 0
  const nextParentContext = { display: currentDisplay, gridColumns: currentGridCols }

  const childrenHtml = Array.from(el.childNodes)
    .map((child) => serializeNode(child, nextParentContext, false, options))
    .join("")

  return `<${normalizedTag}${layerAttr}${dataAttrs}${styleAttr}>${childrenHtml}</${normalizedTag}>`
}

/**
 * Serializes a live DOM Element into Paper-native HTML (`paper.design/docs/paste/html`):
 * - Resolves computed CSS styles into inline `style="..."` attributes (Paper ignores `<style>` and `class`).
 * - Attaches human-readable `layer-name="..."` labels to artboards, tokens, components, and blocks.
 * - Never mutates the live React DOM tree.
 */
export function serializeElementForPaper(
  root: Element,
  options: SerializePaperElementOptions = {}
): string {
  return serializeNode(root, { display: "block", gridColumns: 0 }, true, options)
}

export function extractArtboardExportFromElement(
  artboardEl: Element,
  theme: ThemeMode
): PaperArtboardExportItem {
  const artboardKey = artboardEl.getAttribute("data-paper-artboard") ?? "artboard"
  const name = getPaperArtboardLabel(artboardKey)
  const themeLabel = theme === "light" ? "Alabaster Light" : "Obsidian Dark"
  const mcpArtboardName = `${themeLabel} / ${name}`
  const rect = artboardEl.getBoundingClientRect()
  const computed = window.getComputedStyle(artboardEl)

  const width = Math.max(Math.round(rect.width), 1440)
  const height = Math.max(Math.round(rect.height), 400)
  const backgroundColor = computed.backgroundColor || (theme === "light" ? "#ffffff" : "#0d1117")
  const padding = `${computed.paddingTop} ${computed.paddingRight} ${computed.paddingBottom} ${computed.paddingLeft}`
  const gap = computed.rowGap && computed.rowGap !== "normal" ? computed.rowGap : "24px"

  const html = serializeElementForPaper(artboardEl, {
    layerName: mcpArtboardName,
    forceRootWidthPx: width
  })

  const childrenHtml: string[] = []
  for (const child of Array.from(artboardEl.children)) {
    if (child.getAttribute("data-paper-export-ignore") === "true") {
      continue
    }
    const serializedChild = serializeElementForPaper(child)
    if (serializedChild.trim().length > 0) {
      childrenHtml.push(serializedChild)
    }
  }

  return {
    id: `${theme}-${artboardKey}`,
    artboardKey,
    theme,
    name,
    mcpArtboardName,
    width,
    height,
    backgroundColor,
    padding,
    gap,
    html,
    childrenHtml
  }
}
