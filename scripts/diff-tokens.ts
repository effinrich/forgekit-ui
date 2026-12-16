import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { BLOCK_REGISTRY } from "../src/shared/blocks/block-registry.ts"
import { COMPONENT_REGISTRY } from "../src/shared/catalog/component-registry.ts"
import { buildTokenExport, type FlatTokenRecord } from "./export-tokens.ts"

export interface TokenLockfile {
  schemaVersion: string
  preset: string
  modes: ["obsidian", "light"]
  tokenCount: number
  tokens: Record<string, FlatTokenRecord>
}

export interface TokenChangeEntry {
  path: string
  category: string
  kind: "primitive" | "semantic"
  cssVar: string
  before: {
    obsidian: string
    light: string
    type: string
  }
  after: {
    obsidian: string
    light: string
    type: string
  }
}

export interface TokenDiffReport {
  schemaVersion: string
  preset: string
  hasChanges: boolean
  baselinePresent: boolean
  summary: {
    totalTokens: number
    added: number
    changed: number
    removed: number
    impactedComponents: number
    impactedBlocks: number
  }
  added: FlatTokenRecord[]
  changed: TokenChangeEntry[]
  removed: FlatTokenRecord[]
  impactedComponents: string[]
  impactedBlocks: string[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isFlatTokenRecord(value: unknown): value is FlatTokenRecord {
  if (!isRecord(value)) return false
  return (
    typeof value.path === "string" &&
    typeof value.category === "string" &&
    (value.kind === "primitive" || value.kind === "semantic") &&
    typeof value.type === "string" &&
    typeof value.cssVar === "string" &&
    typeof value.obsidian === "string" &&
    typeof value.light === "string"
  )
}

function readLockfile(lockPath: string): TokenLockfile | null {
  if (!existsSync(lockPath)) return null
  const parsed: unknown = JSON.parse(readFileSync(lockPath, "utf8"))
  if (!isRecord(parsed) || !isRecord(parsed.tokens)) return null

  const tokens: Record<string, FlatTokenRecord> = {}
  for (const [key, val] of Object.entries(parsed.tokens)) {
    if (isFlatTokenRecord(val)) {
      tokens[key] = val
    }
  }

  return {
    schemaVersion: typeof parsed.schemaVersion === "string" ? parsed.schemaVersion : "1.0.0",
    preset: typeof parsed.preset === "string" ? parsed.preset : "forgekit-ui",
    modes: ["obsidian", "light"],
    tokenCount: Object.keys(tokens).length,
    tokens,
  }
}

function buildSearchNeedles(record: Pick<FlatTokenRecord, "path" | "category" | "cssVar">): string[] {
  const needles = new Set<string>([record.cssVar])
  const shortName = record.path.startsWith(`${record.category}.`)
    ? record.path.slice(record.category.length + 1)
    : record.path
  if (shortName.includes(".")) {
    needles.add(`"${shortName}"`)
    needles.add(`'${shortName}'`)
  }
  return [...needles]
}

function findImpactedArtifacts(
  affectedRecords: ReadonlyArray<Pick<FlatTokenRecord, "path" | "category" | "cssVar">>,
  rootDir: string,
): { components: string[]; blocks: string[] } {
  if (affectedRecords.length === 0) {
    return { components: [], blocks: [] }
  }

  const allNeedles = new Set<string>()
  for (const record of affectedRecords) {
    for (const needle of buildSearchNeedles(record)) {
      allNeedles.add(needle)
    }
  }
  const needleList = [...allNeedles]

  const impactedComponents: string[] = []
  for (const comp of COMPONENT_REGISTRY) {
    const filePath = path.resolve(rootDir, `src/shared/ui/${comp.id}/${comp.id}.tsx`)
    if (!existsSync(filePath)) continue
    const source = readFileSync(filePath, "utf8")
    if (needleList.some((needle) => source.includes(needle))) {
      impactedComponents.push(comp.id)
    }
  }

  const impactedBlocks: string[] = []
  for (const block of BLOCK_REGISTRY) {
    const filePath = path.resolve(rootDir, `src/shared/blocks/${block.id}/${block.id}.tsx`)
    if (!existsSync(filePath)) continue
    const source = readFileSync(filePath, "utf8")
    if (needleList.some((needle) => source.includes(needle))) {
      impactedBlocks.push(block.id)
    }
  }

  return {
    components: impactedComponents.sort(),
    blocks: impactedBlocks.sort(),
  }
}

export function computeTokenDiff(
  current: Record<string, FlatTokenRecord>,
  baseline: TokenLockfile | null,
  rootDir = process.cwd(),
): TokenDiffReport {
  const prevTokens = baseline?.tokens ?? {}
  const added: FlatTokenRecord[] = []
  const changed: TokenChangeEntry[] = []
  const removed: FlatTokenRecord[] = []

  for (const key of Object.keys(current).sort()) {
    const next = current[key]
    const prev = prevTokens[key]
    if (!prev) {
      added.push(next)
      continue
    }
    if (
      prev.obsidian !== next.obsidian ||
      prev.light !== next.light ||
      prev.cssVar !== next.cssVar ||
      prev.type !== next.type
    ) {
      changed.push({
        path: next.path,
        category: next.category,
        kind: next.kind,
        cssVar: next.cssVar,
        before: {
          obsidian: prev.obsidian,
          light: prev.light,
          type: prev.type,
        },
        after: {
          obsidian: next.obsidian,
          light: next.light,
          type: next.type,
        },
      })
    }
  }

  for (const key of Object.keys(prevTokens).sort()) {
    if (!current[key]) {
      removed.push(prevTokens[key])
    }
  }

  const affected = [...added, ...changed, ...removed]
  const impacted = findImpactedArtifacts(affected, rootDir)
  const hasChanges = added.length > 0 || changed.length > 0 || removed.length > 0

  return {
    schemaVersion: "1.0.0",
    preset: "forgekit-ui",
    hasChanges,
    baselinePresent: baseline !== null,
    summary: {
      totalTokens: Object.keys(current).length,
      added: added.length,
      changed: changed.length,
      removed: removed.length,
      impactedComponents: impacted.components.length,
      impactedBlocks: impacted.blocks.length,
    },
    added,
    changed,
    removed,
    impactedComponents: impacted.components,
    impactedBlocks: impacted.blocks,
  }
}

export function formatDiffMarkdown(report: TokenDiffReport): string {
  const lines: string[] = [
    "## ForgeKit UI Nightly Token Diff",
    "",
    `- **Total tokens**: ${report.summary.totalTokens}`,
    `- **Added**: ${report.summary.added}`,
    `- **Changed**: ${report.summary.changed}`,
    `- **Removed**: ${report.summary.removed}`,
    `- **Impacted components**: ${report.summary.impactedComponents}`,
    `- **Impacted blocks**: ${report.summary.impactedBlocks}`,
    "",
  ]

  if (!report.hasChanges) {
    lines.push("No design token changes detected against `tokens.lock.json`.")
    return `${lines.join("\n")}\n`
  }

  if (report.added.length > 0) {
    lines.push("### Added Tokens", "", "| Token | CSS Var | Obsidian | Light |", "| --- | --- | --- | --- |")
    for (const entry of report.added) {
      lines.push(`| \`${entry.path}\` | \`${entry.cssVar}\` | \`${entry.obsidian}\` | \`${entry.light}\` |`)
    }
    lines.push("")
  }

  if (report.changed.length > 0) {
    lines.push(
      "### Changed Tokens",
      "",
      "| Token | CSS Var | Obsidian (before -> after) | Light (before -> after) |",
      "| --- | --- | --- | --- |",
    )
    for (const entry of report.changed) {
      lines.push(
        `| \`${entry.path}\` | \`${entry.cssVar}\` | \`${entry.before.obsidian}\` -> \`${entry.after.obsidian}\` | \`${entry.before.light}\` -> \`${entry.after.light}\` |`,
      )
    }
    lines.push("")
  }

  if (report.removed.length > 0) {
    lines.push("### Removed Tokens", "", "| Token | CSS Var | Previous Obsidian | Previous Light |", "| --- | --- | --- | --- |")
    for (const entry of report.removed) {
      lines.push(`| \`${entry.path}\` | \`${entry.cssVar}\` | \`${entry.obsidian}\` | \`${entry.light}\` |`)
    }
    lines.push("")
  }

  if (report.impactedComponents.length > 0 || report.impactedBlocks.length > 0) {
    lines.push("### Sync Targets (Paper MCP / Figma Plugin)", "")
    if (report.impactedComponents.length > 0) {
      lines.push(`- **Components (${report.impactedComponents.length})**: ${report.impactedComponents.map((id) => `\`${id}\``).join(", ")}`)
    }
    if (report.impactedBlocks.length > 0) {
      lines.push(`- **Blocks (${report.impactedBlocks.length})**: ${report.impactedBlocks.map((id) => `\`${id}\``).join(", ")}`)
    }
    lines.push("")
  }

  lines.push(
    "### Updated Source-of-Truth Artifacts",
    "- `public/tokens.dtcg.json` (W3C DTCG JSON for Paper / Tokens Studio / Figma plugins)",
    "- `public/tokens.css` (pure CSS custom properties for Paper / browser themes)",
    "- `public/tokens-diff.json` (machine-readable diff + impacted story list)",
    "- `tokens.lock.json` (canonical synced baseline)",
    "",
  )

  return `${lines.join("\n")}\n`
}

function getFlagValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag)
  if (idx !== -1 && idx + 1 < args.length) {
    return args[idx + 1]
  }
  const prefixed = args.find((arg) => arg.startsWith(`${flag}=`))
  return prefixed ? prefixed.slice(flag.length + 1) : undefined
}

function runCli(): void {
  const args = process.argv.slice(2)
  const updateLock = args.includes("--update-lock")
  const failOnDiff = args.includes("--fail-on-diff")
  const markdownPath = getFlagValue(args, "--markdown")

  const rootDir = process.cwd()
  const lockPath = path.resolve(rootDir, "tokens.lock.json")
  const publicDir = path.resolve(rootDir, "public")
  mkdirSync(publicDir, { recursive: true })

  const bundle = buildTokenExport()
  const baseline = readLockfile(lockPath)
  const report = computeTokenDiff(bundle.flatTokens, baseline, rootDir)

  writeFileSync(path.resolve(publicDir, "tokens-diff.json"), `${JSON.stringify(report, null, 2)}\n`, "utf8")

  if (markdownPath) {
    writeFileSync(path.resolve(rootDir, markdownPath), formatDiffMarkdown(report), "utf8")
  }

  if (updateLock) {
    const lockPayload: TokenLockfile = {
      schemaVersion: bundle.schemaVersion,
      preset: bundle.preset,
      modes: bundle.modes,
      tokenCount: Object.keys(bundle.flatTokens).length,
      tokens: bundle.flatTokens,
    }
    writeFileSync(lockPath, `${JSON.stringify(lockPayload, null, 2)}\n`, "utf8")
    console.log(
      `Updated tokens.lock.json (${lockPayload.tokenCount} tokens; diff was +${report.summary.added} ~${report.summary.changed} -${report.summary.removed}).`,
    )
    return
  }

  console.log(
    `Token diff complete: +${report.summary.added} added, ~${report.summary.changed} changed, -${report.summary.removed} removed (impacted: ${report.summary.impactedComponents} components, ${report.summary.impactedBlocks} blocks).`,
  )

  if (failOnDiff && report.hasChanges) {
    process.exit(1)
  }
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ""
if (import.meta.url === invokedPath) {
  runCli()
}
