import { mkdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { attachCleanRoomCandidates } from "./clean-room.ts"
import {
  packageBrandedKit,
  type DeliverableFormat,
  type DesignDeliverableTarget,
  type PackagedDeliverableResult,
  type TargetFramework
} from "./packager.ts"
import { extractBrandFromRepo } from "./repo-extractor.ts"
import { AdoptResultSchema, type AdoptResult } from "./schema.ts"
import {
  buildThemeBuilderUrl,
  serializeDtcgJson,
  serializeMarkdownReport,
  serializePandaPresetTs,
  serializeTokensCss
} from "./serializers.ts"
import { synthesizeAndVerifyGaps, type SynthesisBundle } from "./synthesizer.ts"
import { extractBrandFromUrl } from "./url-extractor.ts"

export interface AdoptCliOptions {
  url?: string
  repo?: string
  outDir?: string
  packageName: string
  baseUrl: string
  allowLocal: boolean
  json: boolean
  packageKit: boolean
  format: DeliverableFormat
  framework: TargetFramework
  designTargets: DesignDeliverableTarget[]
  renderPaperArtboards: boolean
  synthesizeGaps: boolean
  privateOnly: boolean
  maxGaps: number
  skipSynthBrowser: boolean
}

const VALID_FORMATS = new Set<DeliverableFormat>(["dir", "zip", "repo"])
const VALID_FRAMEWORKS = new Set<TargetFramework>(["react", "vite", "next", "nx", "turbo"])

function getFlagValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag)
  if (idx !== -1 && idx + 1 < args.length && !args[idx + 1].startsWith("--")) {
    return args[idx + 1]
  }
  const prefixed = args.find((arg) => arg.startsWith(`${flag}=`))
  return prefixed ? prefixed.slice(flag.length + 1) : undefined
}

function parseDesignTargets(raw: string | undefined): DesignDeliverableTarget[] {
  if (!raw) return []
  const cleaned = raw.trim().toLowerCase()
  if (!cleaned || cleaned === "none") return []
  if (cleaned === "all") return ["paper", "figma"]
  const targets = new Set<DesignDeliverableTarget>()
  for (const part of cleaned.split(",").map((s) => s.trim()).filter(Boolean)) {
    if (part === "paper" || part === "figma") {
      targets.add(part)
    } else {
      throw new Error(`Unknown --design target "${part}". Expected paper, figma, all, or none.`)
    }
  }
  return Array.from(targets)
}

export function parseAdoptArgs(args: string[]): AdoptCliOptions {
  const url = getFlagValue(args, "--url")
  const repo = getFlagValue(args, "--repo")
  const outDir = getFlagValue(args, "--out") ?? getFlagValue(args, "--dir")
  const packageName =
    getFlagValue(args, "--package-name") ??
    getFlagValue(args, "--pkg") ??
    "forgekit-ui"
  const baseUrl = getFlagValue(args, "--base-url") ?? "https://ui.forgekit.cloud"
  const allowLocal = args.includes("--allow-local")
  const json = args.includes("--json")

  const rawFormat = getFlagValue(args, "--format")
  const format = (rawFormat?.toLowerCase() ?? "dir") as DeliverableFormat
  if (!VALID_FORMATS.has(format)) {
    throw new Error(`Invalid --format "${rawFormat}". Expected one of: dir, zip, repo.`)
  }

  const rawFramework = getFlagValue(args, "--framework")
  const framework = (rawFramework?.toLowerCase() ?? "react") as TargetFramework
  if (!VALID_FRAMEWORKS.has(framework)) {
    throw new Error(
      `Invalid --framework "${rawFramework}". Expected one of: react, vite, next, nx, turbo.`
    )
  }

  const rawDesign = getFlagValue(args, "--design")
  const designTargets = parseDesignTargets(rawDesign)
  const renderPaperArtboards = !args.includes("--skip-paper-render")
  const synthesizeGaps = args.includes("--synthesize-gaps")
  const privateOnly = args.includes("--private-only")
  const skipSynthBrowser = args.includes("--skip-synth-browser")

  const rawMaxGaps = getFlagValue(args, "--max-gaps")
  const maxGaps = rawMaxGaps ? Number.parseInt(rawMaxGaps, 10) : 5
  if (!Number.isFinite(maxGaps) || maxGaps < 1 || maxGaps > 25) {
    throw new Error(`Invalid --max-gaps "${rawMaxGaps}". Expected an integer between 1 and 25.`)
  }

  const packageKit =
    args.includes("--package") ||
    Boolean(rawFormat) ||
    Boolean(rawFramework) ||
    designTargets.length > 0

  return {
    url,
    repo,
    outDir,
    packageName,
    baseUrl,
    allowLocal,
    json,
    packageKit,
    format,
    framework,
    designTargets,
    renderPaperArtboards,
    synthesizeGaps,
    privateOnly,
    maxGaps,
    skipSynthBrowser
  }
}

