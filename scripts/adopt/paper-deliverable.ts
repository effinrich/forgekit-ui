import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import type { BrowserType } from "playwright"
import {
  type SerializePaperElementOptions,
  getPaperArtboardLabel
} from "../../src/shared/paper/serialize-paper-html.ts"
import type {
  PaperArtboardExportItem,
  PaperArtboardsManifest,
  PaperTokenEntry,
  PaperTokenManifest
} from "../../src/shared/paper/types.ts"
import type { ThemeMode } from "../../src/shared/types/design-system.ts"
import { SEMANTIC_SLOTS, type BrandSpec, type SemanticSlot } from "./schema.ts"

declare global {
  interface Window {
    __serializeElementForPaper?: (
      root: Element,
      options?: SerializePaperElementOptions
    ) => string
  }
}

export interface PaperDeliverableOptions {
  renderArtboards?: boolean
  pkgRoot?: string
}

const STAGE_MEASUREMENT_CSS = `
html, body {
  margin: 0;
  padding: 0;
  background-color: var(--colors-bg-canvas);
  color: var(--colors-fg-default);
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

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function resolveForgekitRoot(override?: string): string {
  if (override) return path.resolve(override)
  const fromModule = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
  if (existsSync(path.join(fromModule, "public/kit-sources.json"))) {
    return fromModule
  }
  const fromCwd = process.cwd()
  if (existsSync(path.join(fromCwd, "public/kit-sources.json"))) {
    return fromCwd
  }
  return fromModule
}

function resolveChromiumExecutablePath(chromium: BrowserType): string | undefined {
  const fromEnv = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  if (fromEnv && existsSync(fromEnv)) return fromEnv

  try {
    const defaultPath = chromium.executablePath()
    if (defaultPath && existsSync(defaultPath)) return undefined
  } catch {
    // Fall through to preinstalled system paths
  }

  const symlinkPath = "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell"
  if (existsSync(symlinkPath)) return symlinkPath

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
        if (existsSync(candidate)) return candidate
      }
      if (entry.startsWith("chromium-")) {
        const candidate = path.join(browsersDir, entry, "chrome-linux", "chrome")
        if (existsSync(candidate)) return candidate
      }
    }
  }
  return undefined
}

function buildBrandScopeOverrideCss(brandSpec: BrandSpec): string {
  const darkDecls: string[] = []
  const lightDecls: string[] = []

  for (const slot of SEMANTIC_SLOTS) {
    const cssVar = `--colors-${slot.replace(".", "-")}`
    const d = brandSpec.modes.dark[slot]
    const l = brandSpec.modes.light[slot]
    darkDecls.push(`  ${cssVar}: ${d.cssValue ?? d.resolvedHex};`)
    lightDecls.push(`  ${cssVar}: ${l.cssValue ?? l.resolvedHex};`)
  }

  const sharedDecls = [
    `  --radii-xs: ${brandSpec.radii.xs};`,
    `  --radii-sm: ${brandSpec.radii.sm};`,
    `  --radii-md: ${brandSpec.radii.md};`,
    `  --radii-lg: ${brandSpec.radii.lg};`,
    `  --fonts-display: ${brandSpec.typography.display};`,
    `  --fonts-heading: ${brandSpec.typography.heading};`,
    `  --fonts-sans: ${brandSpec.typography.sans};`,
    `  --fonts-mono: ${brandSpec.typography.mono};`
  ]

  return [
    ':root, [data-paper-canvas-theme="obsidian"] {',
    ...darkDecls,
    ...sharedDecls,
    "}",
    "",
    '[data-paper-canvas-theme="light"] {',
    ...lightDecls,
    ...sharedDecls,
    "}"
  ].join("\n")
}

function loadBasePaperTokenManifest(pkgRoot?: string): PaperTokenManifest {
  const root = resolveForgekitRoot(pkgRoot)
  const manifestPath = path.join(root, "public/paper-tokens.json")
  if (!existsSync(manifestPath)) {
    throw new Error(`ForgeKit paper-tokens.json not found at ${manifestPath}`)
  }
  return JSON.parse(readFileSync(manifestPath, "utf8")) as PaperTokenManifest
}

export function buildBrandedPaperTokenManifest(
  brandSpec: BrandSpec,
  packageName: string,
  pkgRoot?: string
): PaperTokenManifest {
  const base = loadBasePaperTokenManifest(pkgRoot)

  const slotSet = new Set<string>(SEMANTIC_SLOTS)
  const applyBrandOverrides = (entry: PaperTokenEntry): PaperTokenEntry => {
    if (entry.category === "colors" && entry.kind === "semantic" && slotSet.has(entry.name)) {
      const slot = entry.name as SemanticSlot
      const d = brandSpec.modes.dark[slot]
      const l = brandSpec.modes.light[slot]
      return {
        ...entry,
        obsidian: d.cssValue ?? d.resolvedHex,
        light: l.cssValue ?? l.resolvedHex
      }
    }
    if (entry.category === "fonts") {
      if (entry.name === "display") {
        return { ...entry, obsidian: brandSpec.typography.display, light: brandSpec.typography.display }
      }
      if (entry.name === "heading") {
        return { ...entry, obsidian: brandSpec.typography.heading, light: brandSpec.typography.heading }
      }
      if (entry.name === "sans") {
        return { ...entry, obsidian: brandSpec.typography.sans, light: brandSpec.typography.sans }
      }
      if (entry.name === "mono") {
        return { ...entry, obsidian: brandSpec.typography.mono, light: brandSpec.typography.mono }
      }
    }
    if (entry.category === "radii") {
      if (entry.name === "xs" || entry.name === "sm" || entry.name === "md" || entry.name === "lg") {
        const val = brandSpec.radii[entry.name]
        return { ...entry, obsidian: val, light: val }
      }
    }
    return entry
  }

  return {
    ...base,
    preset: packageName,
    paperCategories: {
      ...base.paperCategories,
      colors: {
        semantic: base.paperCategories.colors.semantic.map(applyBrandOverrides),
        primitive: base.paperCategories.colors.primitive
      },
      typography: {
        fontFamilies: base.paperCategories.typography.fontFamilies.map(applyBrandOverrides),
        fontSizes: base.paperCategories.typography.fontSizes
      },
      radii: base.paperCategories.radii.map(applyBrandOverrides)
    }
  }
}

function buildBrandedStandaloneHtml(
  artboards: readonly PaperArtboardExportItem[],
  brandSpec: BrandSpec,
  packageName: string,
  tokenCount: number
): string {
  const obsidianArtboards = artboards.filter((item) => item.theme === "obsidian")
  const lightArtboards = artboards.filter((item) => item.theme === "light")
  const darkCanvas = brandSpec.modes.dark["bg.canvas"].resolvedHex
  const darkBorder = brandSpec.modes.dark["border.default"].resolvedHex
  const darkFgStrong = brandSpec.modes.dark["fg.strong"].resolvedHex
  const darkFgDefault = brandSpec.modes.dark["fg.default"].resolvedHex
  const darkFgMuted = brandSpec.modes.dark["fg.muted"].resolvedHex
  const lightCanvas = brandSpec.modes.light["bg.canvas"].resolvedHex
  const lightBorder = brandSpec.modes.light["border.default"].resolvedHex
  const safePkg = escapeHtml(packageName)

  return [
    "<!doctype html>",
    '<html lang="en">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=1480, initial-scale=1.0" />',
    `    <title>${safePkg} — Paper Design System Artboards (Inline CSS)</title>`,
    "  </head>",
    `  <body style="margin: 0px; padding: 0px; background-color: ${darkCanvas}; color: ${darkFgDefault}; font-family: ${escapeHtml(brandSpec.typography.sans)};">`,
    `    <main layer-name="${safePkg} Design System" style="display: flex; flex-direction: column; gap: 48px; width: 1440px; margin: 0px auto; padding: 40px 20px 64px;">`,
    `      <header layer-name="Design System Header" style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid ${darkBorder};">`,
    '        <div style="display: flex; flex-direction: column; gap: 6px;">',
    `          <h1 style="margin: 0px; font-family: ${escapeHtml(brandSpec.typography.display)}; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; color: ${darkFgStrong};">${safePkg} — Paper Design System</h1>`,
    `          <p style="margin: 0px; font-size: 14px; color: ${darkFgMuted};">Branded inline-styled HTML &amp; CSS artboards with layer-name labels for Paper paste and Paper MCP write_html sync.</p>`,
    "        </div>",
    `        <div style="font-family: ${escapeHtml(brandSpec.typography.mono)}; font-size: 12px; color: ${darkFgMuted}; font-variant-numeric: tabular-nums;">${tokenCount} tokens · 85 components · 10 page blocks · Brand Dark &amp; Light</div>`,
    "      </header>",
    `      <section layer-name="Suite / Brand Dark" data-paper-root-artboard="obsidian" style="display: flex; flex-direction: column; gap: 32px; width: 1440px; padding: 24px; border-radius: 12px; border: 1px solid ${darkBorder}; background-color: ${darkCanvas};">`,
    ...obsidianArtboards.map((item) => `        ${item.html}`),
    "      </section>",
    `      <section layer-name="Suite / Brand Light" data-paper-root-artboard="light" style="display: flex; flex-direction: column; gap: 32px; width: 1440px; padding: 24px; border-radius: 12px; border: 1px solid ${lightBorder}; background-color: ${lightCanvas};">`,
    ...lightArtboards.map((item) => `        ${item.html}`),
    "      </section>",
    "    </main>",
    "  </body>",
    "</html>",
    ""
  ].join("\n")
}

