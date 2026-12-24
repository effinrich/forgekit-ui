import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync
} from "node:fs"
import os from "node:os"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"
import type { PaperArtboardsManifest, PaperTokenManifest } from "../../src/shared/paper/types.ts"
import { parseAdoptArgs, runAdopt } from "./cli.ts"
import { buildFigmaDeliverableFiles, type FigmaVariablesPayload } from "./figma-deliverable.ts"
import { packageBrandedKit } from "./packager.ts"
import { buildPaperDeliverableFiles } from "./paper-deliverable.ts"
import { extractBrandFromRepo } from "./repo-extractor.ts"
import { AdoptResultSchema, type AdoptResult } from "./schema.ts"
import { buildThemeBuilderUrl } from "./serializers.ts"
import { createDeterministicZip, normalizeZipEntryPath, readZipEntries } from "./zip.ts"

const thisDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(thisDir, "../..")

function makeSampleAdoptResult(): AdoptResult {
  const tmpRepo = mkdtempSync(path.join(os.tmpdir(), "fk-phaseb-src-"))
  try {
    mkdirSync(path.join(tmpRepo, "src"), { recursive: true })
    writeFileSync(
      path.join(tmpRepo, "src/theme.css"),
      `:root {
  --bg-canvas: #0B1120;
  --surface-panel: #131C31;
  --fg-strong: #F8FAFC;
  --fg-default: #E2E8F0;
  --fg-muted: #94A3B8;
  --border-default: #334155;
  --brand-primary: #EC4899;
  --radius-md: 8px;
}
[data-theme="light"] {
  --bg-canvas: #FFFDF7;
  --surface-panel: #FFFFFF;
  --fg-strong: #0F172A;
  --fg-default: #1E293B;
  --fg-muted: #475569;
  --border-default: #CBD5E1;
  --brand-primary: #BE185D;
}`
    )
    const extracted = extractBrandFromRepo(tmpRepo)
    return AdoptResultSchema.parse({
      brandSpec: extracted.brandSpec,
      inventory: extracted.inventory,
      contrastAudit: extracted.contrastAudit,
      themeBuilderUrl: buildThemeBuilderUrl(extracted.brandSpec, "@acme/ui")
    })
  } finally {
    rmSync(tmpRepo, { recursive: true, force: true })
  }
}

describe("adopt/zip (deterministic PKZIP + path safety)", () => {
  it("produces byte-identical ZIP buffers across repeated runs and round-trips entries", () => {
    const entries = [
      { path: "kit/b.txt", content: "hello beta" },
      { path: "kit/a.txt", content: "hello alpha" }
    ]
    const zip1 = createDeterministicZip(entries)
    const zip2 = createDeterministicZip([...entries].reverse())
    assert.equal(Buffer.compare(zip1, zip2), 0)

    const extracted = readZipEntries(zip1)
    assert.deepEqual(Array.from(extracted.keys()), ["kit/a.txt", "kit/b.txt"])
    assert.equal(extracted.get("kit/a.txt")?.toString("utf8"), "hello alpha")
    assert.equal(extracted.get("kit/b.txt")?.toString("utf8"), "hello beta")
  })

  it("rejects path traversal and null bytes in ZIP entry paths", () => {
    assert.throws(() => normalizeZipEntryPath("../escape.txt"))
    assert.throws(() => normalizeZipEntryPath("a/../../b.txt"))
    assert.throws(() => normalizeZipEntryPath("bad\0path.txt"))
  })
})