function printAdoptHelp(): void {
  console.log(`ForgeKit UI Brand Adoption, Inventory & Branded Kit Packager

Usage:
  forgekit-ui adopt --url <https://example.com> [options]
  forgekit-ui adopt --repo <./path/to/repo> [options]

Extraction Options (Phase A):
  --url <url>                 Extract brand tokens from a live URL via Chromium CDP + DOM inspection
  --repo <dir>                Extract brand tokens and component migration inventory from a local repo
  --out, --dir <dir>          Output directory (or .zip file path when --format zip is used)
  --pkg, --package-name <p>   Package name for generated presets/kit (default: forgekit-ui)
  --base-url <url>            Docs host for Theme Builder preview deep-link (default: https://ui.forgekit.cloud)
  --allow-local               Allow localhost/private URLs during local CLI development only
  --json                      Output full AdoptResult JSON to stdout

Packaging Options (Phase B):
  --package                   Emit a complete branded open-code ForgeKit UI kit (85 components + 10 blocks + Storybook)
  --format <dir|zip|repo>     Deliverable format: directory, deterministic ZIP archive, or git-ready repo (default: dir)
  --framework <target>        Framework layout: react | vite | next | nx | turbo (default: react)
  --design <targets>          Include design-system deliverables: paper, figma, paper,figma, all, or none
  --skip-paper-render         Emit Paper tokens & sync manifest without launching Chromium artboard rendering

Missing-Component Synthesis Options (Phase C):
  --synthesize-gaps           Synthesize and sandbox-verify detected missing reusable components
  --private-only              Disable clean-room upstream candidate & draft PR generation completely
  --max-gaps <n>              Maximum reusable missing components to synthesize (1-25, default: 5)
  --help, -h                  Show this help message
`)
}

export function writeConfinedFile(baseDir: string, fileName: string, content: string): string {
  const normalizedBase = path.resolve(baseDir)
  const resolvedTarget = path.resolve(normalizedBase, fileName)
  const boundary = normalizedBase.endsWith(path.sep)
    ? normalizedBase
    : `${normalizedBase}${path.sep}`
  if (!resolvedTarget.startsWith(boundary)) {
    throw new Error(`Refusing to write outside output directory: ${fileName}`)
  }
  mkdirSync(path.dirname(resolvedTarget), { recursive: true })
  writeFileSync(resolvedTarget, content, "utf8")
  return resolvedTarget
}

export function writeAdoptArtifacts(
  outDir: string,
  result: AdoptResult,
  packageName: string,
  extraFiles?: Map<string, string>
): string[] {
  const baseDir = path.resolve(outDir)
  mkdirSync(baseDir, { recursive: true })

  const files: Array<[string, string]> = [
    ["brand-spec.json", `${JSON.stringify(result.brandSpec, null, 2)}\n`],
    ["inventory.json", `${JSON.stringify(result.inventory, null, 2)}\n`],
    ["panda.preset.ts", serializePandaPresetTs(result.brandSpec, packageName)],
    ["tokens.dtcg.json", serializeDtcgJson(result.brandSpec, packageName)],
    ["tokens.css", serializeTokensCss(result.brandSpec, packageName)],
    ["report.md", serializeMarkdownReport(result, packageName)]
  ]

  if (result.synthesized && result.synthesized.length > 0) {
    files.push(["synthesized-report.json", `${JSON.stringify(result.synthesized, null, 2)}\n`])
  }

  if (extraFiles) {
    for (const [relPath, content] of extraFiles) {
      files.push([relPath, content])
    }
  }

  return files.map(([name, body]) => writeConfinedFile(baseDir, name, body))
}

