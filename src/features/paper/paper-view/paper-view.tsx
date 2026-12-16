import { useRef, useState } from "react"
import { Check, ClipboardPaste, Copy, Download, Moon, Sun } from "lucide-react"
import { css } from "styled-system/css"
import { PaperDesignCanvas } from "../../../shared/paper/paper-design-canvas"
import {
  getPaperArtboardLabel,
  serializeElementForPaper
} from "../../../shared/paper/serialize-paper-html"
import type { PaperArtboardFilter } from "../../../shared/paper/types"
import type { DocsRoute, ThemeMode } from "../../../shared/types/design-system"
import { Button, Clipboard, Code, Heading, Text } from "../../../shared/ui"
import { PAPER_FILTER_TABS, PAPER_MCP_PROMPT } from "../consts"

const rootStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "6"
})

const heroHeader = css({
  display: "flex",
  flexDirection: { base: "column", lg: "row" },
  alignItems: { base: "flex-start", lg: "flex-end" },
  justifyContent: "space-between",
  gap: "4",
  pb: "5",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})

const leadWrap = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
  maxW: "3xl"
})

const metaRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2.5",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const workflowCard = css({
  display: "flex",
  flexDirection: "column",
  gap: "3.5",
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})

const workflowTopRow = css({
  display: "flex",
  flexDirection: { base: "column", md: "row" },
  alignItems: { base: "flex-start", md: "center" },
  justifyContent: "space-between",
  gap: "3"
})

const downloadLinksRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2"
})

const actionLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  h: "8",
  px: "3",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  color: "fg.default",
  fontSize: "xs",
  fontWeight: "500",
  textDecoration: "none",
  whiteSpace: "nowrap",
  flexShrink: 0,
  cursor: "pointer",
  transition: "background-color 140ms ease, border-color 140ms ease",
  _hover: {
    bg: "bg.subtle",
    borderColor: "border.strong",
    color: "fg.strong"
  },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})

const noticeLine = css({
  display: "block",
  fontFamily: "mono",
  fontSize: "xs",
  color: "accent.hover",
  fontVariantNumeric: "tabular-nums"
})

const promptPre = css({
  margin: "0",
  p: "3",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.default",
  lineHeight: "1.55",
  whiteSpace: "pre-wrap",
  overflowX: "auto"
})

const toolbarRow = css({
  display: "flex",
  flexDirection: { base: "column", lg: "row" },
  alignItems: { base: "stretch", lg: "center" },
  justifyContent: "space-between",
  gap: "3",
  pb: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})

const tabList = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2"
})

const controlButtonBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  h: "9",
  px: "3",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  fontSize: "xs",
  fontWeight: "500",
  whiteSpace: "nowrap",
  flexShrink: 0,
  cursor: "pointer",
  transition: "background-color 140ms ease, border-color 140ms ease, color 140ms ease",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})

const controlButtonActive = css({
  borderColor: "accent.default",
  bg: "bg.subtle",
  color: "accent.hover"
})

const controlButtonIdle = css({
  borderColor: "border.default",
  bg: "bg.panel",
  color: "fg.muted",
  _hover: {
    borderColor: "border.strong",
    color: "fg.default"
  }
})

const countText = css({
  fontFamily: "mono",
  fontSize: "2xs",
  fontVariantNumeric: "tabular-nums",
  opacity: "0.85"
})

const themeSwitchGroup = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  border: "none",
  p: "0",
  m: "0"
})

const iconXs = css({ h: "3.5", w: "3.5", flexShrink: 0 })

export interface PaperViewProps {
  onNavigate?: (route: DocsRoute) => void
}

function triggerBlobDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = objectUrl
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(objectUrl)
}

