import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "playwright"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { transformWithOxc } from "vite"
import { PaperDesignCanvas } from "../src/shared/paper/paper-design-canvas.tsx"
import {
  type SerializePaperElementOptions,
  getPaperArtboardLabel
} from "../src/shared/paper/serialize-paper-html.ts"
import type {
  PaperArtboardExportItem,
  PaperArtboardsManifest
} from "../src/shared/paper/types.ts"
import type { ThemeMode } from "../src/shared/types/design-system.ts"
import { writePaperTokenArtifacts } from "./export-paper-tokens.ts"
import { writeTokenArtifacts } from "./export-tokens.ts"

declare global {
  interface Window {
    __serializeElementForPaper?: (
      root: Element,
      options?: SerializePaperElementOptions
    ) => string
  }
}

const STAGE_MEASUREMENT_CSS = `
html, body {
  margin: 0;
  padding: 0;
  background-color: #06080b;
  color: #e6edf3;
  font-family: var(--fonts-sans);
  -webkit-font-smoothing: antialiased;
}
.paper-measure-stage {
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 1440px;
  margin: 0;
  padding: 0;
}
.paper-root-artboard {
  width: 1440px;
}
`

async function buildMeasurementStageHtml(rootDir: string): Promise<{
  stageHtml: string
  tokenCount: number
}> {
  writeTokenArtifacts(rootDir)
  const manifest = writePaperTokenArtifacts(rootDir)

  const tokensCss = readFileSync(path.resolve(rootDir, "public/tokens.css"), "utf8")
  const pandaCss = readFileSync(path.resolve(rootDir, "src/styles/panda.css"), "utf8")
  const serializerTs = readFileSync(
    path.resolve(rootDir, "src/shared/paper/serialize-paper-html.ts"),
    "utf8"
  )
  const transformedSerializer = await transformWithOxc(serializerTs, "serialize-paper-html.ts")

  const obsidianMarkup = renderToStaticMarkup(
    createElement(PaperDesignCanvas, {
      theme: "obsidian",
      filter: "all",
      staticExport: true
    })
  )

  const lightMarkup = renderToStaticMarkup(
    createElement(PaperDesignCanvas, {
      theme: "light",
      filter: "all",
      staticExport: true
    })
  )

  const stageHtml = [
    "<!doctype html>",
    '<html lang="en" class="dark" data-theme="obsidian">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=1440, initial-scale=1.0" />',
    '    <script type="module">',
    transformedSerializer.code,
    "window.__serializeElementForPaper = serializeElementForPaper;",
    "    </script>",
    "    <style>",
    tokensCss,
    pandaCss,
    STAGE_MEASUREMENT_CSS,
    "    </style>",
    "  </head>",
    "  <body>",
    '    <main class="paper-measure-stage">',
    '      <section data-paper-root-artboard="obsidian" class="paper-root-artboard">',
    `        ${obsidianMarkup}`,
    "      </section>",
    '      <section data-paper-root-artboard="light" class="paper-root-artboard">',
    `        ${lightMarkup}`,
    "      </section>",
    "    </main>",
    "  </body>",
    "</html>"
  ].join("\n")

  return {
    stageHtml,
    tokenCount: manifest.tokenCount
  }
}

function buildStandaloneInlineHtmlDocument(
  artboards: readonly PaperArtboardExportItem[],
  tokenCount: number
): string {
  const obsidianArtboards = artboards.filter((item) => item.theme === "obsidian")
  const lightArtboards = artboards.filter((item) => item.theme === "light")

  return [
    "<!doctype html>",
    '<html lang="en">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=1480, initial-scale=1.0" />',
    "    <title>ForgeKit UI — Paper Design System Artboards (Inline CSS)</title>",
    "  </head>",
    '  <body style="margin: 0px; padding: 0px; background-color: rgb(6, 8, 11); color: rgb(230, 237, 243); font-family: \'Public Sans\', ui-sans-serif, system-ui, sans-serif;">',
    '    <main layer-name="ForgeKit UI Design System" style="display: flex; flex-direction: column; gap: 48px; width: 1440px; margin: 0px auto; padding: 40px 20px 64px;">',
    '      <header layer-name="Design System Header" style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid rgb(34, 43, 54);">',
    '        <div style="display: flex; flex-direction: column; gap: 6px;">',
    '          <h1 style="margin: 0px; font-family: \'Plus Jakarta Sans\', ui-sans-serif, system-ui, sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; color: rgb(240, 246, 252);">ForgeKit UI — Paper Design System</h1>',
    '          <p style="margin: 0px; font-size: 14px; color: rgb(139, 148, 158);">Inline-styled HTML &amp; CSS artboards with layer-name labels for direct Paper paste and Paper MCP write_html sync.</p>',
    "        </div>",
    `        <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; color: rgb(139, 148, 158); font-variant-numeric: tabular-nums;">${tokenCount} tokens · 85 components · 10 page blocks · Obsidian &amp; Light</div>`,
    "      </header>",
    '      <section layer-name="Suite / Obsidian Dark" data-paper-root-artboard="obsidian" style="display: flex; flex-direction: column; gap: 32px; width: 1440px; padding: 24px; border-radius: 12px; border: 1px solid rgb(34, 43, 54); background-color: rgb(9, 13, 18);">',
    ...obsidianArtboards.map((item) => `        ${item.html}`),
    "      </section>",
    '      <section layer-name="Suite / Alabaster High-Contrast Light" data-paper-root-artboard="light" style="display: flex; flex-direction: column; gap: 32px; width: 1440px; padding: 24px; border-radius: 12px; border: 1px solid rgb(208, 215, 222); background-color: rgb(246, 248, 250);">',
    ...lightArtboards.map((item) => `        ${item.html}`),
    "      </section>",
    "    </main>",
    "  </body>",
    "</html>",
    ""
  ].join("\n")
}

