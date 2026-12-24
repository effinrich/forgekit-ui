import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { getPresetSlug } from "../../src/shared/theme/theme-presets.ts"
import { buildFigmaDeliverableFiles } from "./figma-deliverable.ts"
import { buildPaperDeliverableFiles } from "./paper-deliverable.ts"
import type { AdoptResult } from "./schema.ts"
import {
  serializeDtcgJson,
  serializeMarkdownReport,
  serializePandaPresetTs,
  serializeTokensCss
} from "./serializers.ts"
import { createDeterministicZip, normalizeZipEntryPath } from "./zip.ts"

import type { SynthesisBundle } from "./synthesizer.ts"

export type DeliverableFormat = "dir" | "zip" | "repo"
export type TargetFramework = "react" | "vite" | "next" | "nx" | "turbo"
export type DesignDeliverableTarget = "paper" | "figma"

export interface PackageBrandedKitOptions {
  outDir: string
  packageName: string
  format: DeliverableFormat
  framework: TargetFramework
  designTargets: DesignDeliverableTarget[]
  renderPaperArtboards?: boolean
  pkgRoot?: string
  synthesisBundle?: SynthesisBundle
  upstreamPrFiles?: Map<string, string>
}

export interface PackagedDeliverableResult {
  format: DeliverableFormat
  framework: TargetFramework
  designTargets: DesignDeliverableTarget[]
  fileCount: number
  outputPath: string
  zipByteLength?: number
  files: string[]
}