describe("adopt/figma-deliverable", () => {
  it("emits W3C DTCG JSON, Figma Variables RGBA collections, Code Connect stubs, and drift config", () => {
    const sample = makeSampleAdoptResult()
    const files = buildFigmaDeliverableFiles(sample.brandSpec, "@acme/ui")

    assert.ok(files.has("design/figma/tokens.dtcg.json"))
    assert.ok(files.has("design/figma/figma-variables.json"))
    assert.ok(files.has("design/figma/figma.config.json"))
    assert.ok(files.has("design/figma/figma-drift.config.json"))
    assert.ok(files.has("design/figma/code-connect/button.figma.tsx"))

    const variables = JSON.parse(
      files.get("design/figma/figma-variables.json") ?? "{}"
    ) as FigmaVariablesPayload
    assert.equal(variables.collections.length, 3)
    const colorCol = variables.collections[0]
    assert.deepEqual(colorCol.modes, ["Dark", "Light"])
    const accentVar = colorCol.variables.find((v) => v.name === "accent/default")
    assert.ok(accentVar)
    const darkAccent = accentVar.valuesByMode.Dark as { r: number; g: number; b: number; a: number }
    assert.ok(darkAccent.r > 0.8 && darkAccent.a === 1)

    const buttonConnect = files.get("design/figma/code-connect/button.figma.tsx") ?? ""
    assert.ok(buttonConnect.includes('from "@acme/ui"'))
  })
})

describe("adopt/paper-deliverable (branded Paper tokens + Chromium artboards)", () => {
  it("renders branded Paper artboards and token manifest in customer colors", async () => {
    const sample = makeSampleAdoptResult()
    const files = await buildPaperDeliverableFiles(sample.brandSpec, "@acme/ui", {
      renderArtboards: true,
      pkgRoot: repoRoot
    })

    assert.ok(files.has("design/paper/paper-tokens.json"))
    assert.ok(files.has("design/paper/paper-artboards.json"))
    assert.ok(files.has("design/paper/paper-design-system.html"))
    assert.ok(files.has("design/paper/paper-sync-manifest.json"))

    const tokenManifest = JSON.parse(
      files.get("design/paper/paper-tokens.json") ?? "{}"
    ) as PaperTokenManifest
    assert.equal(tokenManifest.preset, "@acme/ui")
    const canvasToken = tokenManifest.paperCategories.colors.semantic.find(
      (entry) => entry.name === "bg.canvas"
    )
    assert.equal(canvasToken?.obsidian, "#0B1120")
    assert.equal(canvasToken?.light, "#FFFDF7")

    const artboards = JSON.parse(
      files.get("design/paper/paper-artboards.json") ?? "{}"
    ) as PaperArtboardsManifest
    assert.ok(artboards.artboardCount >= 14, `Expected >= 14 artboards, got ${artboards.artboardCount}`)
    assert.ok(artboards.artboards.every((a) => a.mcpArtboardName.startsWith("@acme/ui / ")))

    const standaloneHtml = files.get("design/paper/paper-design-system.html") ?? ""
    assert.ok(standaloneHtml.includes("#0B1120"))
    assert.ok(standaloneHtml.includes("#FFFDF7"))
    assert.ok(standaloneHtml.includes("layer-name="))
  })
})