export function PaperView({ onNavigate }: PaperViewProps) {
  const [filter, setFilter] = useState<PaperArtboardFilter>("all")
  const [artboardTheme, setArtboardTheme] = useState<ThemeMode>("obsidian")
  const [copiedArtboardKey, setCopiedArtboardKey] = useState<string | null>(null)
  const [copyStatusMessage, setCopyStatusMessage] = useState<string | null>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)

  const handleCopyArtboard = async (artboardKey: string) => {
    const container = canvasWrapRef.current
    if (!container) {
      return
    }
    const artboardEl = container.querySelector(`[data-paper-artboard="${artboardKey}"]`)
    if (!artboardEl) {
      return
    }
    const label = getPaperArtboardLabel(artboardKey)
    const html = serializeElementForPaper(artboardEl, {
      layerName: label,
      forceRootWidthPx: 1440
    })
    await navigator.clipboard.writeText(html)
    setCopiedArtboardKey(artboardKey)
    setCopyStatusMessage(
      `Copied ${label} for Paper paste — press Ctrl+V / Cmd+V on your open Paper canvas.`
    )
  }

  const collectVisibleArtboards = () => {
    const container = canvasWrapRef.current
    if (!container) {
      return null
    }
    const artboardEls = Array.from(container.querySelectorAll("[data-paper-artboard]"))
    if (artboardEls.length === 0) {
      return null
    }
    const themeLabel = artboardTheme === "light" ? "Alabaster Light" : "Obsidian Dark"
    const entries = artboardEls.map((el) => {
      const key = el.getAttribute("data-paper-artboard") ?? "artboard"
      const label = getPaperArtboardLabel(key)
      const html = serializeElementForPaper(el, {
        layerName: `${themeLabel} / ${label}`,
        forceRootWidthPx: 1440
      })
      return { key, label, theme: artboardTheme, mcpArtboardName: `${themeLabel} / ${label}`, html }
    })
    return { themeLabel, entries }
  }

  const handleCopyAllVisibleArtboards = async () => {
    const collected = collectVisibleArtboards()
    if (!collected) {
      return
    }
    const wrapperHtml = `<div layer-name="ForgeKit UI / ${collected.themeLabel}" style="display: flex; flex-direction: column; gap: 32px; width: 1440px;">${collected.entries.map((entry) => entry.html).join("")}</div>`
    await navigator.clipboard.writeText(wrapperHtml)
    setCopiedArtboardKey("all-visible")
    setCopyStatusMessage(
      `Copied ${collected.entries.length} ${collected.themeLabel} artboards for Paper paste — press Ctrl+V / Cmd+V on your open Paper canvas.`
    )
  }

  const handleDownloadPaperHtml = () => {
    const collected = collectVisibleArtboards()
    if (!collected) {
      return
    }
    const htmlDocument = [
      "<!doctype html>",
      '<html lang="en">',
      "  <head>",
      '    <meta charset="UTF-8" />',
      `    <title>ForgeKit UI — Paper Design System (${collected.themeLabel})</title>`,
      "  </head>",
      '  <body style="margin: 0; padding: 32px; background-color: #090c10;">',
      `    <main layer-name="ForgeKit UI / ${collected.themeLabel}" style="display: flex; flex-direction: column; gap: 32px; width: 1440px;">`,
      ...collected.entries.map((entry) => `      ${entry.html}`),
      "    </main>",
      "  </body>",
      "</html>",
      ""
    ].join("\n")
    triggerBlobDownload(
      "forgekit-paper-design-system.html",
      htmlDocument,
      "text/html;charset=utf-8"
    )
    setCopyStatusMessage(
      `Downloaded forgekit-paper-design-system.html (${collected.entries.length} ${collected.themeLabel} artboards).`
    )
  }

  const handleDownloadArtboardsJson = () => {
    const collected = collectVisibleArtboards()
    if (!collected) {
      return
    }
    const manifest = {
      schema: "forgekit-paper-artboards/v1",
      theme: artboardTheme,
      artboardCount: collected.entries.length,
      artboards: collected.entries
    }
    triggerBlobDownload(
      "forgekit-paper-artboards.json",
      `${JSON.stringify(manifest, null, 2)}\n`,
      "application/json;charset=utf-8"
    )
    setCopyStatusMessage(
      `Downloaded forgekit-paper-artboards.json (${collected.entries.length} ${collected.themeLabel} artboards).`
    )
  }

  return (
    <div className={rootStack}>
      <header id="paper-overview" className={heroHeader}>
        <div className={leadWrap}>
          <Heading size="xl">Paper Design System Canvas</Heading>
          <Text size="sm" tone="muted">
            HTML and CSS-native sticker-sheet artboards generated directly from{" "}
            <Code>createForgekitPreset()</Code>, all 85 Ark UI v5 + Panda CSS v2 components (with
            open overlay anatomy), and 10 Page Blocks for instant Paper HTML paste,{" "}
            <Code>npm run paper:push</Code> MCP sync, or Paper Snapshot.
          </Text>
        </div>

        <div className={metaRow}>
          <span>143 tokens</span>
          <span aria-hidden="true">·</span>
          <span>85 components</span>
          <span aria-hidden="true">·</span>
          <span>10 page blocks</span>
        </div>
      </header>

      <section id="paper-artifacts" aria-label="Paper import artifacts" className={workflowCard}>
        <div className={workflowTopRow}>
          <div>
            <Heading size="sm">Import Into Paper</Heading>
            <Text size="xs" tone="muted">
              Click Copy Visible Artboards (or Copy for Paper on any section below) and press Ctrl+V
              / Cmd+V directly onto your open Paper canvas, or run <Code>npm run paper:push</Code>{" "}
              locally against Paper Desktop MCP.
            </Text>
          </div>

          <div className={downloadLinksRow}>
            <Button
              variant="solid"
              size="sm"
              onClick={handleCopyAllVisibleArtboards}
              aria-label="Copy visible artboards HTML for Paper paste"
            >
              {copiedArtboardKey === "all-visible" ? (
                <Check className={iconXs} aria-hidden="true" />
              ) : (
                <ClipboardPaste className={iconXs} aria-hidden="true" />
              )}
              <span>
                {copiedArtboardKey === "all-visible"
                  ? "Copied Artboards"
                  : "Copy Visible Artboards"}
              </span>
            </Button>

            <button type="button" onClick={handleDownloadArtboardsJson} className={actionLink}>
              <Download className={iconXs} aria-hidden="true" />
              <span>paper-artboards.json</span>
            </button>
            <button type="button" onClick={handleDownloadPaperHtml} className={actionLink}>
              <Download className={iconXs} aria-hidden="true" />
              <span>paper-design-system.html</span>
            </button>
            <a
              href="/paper-tokens.json"
              download="forgekit-paper-tokens.json"
              className={actionLink}
            >
              <Download className={iconXs} aria-hidden="true" />
              <span>paper-tokens.json</span>
            </a>

            <Clipboard.Root value={PAPER_MCP_PROMPT}>
              <Clipboard.Control>
                <Clipboard.Trigger aria-label="Copy Paper MCP sync prompt">
                  <Clipboard.Indicator copied={<Check className={iconXs} aria-hidden="true" />}>
                    <Copy className={iconXs} aria-hidden="true" />
                  </Clipboard.Indicator>
                  <span>Copy MCP Prompt</span>
                </Clipboard.Trigger>
              </Clipboard.Control>
            </Clipboard.Root>
          </div>
        </div>

        {copyStatusMessage ? <output className={noticeLine}>{copyStatusMessage}</output> : null}

        <pre className={promptPre}>{PAPER_MCP_PROMPT}</pre>
      </section>

      <div className={toolbarRow}>
        <div role="tablist" aria-label="Paper artboard filter" className={tabList}>
          {PAPER_FILTER_TABS.map((tab) => {
            const selected = tab.id === filter
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab.id)}
                className={`${controlButtonBase} ${selected ? controlButtonActive : controlButtonIdle}`}
              >
                <span>{tab.label}</span>
                <span className={countText}>{tab.count}</span>
              </button>
            )
          })}
        </div>

        <fieldset aria-label="Artboard surface theme" className={themeSwitchGroup}>
          <button
            type="button"
            aria-pressed={artboardTheme === "obsidian"}
            onClick={() => setArtboardTheme("obsidian")}
            className={`${controlButtonBase} ${artboardTheme === "obsidian" ? controlButtonActive : controlButtonIdle}`}
          >
            <Moon className={iconXs} aria-hidden="true" />
            <span>Obsidian Dark</span>
          </button>
          <button
            type="button"
            aria-pressed={artboardTheme === "light"}
            onClick={() => setArtboardTheme("light")}
            className={`${controlButtonBase} ${artboardTheme === "light" ? controlButtonActive : controlButtonIdle}`}
          >
            <Sun className={iconXs} aria-hidden="true" />
            <span>Alabaster Light</span>
          </button>
        </fieldset>
      </div>

      <div ref={canvasWrapRef}>
        <PaperDesignCanvas
          theme={artboardTheme}
          filter={filter}
          copiedArtboardKey={copiedArtboardKey}
          onCopyArtboard={handleCopyArtboard}
          onSelectComponent={
            onNavigate ? (componentId) => onNavigate({ kind: "component", componentId }) : undefined
          }
          onSelectBlock={
            onNavigate ? (blockId) => onNavigate({ kind: "blocks", blockId }) : undefined
          }
        />
      </div>
    </div>
  )
}