interface KitSourcesManifest {
  version: string
  files: Record<string, string>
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

function loadKitSources(pkgRoot: string): KitSourcesManifest {
  const manifestPath = path.join(pkgRoot, "public/kit-sources.json")
  if (!existsSync(manifestPath)) {
    throw new Error(`ForgeKit kit-sources.json not found at ${manifestPath}`)
  }
  return JSON.parse(readFileSync(manifestPath, "utf8")) as KitSourcesManifest
}

function buildBrandedPandaConfig(staticRecipes: boolean): string {
  const staticBlock = staticRecipes
    ? `  staticCss: {\n    recipes: "*",\n  },\n`
    : ""
  return `import { defineConfig } from "@pandacss/dev"
import presetBase from "@pandacss/preset-base"
import { forgekitPresets } from "./src/brand/brand.preset"

export default defineConfig({
  presets: [presetBase, ...forgekitPresets],
  preflight: true,
  jsxFramework: "react",
  outExtension: "js",
  include: ["src/**/*.{ts,tsx}", ".storybook/**/*.{ts,tsx}"],
  exclude: [],
${staticBlock}  outdir: "styled-system",
})
`
}

function buildBrandedPackageJson(
  packageName: string,
  framework: TargetFramework,
  kitVersion: string
): string {
  const scripts: Record<string, string> = {
    codegen: "panda codegen",
    "panda:css": "panda cssgen -c panda.storybook.config.ts --outfile src/styles/panda.css",
    storybook: "storybook dev -p 6006",
    "build-storybook": "storybook build --stats-json",
    typecheck: "tsc --noEmit",
    lint: "oxlint --deny-warnings src .storybook",
    format: "oxfmt src .storybook",
    build: "npm run codegen && npm run panda:css && npm run typecheck"
  }

  const devDependencies: Record<string, string> = {
    "@pandacss/dev": "^2.7.0",
    "@pandacss/preset-base": "^2.7.0",
    "@storybook/addon-a11y": "^11.0.5",
    "@storybook/addon-docs": "^11.0.5",
    "@storybook/react-vite": "^11.0.5",
    "@types/react": "^19.2.0",
    "@types/react-dom": "^19.2.0",
    "@vitejs/plugin-react": "^6.3.1",
    oxfmt: "^0.82.0",
    oxlint: "^1.97.0",
    react: "^19.2.0",
    "react-dom": "^19.2.0",
    storybook: "^11.0.5",
    typescript: "^5.9.3",
    vite: "^8.4.2"
  }

  if (framework === "next") {
    devDependencies["@pandacss/postcss"] = "^2.7.0"
  }

  const pkg = {
    name: packageName,
    version: "0.1.0",
    private: true,
    type: "module",
    sideEffects: ["**/*.css"],
    exports: {
      ".": "./src/index.ts",
      "./blocks": "./src/blocks/index.ts",
      "./styles.css": "./src/styles/styles.css"
    },
    scripts,
    dependencies: {
      "@ark-ui/react": "^5.40.3",
      "forgekit-ui": `^${kitVersion}`,
      "lucide-react": "^0.546.0"
    },
    devDependencies,
    peerDependencies: {
      react: "^19.0.0",
      "react-dom": "^19.0.0"
    }
  }

  return `${JSON.stringify(pkg, null, 2)}\n`
}

function buildTsconfig(): string {
  const cfg = {
    include: [
      "src/**/*.ts",
      "src/**/*.tsx",
      ".storybook/**/*.ts",
      ".storybook/**/*.tsx",
      "styled-system/**/*.d.ts"
    ],
    exclude: ["styled-system/types", "dist", "storybook-static", "design", "node_modules"],
    compilerOptions: {
      target: "ES2022",
      jsx: "react-jsx",
      module: "ESNext",
      lib: ["ES2023", "DOM", "DOM.Iterable"],
      types: ["vite/client"],
      moduleResolution: "bundler",
      allowImportingTsExtensions: true,
      verbatimModuleSyntax: false,
      noEmit: true,
      skipLibCheck: true,
      strict: true
    }
  }
  return `${JSON.stringify(cfg, null, 2)}\n`
}

function buildOxlintConfig(): string {
  const cfg = {
    plugins: ["react", "typescript", "jsx-a11y"],
    rules: {
      "max-lines": "off",
      "max-lines-per-function": "off",
      "react/no-multi-comp": "off",
      "react/react-in-jsx-scope": "off",
      "react/forbid-dom-props": ["error", { forbid: ["style"] }],
      "react/forbid-component-props": ["error", { forbid: ["style"] }]
    },
    ignorePatterns: ["styled-system", "dist", "storybook-static", "design", "adopt", "node_modules"]
  }
  return `${JSON.stringify(cfg, null, 2)}\n`
}

function buildNxProjectJson(packageName: string): string {
  return `${JSON.stringify(
    {
      name: packageName,
      sourceRoot: "src",
      projectType: "library",
      tags: ["scope:shared", "type:ui"],
      targets: {
        codegen: {
          command: "panda codegen",
          cache: true,
          outputs: ["{projectRoot}/styled-system"]
        },
        "panda-css": {
          command: "panda cssgen -c panda.storybook.config.ts --outfile src/styles/panda.css",
          cache: true,
          outputs: ["{projectRoot}/src/styles/panda.css"]
        },
        storybook: {
          command: "storybook dev -p 6006",
          dependsOn: ["codegen", "panda-css"],
          cache: false
        },
        "build-storybook": {
          command: "storybook build --stats-json",
          dependsOn: ["codegen", "panda-css"],
          cache: true,
          outputs: ["{projectRoot}/storybook-static"]
        },
        typecheck: {
          command: "tsc --noEmit",
          dependsOn: ["codegen"],
          cache: true
        },
        lint: {
          command: "oxlint --deny-warnings src .storybook",
          dependsOn: ["codegen"],
          cache: true
        }
      }
    },
    null,
    2
  )}\n`
}

function buildTurboJson(): string {
  return `${JSON.stringify(
    {
      $schema: "https://turbo.build/schema.json",
      tasks: {
        codegen: {
          dependsOn: ["^codegen"],
          outputs: ["styled-system/**"]
        },
        "panda:css": {
          dependsOn: ["codegen"],
          outputs: ["src/styles/panda.css"]
        },
        storybook: {
          dependsOn: ["codegen", "panda:css"],
          cache: false,
          persistent: true
        },
        "build-storybook": {
          dependsOn: ["codegen", "panda:css"],
          outputs: ["storybook-static/**"]
        },
        typecheck: {
          dependsOn: ["codegen"]
        },
        lint: {
          dependsOn: ["codegen"]
        }
      }
    },
    null,
    2
  )}\n`
}

function buildNextPostcssConfig(): string {
  return `export default {
  plugins: {
    "@pandacss/dev/postcss": {},
  },
}
`
}

function buildRepoGitignore(): string {
  return `node_modules/
styled-system/
dist/
storybook-static/
.DS_Store
*.log
`
}

function buildRepoCiWorkflow(): string {
  return `name: Branded ForgeKit UI CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm install
      - run: npm run codegen
      - run: npm run panda:css
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build-storybook
`
}

function buildBrandedReadme(
  result: AdoptResult,
  packageName: string,
  framework: TargetFramework,
  designTargets: DesignDeliverableTarget[]
): string {
  const { brandSpec, inventory, themeBuilderUrl } = result
  const darkAccent = brandSpec.modes.dark["accent.default"].resolvedHex
  const lightAccent = brandSpec.modes.light["accent.default"].resolvedHex
  const frameworkNotes: Record<TargetFramework, string> = {
    react: "Standalone React + Vite open-code workspace package.",
    vite: "Vite-ready React open-code workspace package.",
    next: "Next.js-ready package with `@pandacss/dev/postcss` configured in `postcss.config.mjs`.",
    nx: "Nx-ready workspace library with `project.json` targets (`codegen`, `panda-css`, `storybook`, `typecheck`, `lint`).",
    turbo: "Turborepo-ready workspace package with `turbo.json` `^codegen` task pipeline."
  }

  const designLines: string[] = []
  if (designTargets.includes("paper")) {
    designLines.push(
      "- **Paper (`design/paper/`):** Branded `paper-tokens.json`, `paper-sync-manifest.json`, and inline-styled `paper-design-system.html` / `paper-artboards.json` ready for Paper paste or Paper MCP `write_html`."
    )
  }
  if (designTargets.includes("figma")) {
    designLines.push(
      "- **Figma (`design/figma/`):** Branded `figma-variables.json` (Dark/Light RGBA collections), W3C `tokens.dtcg.json`, Figma Code Connect stubs (`code-connect/*.figma.tsx`), and `figma-drift.config.json`."
    )
  }

  return `# ${packageName}

Branded open-code ForgeKit UI component kit (85 Ark UI v5 + Panda CSS v2 components, 10 Page Blocks, colocated Storybook, and WCAG 2.1 AA audited semantic tokens).

- **Source Adopted:** \`${brandSpec.source.kind}\` (${brandSpec.source.value})
- **Target Framework Layout:** \`${framework}\` — ${frameworkNotes[framework]}
- **Brand Accents:** Dark \`${darkAccent}\` · Light \`${lightAccent}\`
- **Live Theme Builder Preview:** ${themeBuilderUrl}
- **Migration Inventory:** ${inventory.matched.length} matched component(s), ${inventory.gaps.length} gap(s) (see \`adopt/report.md\`)

## Quick Start

\`\`\`bash
npm install
npm run codegen
npm run panda:css
npm run lint
npm run typecheck
npm run storybook
\`\`\`

## Importing Components

\`\`\`tsx
import "${packageName}/styles.css"
import { Button, Card, Dialog } from "${packageName}"
import { AiChatWorkspace } from "${packageName}/blocks"
\`\`\`

${designLines.length > 0 ? `## Included Design-System Deliverables\n\n${designLines.join("\n")}\n` : ""}
## Brand Adoption Artifacts (\`adopt/\`)

- \`adopt/brand-spec.json\` — Full Zod-validated \`BrandSpec\` with OKLCH values, WCAG audit status, and CSS variable provenance.
- \`adopt/inventory.json\` & \`adopt/report.md\` — Component migration mapping and missing-component gap report.
- \`src/brand/brand.preset.ts\` — Branded \`createForgekitPreset()\` + \`adoptedBrandPreset\` Panda CSS v2 config.
- \`src/styles/brand-tokens.css\` — Semantic CSS custom properties plus preserved customer CSS variable aliases.
`
}

export async function buildBrandedKitFileMap(
  result: AdoptResult,
  options: Omit<PackageBrandedKitOptions, "outDir">
): Promise<Map<string, string>> {
  const pkgRoot = resolveForgekitRoot(options.pkgRoot)
  const kit = loadKitSources(pkgRoot)
  const files = new Map<string, string>()

  // 1. Copy all 85 components, 10 blocks, colocated stories, and .storybook config
  for (const [relPath, content] of Object.entries(kit.files)) {
    files.set(normalizeZipEntryPath(relPath), content)
  }

  // 2. Write adopted brand preset + CSS tokens and wire styles.css to import brand-tokens.css
  const brandPresetTs = serializePandaPresetTs(result.brandSpec, options.packageName)
  const brandTokensCss = serializeTokensCss(result.brandSpec, options.packageName)
  const dtcgJson = serializeDtcgJson(result.brandSpec, options.packageName)
  const reportMd = serializeMarkdownReport(result, options.packageName)

  files.set("src/brand/brand.preset.ts", brandPresetTs)
  files.set("src/styles/brand-tokens.css", brandTokensCss)

  const baseStylesCss = files.get("src/styles/styles.css") ?? '@import "./panda.css";\n'
  const brandedStylesCss = baseStylesCss.includes("./brand-tokens.css")
    ? baseStylesCss
    : baseStylesCss.replace(
        '@import "./panda.css";',
        '@import "./panda.css";\n@import "./brand-tokens.css";'
      )
  files.set("src/styles/styles.css", brandedStylesCss)

  // 3. Write workspace configs (Panda v2, package.json, tsconfig, oxlint, README)
  files.set("panda.config.ts", buildBrandedPandaConfig(false))
  files.set("panda.storybook.config.ts", buildBrandedPandaConfig(true))
  files.set(
    "package.json",
    buildBrandedPackageJson(options.packageName, options.framework, kit.version)
  )
  files.set("tsconfig.json", buildTsconfig())
  files.set(".oxlintrc.json", buildOxlintConfig())
  files.set(
    "README.md",
    buildBrandedReadme(result, options.packageName, options.framework, options.designTargets)
  )

  // 4. Framework-specific files
  if (options.framework === "nx") {
    files.set("project.json", buildNxProjectJson(options.packageName))
  } else if (options.framework === "turbo") {
    files.set("turbo.json", buildTurboJson())
  } else if (options.framework === "next") {
    files.set("postcss.config.mjs", buildNextPostcssConfig())
  }

  // 5. Repo format extras (.gitignore, CI workflow)
  if (options.format === "repo") {
    files.set(".gitignore", buildRepoGitignore())
    files.set(".github/workflows/ci.yml", buildRepoCiWorkflow())
  }

  // 6. Adoption metadata & report artifacts
  files.set("adopt/brand-spec.json", `${JSON.stringify(result.brandSpec, null, 2)}\n`)
  files.set("adopt/inventory.json", `${JSON.stringify(result.inventory, null, 2)}\n`)
  files.set("adopt/tokens.dtcg.json", dtcgJson)
  files.set("adopt/tokens.css", brandTokensCss)
  files.set("adopt/report.md", reportMd)

  // 6b. Verified synthesized custom components (Phase C)
  if (result.synthesized && result.synthesized.length > 0) {
    files.set(
      "adopt/synthesized-report.json",
      `${JSON.stringify(result.synthesized, null, 2)}\n`
    )
  }

  if (options.synthesisBundle) {
    for (const [relPath, content] of options.synthesisBundle.verifiedFiles) {
      files.set(normalizeZipEntryPath(relPath), content)
    }

    if (options.synthesisBundle.verifiedComponentExports.length > 0) {
      const currentCompIndex = files.get("src/components/index.ts") ?? ""
      const extraLines = options.synthesisBundle.verifiedComponentExports
        .filter((exp) => !currentCompIndex.includes(`./${exp.kebabId}/${exp.kebabId}`))
        .map(
          (exp) =>
            `export { ${exp.componentName}, ${exp.recipeName}, type ${exp.componentName}Props, type ${exp.componentName}RootProps } from "./${exp.kebabId}/${exp.kebabId}"`
        )
      if (extraLines.length > 0) {
        files.set(
          "src/components/index.ts",
          `${currentCompIndex.trimEnd()}\n${extraLines.join("\n")}\n`
        )
      }
    }

    if (options.synthesisBundle.verifiedBlockExports.length > 0) {
      const currentBlockIndex = files.get("src/blocks/index.ts") ?? ""
      const extraLines = options.synthesisBundle.verifiedBlockExports
        .filter((exp) => !currentBlockIndex.includes(`./${exp.kebabId}/${exp.kebabId}`))
        .map((exp) => `export * from "./${exp.kebabId}/${exp.kebabId}"`)
      if (extraLines.length > 0) {
        files.set(
          "src/blocks/index.ts",
          `${currentBlockIndex.trimEnd()}\n${extraLines.join("\n")}\n`
        )
      }
    }
  }

  // Emit clean-room upstream PR drafts ONLY when privateOnly is not enabled
  if (!result.privateOnly && options.upstreamPrFiles && options.upstreamPrFiles.size > 0) {
    for (const [relPath, content] of options.upstreamPrFiles) {
      files.set(normalizeZipEntryPath(relPath), content)
    }
  }

  // 7. Design-system deliverables (Paper and/or Figma)
  if (options.designTargets.includes("figma")) {
    const figmaFiles = buildFigmaDeliverableFiles(result.brandSpec, options.packageName)
    for (const [relPath, content] of figmaFiles) {
      files.set(normalizeZipEntryPath(relPath), content)
    }
  }

  if (options.designTargets.includes("paper")) {
    const paperFiles = await buildPaperDeliverableFiles(result.brandSpec, options.packageName, {
      renderArtboards: options.renderPaperArtboards ?? true,
      pkgRoot
    })
    for (const [relPath, content] of paperFiles) {
      files.set(normalizeZipEntryPath(relPath), content)
    }
  }

  // Return deterministically sorted map
  return new Map(
    Array.from(files.entries()).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  )
}

function writeConfinedTarget(baseDir: string, relPath: string, content: string): string {
  const safeRel = normalizeZipEntryPath(relPath)
  const normalizedBase = path.resolve(baseDir)
  const resolvedTarget = path.resolve(normalizedBase, safeRel)
  const boundary = normalizedBase.endsWith(path.sep)
    ? normalizedBase
    : `${normalizedBase}${path.sep}`
  if (!resolvedTarget.startsWith(boundary)) {
    throw new Error(`Refusing to write outside target directory: "${relPath}"`)
  }
  mkdirSync(path.dirname(resolvedTarget), { recursive: true })
  writeFileSync(resolvedTarget, content, "utf8")
  return resolvedTarget
}

export async function packageBrandedKit(
  result: AdoptResult,
  options: PackageBrandedKitOptions
): Promise<PackagedDeliverableResult> {
  const fileMap = await buildBrandedKitFileMap(result, {
    packageName: options.packageName,
    format: options.format,
    framework: options.framework,
    designTargets: options.designTargets,
    renderPaperArtboards: options.renderPaperArtboards,
    pkgRoot: options.pkgRoot,
    synthesisBundle: options.synthesisBundle,
    upstreamPrFiles: options.upstreamPrFiles
  })

  const fileList = Array.from(fileMap.keys())

  if (options.format === "zip") {
    const slug = getPresetSlug(options.packageName)
    const rawOut = path.resolve(options.outDir)
    const zipPath = rawOut.endsWith(".zip")
      ? rawOut
      : path.join(rawOut, `${slug}-forgekit-ui.zip`)
    mkdirSync(path.dirname(zipPath), { recursive: true })

    const archiveRoot = `${slug}-forgekit-ui`
    const zipBuffer = createDeterministicZip(
      Array.from(fileMap.entries()).map(([relPath, content]) => ({
        path: `${archiveRoot}/${relPath}`,
        content
      }))
    )
    writeFileSync(zipPath, zipBuffer)

    return {
      format: "zip",
      framework: options.framework,
      designTargets: options.designTargets,
      fileCount: fileList.length,
      outputPath: zipPath,
      zipByteLength: zipBuffer.length,
      files: fileList
    }
  }

  const targetDir = path.resolve(options.outDir)
  mkdirSync(targetDir, { recursive: true })
  for (const [relPath, content] of fileMap) {
    writeConfinedTarget(targetDir, relPath, content)
  }

  return {
    format: options.format,
    framework: options.framework,
    designTargets: options.designTargets,
    fileCount: fileList.length,
    outputPath: targetDir,
    files: fileList
  }
}