async function renderBrandedPaperArtboards(
  brandSpec: BrandSpec,
  packageName: string,
  pkgRoot: string
): Promise<{ html: string; manifest: PaperArtboardsManifest }> {
  const tokensCssPath = path.resolve(pkgRoot, "public/tokens.css")
  const pandaCssPath = path.resolve(pkgRoot, "src/styles/panda.css")
  const serializerPath = path.resolve(pkgRoot, "src/shared/paper/serialize-paper-html.ts")

  const playwrightSpec = "playwright"
  const reactSpec = "react"
  const reactDomServerSpec = "react-dom/server"
  const viteSpec = "vite"
  const canvasSpec = "../../src/shared/paper/paper-design-canvas.tsx"

  const [pwMod, reactMod, reactDomServerMod, viteMod, canvasMod] = (await Promise.all([
    import(playwrightSpec),
    import(reactSpec),
    import(reactDomServerSpec),
    import(viteSpec),
    import(canvasSpec)
  ])) as [
    typeof import("playwright"),
    typeof import("react"),
    typeof import("react-dom/server"),
    typeof import("vite"),
    typeof import("../../src/shared/paper/paper-design-canvas.tsx")
  ]

  const { chromium } = pwMod
  const { createElement } = reactMod
  const { renderToStaticMarkup } = reactDomServerMod
  const { transformWithOxc } = viteMod
  const { PaperDesignCanvas } = canvasMod

  const baseTokensCss = existsSync(tokensCssPath) ? readFileSync(tokensCssPath, "utf8") : ""
  const pandaCss = readFileSync(pandaCssPath, "utf8")
  const serializerTs = readFileSync(serializerPath, "utf8")
  const transformedSerializer = await transformWithOxc(serializerTs, "serialize-paper-html.ts")
  const brandOverrideCss = buildBrandScopeOverrideCss(brandSpec)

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
    baseTokensCss,
    pandaCss,
    brandOverrideCss,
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

  const executablePath = resolveChromiumExecutablePath(chromium)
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
    await page.waitForFunction('typeof window.__serializeElementForPaper === "function"')

    const themes: readonly ThemeMode[] = ["obsidian", "light"]
    for (const theme of themes) {
      const themeLabel = theme === "light" ? "Brand Light" : "Brand Dark"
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
        const mcpArtboardName = `${packageName} / ${themeLabel} / ${name}`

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
          if (shouldIgnore) continue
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

  const tokenCount = buildBrandedPaperTokenManifest(brandSpec, packageName).tokenCount
  const manifest: PaperArtboardsManifest = {
    schemaVersion: "1.0.0",
    generatedFrom: `brand-spec:${brandSpec.source.kind}:${brandSpec.source.value}`,
    artboardCount: artboards.length,
    artboards
  }

  const html = buildBrandedStandaloneHtml(artboards, brandSpec, packageName, tokenCount)
  return { html, manifest }
}

export async function buildPaperDeliverableFiles(
  brandSpec: BrandSpec,
  packageName: string,
  options: PaperDeliverableOptions = {}
): Promise<Map<string, string>> {
  const files = new Map<string, string>()
  const pkgRoot = resolveForgekitRoot(options.pkgRoot)
  const renderArtboards = options.renderArtboards ?? true

  const tokenManifest = buildBrandedPaperTokenManifest(brandSpec, packageName, pkgRoot)
  files.set("design/paper/paper-tokens.json", `${JSON.stringify(tokenManifest, null, 2)}\n`)

  let artboardSummary: Array<{ id: string; mcpArtboardName: string; width: number; height: number }> = []

  if (renderArtboards) {
    const rendered = await renderBrandedPaperArtboards(brandSpec, packageName, pkgRoot)
    files.set("design/paper/paper-design-system.html", rendered.html)
    files.set(
      "design/paper/paper-artboards.json",
      `${JSON.stringify(rendered.manifest, null, 2)}\n`
    )
    artboardSummary = rendered.manifest.artboards.map((a) => ({
      id: a.id,
      mcpArtboardName: a.mcpArtboardName,
      width: a.width,
      height: a.height
    }))
  }

  const mcpSyncManifest = {
    schemaVersion: "1.0.0",
    packageName,
    tokenCount: tokenManifest.tokenCount,
    artboardsRendered: renderArtboards,
    artboardCount: artboardSummary.length,
    tokensFile: "./paper-tokens.json",
    ...(renderArtboards
      ? {
          artboardsFile: "./paper-artboards.json",
          standaloneHtmlFile: "./paper-design-system.html"
        }
      : {}),
    artboards: artboardSummary
  }

  files.set(
    "design/paper/paper-sync-manifest.json",
    `${JSON.stringify(mcpSyncManifest, null, 2)}\n`
  )

  files.set(
    "design/paper/README.md",
    `# Paper (\`paper.design\`) Design System Deliverable (${packageName})

This bundle contains your brand's Paper design-system assets generated directly from your extracted \`BrandSpec\`:

- \`paper-tokens.json\` — Complete semantic + primitive token manifest (${tokenManifest.tokenCount} tokens across Brand Dark and Brand Light).
- \`paper-sync-manifest.json\` — Ready-to-run Paper MCP sync manifest (${artboardSummary.length} branded artboards).
${renderArtboards ? "- `paper-design-system.html` — Standalone inline-styled HTML artboards ready to open in a browser or paste directly into Paper.\n- `paper-artboards.json` — Structured artboard manifest (`html` + `childrenHtml`) ready for Paper MCP `write_html` sync.\n" : ""}
`
  )

  return files
}