describe("adopt/packager (ZIP determinism, framework layouts, and E2E zero-defect build)", () => {
  it("packages a deterministic ZIP with Figma + Paper tokens and supports nx/turbo/next/repo layouts", async () => {
    const sample = makeSampleAdoptResult()
    const tmpOut = mkdtempSync(path.join(os.tmpdir(), "fk-phaseb-zip-"))
    try {
      const zipPathA = path.join(tmpOut, "a.zip")
      const zipPathB = path.join(tmpOut, "b.zip")

      const resA = await packageBrandedKit(sample, {
        outDir: zipPathA,
        packageName: "@acme/ui",
        format: "zip",
        framework: "nx",
        designTargets: ["figma", "paper"],
        renderPaperArtboards: false,
        pkgRoot: repoRoot
      })
      const resB = await packageBrandedKit(sample, {
        outDir: zipPathB,
        packageName: "@acme/ui",
        format: "zip",
        framework: "nx",
        designTargets: ["figma", "paper"],
        renderPaperArtboards: false,
        pkgRoot: repoRoot
      })

      assert.equal(resA.fileCount, resB.fileCount)
      assert.ok(resA.fileCount > 210)
      const bufA = readFileSync(zipPathA)
      const bufB = readFileSync(zipPathB)
      assert.equal(Buffer.compare(bufA, bufB), 0)

      const entries = readZipEntries(bufA)
      assert.ok(entries.has("acme-ui-forgekit-ui/package.json"))
      assert.ok(entries.has("acme-ui-forgekit-ui/project.json"))
      assert.ok(entries.has("acme-ui-forgekit-ui/src/brand/brand.preset.ts"))
      assert.ok(entries.has("acme-ui-forgekit-ui/src/styles/brand-tokens.css"))
      assert.ok(entries.has("acme-ui-forgekit-ui/design/figma/figma-variables.json"))
      assert.ok(entries.has("acme-ui-forgekit-ui/design/paper/paper-tokens.json"))

      const pkg = JSON.parse(
        entries.get("acme-ui-forgekit-ui/package.json")?.toString("utf8") ?? "{}"
      ) as { exports: Record<string, string> }
      assert.deepEqual(Object.keys(pkg.exports), [".", "./blocks", "./styles.css"])

      // Verify repo format + next framework extras
      const repoOut = path.join(tmpOut, "next-repo")
      await packageBrandedKit(sample, {
        outDir: repoOut,
        packageName: "@acme/ui",
        format: "repo",
        framework: "next",
        designTargets: [],
        pkgRoot: repoRoot
      })
      assert.ok(existsSync(path.join(repoOut, "postcss.config.mjs")))
      assert.ok(existsSync(path.join(repoOut, ".gitignore")))
      assert.ok(existsSync(path.join(repoOut, ".github/workflows/ci.yml")))
    } finally {
      rmSync(tmpOut, { recursive: true, force: true })
    }
  })

  it("unpacked branded ZIP builds against packed forgekit-ui tarball and consuming apps emit real ForgeKit + brand CSS", async () => {
    const tmpRoot = mkdtempSync(path.join(os.tmpdir(), "fk-phaseb-e2e-"))
    const srcRepo = path.join(tmpRoot, "source-app")
    const tarDir = path.join(tmpRoot, "tarballs")
    const zipPath = path.join(tmpRoot, "acme-ui.zip")
    const outKit = path.join(tmpRoot, "branded-kit")
    const consumerApp = path.join(tmpRoot, "consumer-app")
    try {
      mkdirSync(path.join(srcRepo, "src"), { recursive: true })
      mkdirSync(tarDir, { recursive: true })
      writeFileSync(
        path.join(srcRepo, "src/app.css"),
        `:root {
  --bg-canvas: #0B1120;
  --surface-panel: #131C31;
  --fg-strong: #F8FAFC;
  --fg-default: #E2E8F0;
  --border-default: #334155;
  --brand-primary: #EC4899;
}
[data-theme="light"] {
  --bg-canvas: #FFFDF7;
  --surface-panel: #FFFFFF;
  --fg-strong: #0F172A;
  --fg-default: #1E293B;
  --border-default: #CBD5E1;
  --brand-primary: #BE185D;
}`
      )

      // 1. Pack forgekit-ui into a real npm tarball (validating published files/exports/dist-lib)
      execFileSync("npm", ["pack", "--pack-destination", tarDir], {
        cwd: repoRoot,
        stdio: "pipe"
      })
      const coreTgz = readdirSync(tarDir).find(
        (file) => file.startsWith("forgekit-ui-") && file.endsWith(".tgz")
      )
      assert.ok(coreTgz, "Expected packed forgekit-ui tarball from npm pack")

      // 2. Run forgekit-ui adopt to emit a deterministic branded kit ZIP
      const parsedArgs = parseAdoptArgs([
        "--repo",
        srcRepo,
        "--out",
        zipPath,
        "--pkg",
        "@acme/ui",
        "--format",
        "zip",
        "--framework",
        "vite",
        "--design",
        "figma"
      ])
      const { packaged } = await runAdopt(parsedArgs)
      assert.ok(packaged)
      assert.ok(existsSync(zipPath), "Expected branded kit ZIP on disk")

      // 3. Unpack the generated ZIP into outKit (stripping top-level archive folder)
      const zipEntries = readZipEntries(readFileSync(zipPath))
      for (const [entryPath, contentBuf] of zipEntries) {
        const slashIdx = entryPath.indexOf("/")
        const relPath = slashIdx >= 0 ? entryPath.slice(slashIdx + 1) : entryPath
        const dest = path.join(outKit, relPath)
        mkdirSync(path.dirname(dest), { recursive: true })
        writeFileSync(dest, contentBuf)
      }

      // 4. Populate outKit/node_modules with shared deps + extracted packed forgekit-ui tarball
      const kitNodeModules = path.join(outKit, "node_modules")
      const unpackedForgekit = path.join(kitNodeModules, "forgekit-ui")
      mkdirSync(unpackedForgekit, { recursive: true })
      execFileSync(
        "tar",
        ["-xzf", path.join(tarDir, coreTgz), "-C", unpackedForgekit, "--strip-components=1"],
        { stdio: "pipe" }
      )

      const repoNodeModules = path.join(repoRoot, "node_modules")
      for (const dep of [
        "@ark-ui",
        "@pandacss",
        "@storybook",
        "@types",
        "@vitejs",
        "lucide-react",
        "oxlint",
        "react",
        "react-dom",
        "storybook",
        "typescript",
        "vite",
        ".bin"
      ]) {
        const srcDep = path.join(repoNodeModules, dep)
        const dstDep = path.join(kitNodeModules, dep)
        if (existsSync(srcDep) && !existsSync(dstDep)) {
          symlinkSync(srcDep, dstDep, "dir")
        }
      }

      const pandaBin = path.join(repoNodeModules, ".bin/panda")
      const tscBin = path.join(repoNodeModules, ".bin/tsc")
      const oxlintBin = path.join(repoNodeModules, ".bin/oxlint")
      const viteBin = path.join(repoNodeModules, ".bin/vite")

      // 5. Verify branded kit codegen, cssgen, lint, and typecheck
      execFileSync(pandaBin, ["codegen"], { cwd: outKit, stdio: "pipe" })
      execFileSync(
        pandaBin,
        ["cssgen", "-c", "panda.storybook.config.ts", "--outfile", "src/styles/panda.css"],
        { cwd: outKit, stdio: "pipe" }
      )

      const generatedCss = readFileSync(path.join(outKit, "src/styles/panda.css"), "utf8")
      assert.ok(
        generatedCss.toLowerCase().includes("#0b1120"),
        "Extracted Panda CSS must include adopted dark canvas token"
      )
      assert.ok(
        generatedCss.toLowerCase().includes("#ec4899"),
        "Extracted Panda CSS must include adopted brand accent token"
      )

      execFileSync(oxlintBin, ["--deny-warnings", "src", ".storybook"], {
        cwd: outKit,
        stdio: "pipe"
      })
      execFileSync(tscBin, ["--noEmit"], { cwd: outKit, stdio: "pipe" })

      // 6. Build a real consuming Vite React app and verify emitted production CSS
      mkdirSync(path.join(consumerApp, "src"), { recursive: true })
      mkdirSync(path.join(consumerApp, "node_modules/@acme"), { recursive: true })
      symlinkSync(outKit, path.join(consumerApp, "node_modules/@acme/ui"), "dir")
      for (const dep of ["@ark-ui", "@pandacss", "@vitejs", "lucide-react", "react", "react-dom", "vite"]) {
        const srcDep = path.join(repoNodeModules, dep)
        const dstDep = path.join(consumerApp, "node_modules", dep)
        if (existsSync(srcDep) && !existsSync(dstDep)) {
          symlinkSync(srcDep, dstDep, "dir")
        }
      }
      symlinkSync(unpackedForgekit, path.join(consumerApp, "node_modules/forgekit-ui"), "dir")

      writeFileSync(
        path.join(consumerApp, "package.json"),
        JSON.stringify({ name: "acme-consumer-web", private: true, type: "module" }, null, 2)
      )
      writeFileSync(
        path.join(consumerApp, "index.html"),
        `<!doctype html><html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n`
      )
      writeFileSync(
        path.join(consumerApp, "vite.config.ts"),
        `import react from "@vitejs/plugin-react"\nimport { defineConfig } from "vite"\nexport default defineConfig({ plugins: [react()] })\n`
      )
      writeFileSync(
        path.join(consumerApp, "src/main.tsx"),
        `import "@acme/ui/styles.css"
import { Button, Card } from "@acme/ui"
import { createRoot } from "react-dom/client"

function App() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>Acme Portal</Card.Title>
      </Card.Header>
      <Card.Body>
        <Button variant="solid" size="md">
          Continue
        </Button>
      </Card.Body>
    </Card.Root>
  )
}

const el = document.getElementById("root")
if (el) createRoot(el).render(<App />)
`
      )

      execFileSync(viteBin, ["build"], { cwd: consumerApp, stdio: "pipe" })

      const assetsDir = path.join(consumerApp, "dist/assets")
      assert.ok(existsSync(assetsDir), "Expected consuming Vite app to emit dist/assets")
      const assetFiles = readdirSync(assetsDir)
      const cssFiles = assetFiles.filter((file) => file.endsWith(".css"))
      const jsFiles = assetFiles.filter((file) => file.endsWith(".js"))
      assert.ok(cssFiles.length > 0, "Consuming app build must emit at least one CSS bundle")
      assert.ok(jsFiles.length > 0, "Consuming app build must emit at least one JS bundle")

      const builtCss = cssFiles
        .map((file) => readFileSync(path.join(assetsDir, file), "utf8"))
        .join("\n")
      const builtCssLower = builtCss.toLowerCase()

      assert.ok(
        builtCss.length > 10_000,
        `Consuming app CSS bundle is suspiciously small (${builtCss.length} bytes)`
      )
      assert.ok(builtCssLower.includes("@layer"), "Consuming app CSS must preserve Panda cascade layers")
      assert.ok(
        builtCssLower.includes("--colors-accent-default") && builtCssLower.includes("inline-flex"),
        "Consuming app CSS must emit real ForgeKit component utility rules"
      )
      assert.ok(
        builtCssLower.includes("#0b1120") && builtCssLower.includes("#ec4899"),
        "Consuming app CSS must emit adopted dark brand tokens (#0B1120, #EC4899)"
      )
      assert.ok(
        builtCssLower.includes("#fffdf7") && builtCssLower.includes("#be185d"),
        "Consuming app CSS must emit adopted light brand tokens (#FFFDF7, #BE185D)"
      )

      // 7. Also verify a consuming app running its own Panda CSS extraction against the branded preset + kit src/
      writeFileSync(
        path.join(consumerApp, "panda.config.ts"),
        `import { defineConfig } from "@pandacss/dev"
import presetBase from "@pandacss/preset-base"
import { forgekitPresets } from "../branded-kit/src/brand/brand.preset"

export default defineConfig({
  presets: [presetBase, ...forgekitPresets],
  preflight: true,
  jsxFramework: "react",
  include: ["src/**/*.{ts,tsx}", "../branded-kit/src/**/*.{ts,tsx}"],
  exclude: ["../branded-kit/src/**/*.stories.{ts,tsx}"],
  outdir: "styled-system",
})
`
      )
      execFileSync(pandaBin, ["cssgen", "--outfile", "dist/consumer-panda.css"], {
        cwd: consumerApp,
        stdio: "pipe"
      })
      const consumerPandaCss = readFileSync(
        path.join(consumerApp, "dist/consumer-panda.css"),
        "utf8"
      ).toLowerCase()
      assert.ok(
        consumerPandaCss.length > 10_000 &&
          consumerPandaCss.includes("#0b1120") &&
          consumerPandaCss.includes("#ec4899") &&
          consumerPandaCss.includes("var(--colors-accent-default)"),
        "Consuming Panda CSS extraction must emit both ForgeKit utilities and adopted brand tokens"
      )
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true })
    }
  })
})