export async function runAdopt(
  options: Partial<AdoptCliOptions> & Pick<AdoptCliOptions, "packageName" | "baseUrl" | "allowLocal" | "json">
): Promise<{
  result: AdoptResult
  writtenFiles: string[]
  packaged?: PackagedDeliverableResult
}> {
  if (!options.url && !options.repo) {
    throw new Error("Provide either --url <https://...> or --repo <path>.")
  }
  if (options.url && options.repo) {
    throw new Error("Specify either --url or --repo, not both in one run.")
  }

  const extracted = options.url
    ? await extractBrandFromUrl(options.url, { allowLocal: options.allowLocal })
    : extractBrandFromRepo(options.repo as string)

  const themeBuilderUrl = buildThemeBuilderUrl(
    extracted.brandSpec,
    options.packageName,
    options.baseUrl
  )

  const privateOnly = Boolean(options.privateOnly)
  let synthesisBundle: SynthesisBundle | undefined
  let upstreamPrFiles: Map<string, string> | undefined
  let synthesizedResults = undefined

  if (options.synthesizeGaps && extracted.inventory.gaps.length > 0) {
    synthesisBundle = await synthesizeAndVerifyGaps(extracted.inventory.gaps, {
      brandSpec: extracted.brandSpec,
      packageName: options.packageName,
      maxGaps: options.maxGaps ?? 5,
      skipBrowserCheck: options.skipSynthBrowser ?? false
    })
    const cleanRoom = attachCleanRoomCandidates(
      synthesisBundle.results,
      extracted.inventory.gaps,
      {
        brandSpec: extracted.brandSpec,
        packageName: options.packageName,
        privateOnly
      }
    )
    synthesizedResults = cleanRoom.synthesized
    upstreamPrFiles = cleanRoom.upstreamPrFiles
  }

  const result = AdoptResultSchema.parse({
    brandSpec: extracted.brandSpec,
    inventory: extracted.inventory,
    contrastAudit: extracted.contrastAudit,
    themeBuilderUrl,
    ...(privateOnly ? { privateOnly: true } : {}),
    ...(synthesizedResults ? { synthesized: synthesizedResults } : {})
  })

  if (options.packageKit) {
    if (!options.outDir) {
      throw new Error("Packaging a branded kit requires --out <dir-or-zip-path>.")
    }
    const packaged = await packageBrandedKit(result, {
      outDir: options.outDir,
      packageName: options.packageName,
      format: options.format ?? "dir",
      framework: options.framework ?? "react",
      designTargets: options.designTargets ?? [],
      renderPaperArtboards: options.renderPaperArtboards ?? true,
      synthesisBundle,
      upstreamPrFiles
    })
    return { result, writtenFiles: [packaged.outputPath], packaged }
  }

  const looseExtras = new Map<string, string>()
  if (synthesisBundle) {
    for (const [relPath, content] of synthesisBundle.verifiedFiles) {
      looseExtras.set(relPath, content)
    }
  }
  if (!privateOnly && upstreamPrFiles) {
    for (const [relPath, content] of upstreamPrFiles) {
      looseExtras.set(relPath, content)
    }
  }

  const writtenFiles = options.outDir
    ? writeAdoptArtifacts(options.outDir, result, options.packageName, looseExtras)
    : []

  return { result, writtenFiles }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    printAdoptHelp()
    return
  }

  const options = parseAdoptArgs(args)
  const { result, writtenFiles, packaged } = await runAdopt(options)

  if (options.json) {
    console.log(JSON.stringify({ ...result, ...(packaged ? { packaged } : {}) }, null, 2))
    return
  }

  const repairedCount = result.contrastAudit.filter((c) => c.repaired).length
  const passingCount = result.contrastAudit.filter((c) => c.passed).length
  const aliasCount = Object.keys(result.brandSpec.customerAliases).length
  const upstreamGaps = result.inventory.gaps.filter((g) => g.upstreamEligible).length

  console.log(`ForgeKit UI Brand Adoption (${result.brandSpec.source.kind})`)
  console.log(`  Source:       ${result.brandSpec.source.value}`)
  console.log(`  Native modes: ${result.brandSpec.source.nativeModes.join(", ")}`)
  console.log(
    `  Dark accent:  ${result.brandSpec.modes.dark["accent.default"].resolvedHex} (canvas ${result.brandSpec.modes.dark["bg.canvas"].resolvedHex})`
  )
  console.log(
    `  Light accent: ${result.brandSpec.modes.light["accent.default"].resolvedHex} (canvas ${result.brandSpec.modes.light["bg.canvas"].resolvedHex})`
  )
  console.log(
    `  WCAG 2.1 AA:  ${passingCount}/${result.contrastAudit.length} passing (${repairedCount} auto-repaired)`
  )
  console.log(`  Aliases:      ${aliasCount} customer CSS variable(s) mapped`)
  console.log(
    `  Inventory:    ${result.inventory.matched.length} matched, ${result.inventory.gaps.length} gap(s) (${upstreamGaps} reusable synthesis candidates)`
  )
  if (result.synthesized && result.synthesized.length > 0) {
    const verifiedCount = result.synthesized.filter((s) => s.status === "verified").length
    const cleanRoomCount = result.synthesized.filter(
      (s) => s.cleanRoomCandidate?.leakageCheckPassed
    ).length
    console.log(
      `  Synthesized:  ${verifiedCount}/${result.synthesized.length} verified (${result.privateOnly ? "private-only" : `${cleanRoomCount} clean-room upstream candidate(s)`})`
    )
  }
  console.log(`  Preview URL:  ${result.themeBuilderUrl}`)

  if (packaged) {
    const sizeInfo =
      packaged.zipByteLength !== undefined
        ? ` (${Math.round(packaged.zipByteLength / 1024)} KB)`
        : ""
    const designLabel =
      packaged.designTargets.length > 0 ? packaged.designTargets.join(", ") : "none"
    console.log("\nPackaged Branded Kit:")
    console.log(`  Format:       ${packaged.format}${sizeInfo}`)
    console.log(`  Framework:    ${packaged.framework}`)
    console.log(`  Design pack:  ${designLabel}`)
    console.log(`  Files:        ${packaged.fileCount}`)
    console.log(`  Output:       ${path.relative(process.cwd(), packaged.outputPath) || packaged.outputPath}`)
  } else if (writtenFiles.length > 0) {
    console.log("\nGenerated files:")
    for (const file of writtenFiles) {
      console.log(`  - ${path.relative(process.cwd(), file) || file}`)
    }
  }
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ""
if (import.meta.url === invokedPath) {
  main().catch((error: unknown) => {
    console.error(`Error: ${error instanceof Error ? error.message : String(error)}`)
    process.exit(1)
  })
}