function resolveChromiumExecutablePath(): string | undefined {
  const defaultPath = chromium.executablePath()
  if (defaultPath && existsSync(defaultPath)) {
    return undefined
  }
  const browsersDir = process.env.PLAYWRIGHT_BROWSERS_PATH ?? "/ms-playwright"
  if (existsSync(browsersDir)) {
    for (const entry of readdirSync(browsersDir).sort().reverse()) {
      if (entry.startsWith("chromium_headless_shell-")) {
        const candidate = path.join(
          browsersDir,
          entry,
          "chrome-headless-shell-linux64",
          "chrome-headless-shell"
        )
        if (existsSync(candidate)) {
          return candidate
        }
      }
      if (entry.startsWith("chromium-")) {
        const candidate = path.join(browsersDir, entry, "chrome-linux", "chrome")
        if (existsSync(candidate)) {
          return candidate
        }
      }
    }
  }
  return undefined
}

export async function exportPaperDesignSystem(rootDir = process.cwd()): Promise<{
  html: string
  manifest: PaperArtboardsManifest
}> {
  const { stageHtml, tokenCount } = await buildMeasurementStageHtml(rootDir)

  const executablePath = resolveChromiumExecutablePath()
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath
      ? {
          executablePath,
          args: ["--no-sandbox", "--disable-setuid-sandbox"]
        }
      : {})
  })
  const artboards: PaperArtboardExportItem[] = []

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 }
    })
    await page.setContent(stageHtml, { waitUntil: "domcontentloaded" })
    await page.waitForFunction(() => typeof window.__serializeElementForPaper === "function")

    const themes: readonly ThemeMode[] = ["obsidian", "light"]

    for (const theme of themes) {
      const themeLabel = theme === "light" ? "Alabaster Light" : "Obsidian Dark"
      const artboardLocators = await page
        .locator(`[data-paper-root-artboard="${theme}"] [data-paper-artboard]`)
        .all()

      for (const locator of artboardLocators) {
        const meta = await locator.evaluate((el) => {
          const rect = el.getBoundingClientRect()
          const computed = window.getComputedStyle(el)
          return {
            artboardKey: el.getAttribute("data-paper-artboard") ?? "artboard",
            width: Math.max(Math.round(rect.width), 1440),
            height: Math.max(Math.round(rect.height), 400),
            backgroundColor: computed.backgroundColor || "#0d1117",
            padding: `${computed.paddingTop} ${computed.paddingRight} ${computed.paddingBottom} ${computed.paddingLeft}`,
            gap: computed.rowGap && computed.rowGap !== "normal" ? computed.rowGap : "24px",
            childCount: el.children.length
          }
        })

        const name = getPaperArtboardLabel(meta.artboardKey)
        const mcpArtboardName = `${themeLabel} / ${name}`

        const html = await locator.evaluate(
          (el, opts) => window.__serializeElementForPaper?.(el, opts) ?? "",
          {
            layerName: mcpArtboardName,
            forceRootWidthPx: meta.width
          }
        )

        const childrenHtml: string[] = []
        for (let idx = 0; idx < meta.childCount; idx += 1) {
          const childLocator = locator.locator(`:scope > *:nth-child(${idx + 1})`)
          const shouldIgnore = await childLocator.evaluate(
            (el) => el.getAttribute("data-paper-export-ignore") === "true"
          )
          if (shouldIgnore) {
            continue
          }
          const childHtml = await childLocator.evaluate(
            (el) => window.__serializeElementForPaper?.(el, {}) ?? ""
          )
          if (childHtml.trim().length > 0) {
            childrenHtml.push(childHtml)
          }
        }

        artboards.push({
          id: `${theme}-${meta.artboardKey}`,
          artboardKey: meta.artboardKey,
          theme,
          name,
          mcpArtboardName,
          width: meta.width,
          height: meta.height,
          backgroundColor: meta.backgroundColor,
          padding: meta.padding,
          gap: meta.gap,
          html,
          childrenHtml
        })
      }
    }
  } finally {
    await browser.close()
  }

  const manifest: PaperArtboardsManifest = {
    schemaVersion: "1.0.0",
    generatedFrom: "src/preset/create-preset.ts",
    artboardCount: artboards.length,
    artboards
  }

  const html = buildStandaloneInlineHtmlDocument(artboards, tokenCount)

  const publicDir = path.resolve(rootDir, "public")
  mkdirSync(publicDir, { recursive: true })

  const htmlPath = path.resolve(publicDir, "paper-design-system.html")
  const artboardsJsonPath = path.resolve(publicDir, "paper-artboards.json")

  writeFileSync(htmlPath, html, "utf8")
  writeFileSync(artboardsJsonPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8")

  console.log(
    `Exported ${manifest.artboardCount} inline-styled Paper artboards -> public/paper-artboards.json (${readFileSync(artboardsJsonPath).length}B), public/paper-design-system.html (${html.length}B)`
  )

  return { html, manifest }
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ""
if (import.meta.url === invokedPath) {
  await exportPaperDesignSystem()
}
