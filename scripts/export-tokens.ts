import { mkdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { createForgekitPreset } from "../src/preset/create-preset.ts"

export type DtcgTokenType = "color" | "fontFamily" | "dimension" | "shadow"

export interface FlatTokenRecord {
  path: string
  category: string
  kind: "primitive" | "semantic"
  type: DtcgTokenType
  cssVar: string
  obsidian: string
  light: string
  obsidianAlias?: string
  lightAlias?: string
}

export interface DtcgLeafNode {
  $type: DtcgTokenType
  $value: string
  $extensions: {
    "com.forgekit.cssVar": string
    "com.forgekit.kind": "primitive" | "semantic"
    "com.forgekit.modes"?: {
      obsidian: string
      light: string
    }
    "com.forgekit.alias"?: {
      obsidian?: string
      light?: string
    }
  }
}

export interface DtcgGroupNode {
  [key: string]: DtcgGroupNode | DtcgLeafNode | string | Record<string, unknown> | undefined
}

export interface TokenExportBundle {
  schemaVersion: string
  preset: string
  modes: ["obsidian", "light"]
  flatTokens: Record<string, FlatTokenRecord>
  dtcg: DtcgGroupNode
  css: string
}

const CATEGORY_CSS_PREFIX: Record<string, string> = {
  colors: "colors",
  fonts: "fonts",
  fontSizes: "font-sizes",
  spacing: "spacing",
  sizes: "sizes",
  radii: "radii",
  breakpoints: "breakpoints",
  shadows: "shadows",
}

const CATEGORY_DTCG_TYPE: Record<string, DtcgTokenType> = {
  colors: "color",
  fonts: "fontFamily",
  fontSizes: "dimension",
  spacing: "dimension",
  sizes: "dimension",
  radii: "dimension",
  breakpoints: "dimension",
  shadows: "shadow",
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function escapeCssSegment(segment: string): string {
  return segment.replace(/\./g, "\\.")
}

function toCssVar(category: string, segments: string[]): string {
  const prefix = CATEGORY_CSS_PREFIX[category] ?? category
  const escaped = segments.map(escapeCssSegment).join("-")
  return `--${prefix}-${escaped}`
}

function extractAliasPath(raw: string): string | undefined {
  const match = /^\{([^}]+)\}$/.exec(raw.trim())
  return match ? match[1] : undefined
}

function resolveValue(
  raw: string,
  primitiveLookup: ReadonlyMap<string, string>,
): { resolved: string; alias?: string } {
  const alias = extractAliasPath(raw)
  if (!alias) {
    return { resolved: raw }
  }
  const target = primitiveLookup.get(alias)
  return {
    resolved: target ?? raw,
    alias,
  }
}

function toCssValue(raw: string): string {
  const alias = extractAliasPath(raw)
  if (!alias) return raw
  const [category, ...rest] = alias.split(".")
  if (!category || rest.length === 0) return raw
  return `var(${toCssVar(category, rest)})`
}

function walkPrimitiveCategory(
  category: string,
  node: unknown,
  prefix: string[],
  out: FlatTokenRecord[],
  primitiveLookup: Map<string, string>,
): void {
  if (!isRecord(node)) return

  if (typeof node.value === "string") {
    const tokenPath = `${category}.${prefix.join(".")}`
    const cssVar = toCssVar(category, prefix)
    primitiveLookup.set(tokenPath, node.value)
    out.push({
      path: tokenPath,
      category,
      kind: "primitive",
      type: CATEGORY_DTCG_TYPE[category] ?? "dimension",
      cssVar,
      obsidian: node.value,
      light: node.value,
    })
    return
  }

  for (const key of Object.keys(node).sort()) {
    const child = node[key]
    if (typeof child === "string") {
      const segments = [...prefix, key]
      const tokenPath = `${category}.${segments.join(".")}`
      const cssVar = toCssVar(category, segments)
      primitiveLookup.set(tokenPath, child)
      out.push({
        path: tokenPath,
        category,
        kind: "primitive",
        type: CATEGORY_DTCG_TYPE[category] ?? "dimension",
        cssVar,
        obsidian: child,
        light: child,
      })
    } else {
      walkPrimitiveCategory(category, child, [...prefix, key], out, primitiveLookup)
    }
  }
}

function walkSemanticCategory(
  category: string,
  node: unknown,
  prefix: string[],
  primitiveLookup: ReadonlyMap<string, string>,
  out: FlatTokenRecord[],
  rawCssValues: Map<string, { obsidian: string; light: string }>,
): void {
  if (!isRecord(node)) return

  if ("value" in node) {
    const rawVal = node.value
    const tokenPath = `${category}.${prefix.join(".")}`
    const cssVar = toCssVar(category, prefix)

    let rawObsidian: string
    let rawLight: string
    if (typeof rawVal === "string") {
      rawObsidian = rawVal
      rawLight = rawVal
    } else if (isRecord(rawVal) && typeof rawVal.base === "string") {
      rawObsidian = rawVal.base
      rawLight = typeof rawVal._light === "string" ? rawVal._light : rawVal.base
    } else {
      return
    }

    const obs = resolveValue(rawObsidian, primitiveLookup)
    const lgt = resolveValue(rawLight, primitiveLookup)
    rawCssValues.set(tokenPath, {
      obsidian: toCssValue(rawObsidian),
      light: toCssValue(rawLight),
    })

    out.push({
      path: tokenPath,
      category,
      kind: "semantic",
      type: CATEGORY_DTCG_TYPE[category] ?? "color",
      cssVar,
      obsidian: obs.resolved,
      light: lgt.resolved,
      ...(obs.alias ? { obsidianAlias: obs.alias } : {}),
      ...(lgt.alias ? { lightAlias: lgt.alias } : {}),
    })
    return
  }

  for (const key of Object.keys(node).sort()) {
    walkSemanticCategory(category, node[key], [...prefix, key], primitiveLookup, out, rawCssValues)
  }
}

function isDtcgGroupNode(value: unknown): value is DtcgGroupNode {
  return isRecord(value) && !("$value" in value)
}

function setNestedDtcg(root: DtcgGroupNode, segments: string[], leaf: DtcgLeafNode): void {
  let cursor = root
  for (let i = 0; i < segments.length - 1; i += 1) {
    const seg = segments[i]
    const existing = cursor[seg]
    if (!isDtcgGroupNode(existing)) {
      const next: DtcgGroupNode = {}
      cursor[seg] = next
      cursor = next
    } else {
      cursor = existing
    }
  }
  cursor[segments[segments.length - 1]] = leaf
}

function buildDtcgDocument(records: ReadonlyArray<FlatTokenRecord>): DtcgGroupNode {
  const doc: DtcgGroupNode = {
    $description:
      "ForgeKit UI canonical W3C Design Tokens (Obsidian Dark default + Alabaster High-Contrast Light mode). Auto-generated from src/preset/create-preset.ts.",
    $extensions: {
      "com.forgekit.meta": {
        schemaVersion: "1.0.0",
        preset: "forgekit-ui",
        modes: ["obsidian", "light"],
        tokenCount: records.length,
      },
    },
  }

  for (const record of records) {
    const segments = record.path.split(".")
    const leaf: DtcgLeafNode = {
      $type: record.type,
      $value: record.obsidian,
      $extensions: {
        "com.forgekit.cssVar": record.cssVar,
        "com.forgekit.kind": record.kind,
        ...(record.kind === "semantic"
          ? {
              "com.forgekit.modes": {
                obsidian: record.obsidian,
                light: record.light,
              },
            }
          : {}),
        ...(record.obsidianAlias || record.lightAlias
          ? {
              "com.forgekit.alias": {
                ...(record.obsidianAlias ? { obsidian: `{${record.obsidianAlias}}` } : {}),
                ...(record.lightAlias ? { light: `{${record.lightAlias}}` } : {}),
              },
            }
          : {}),
      },
    }
    setNestedDtcg(doc, segments, leaf)
  }

  return doc
}

function buildTokensCss(
  records: ReadonlyArray<FlatTokenRecord>,
  rawCssValues: ReadonlyMap<string, { obsidian: string; light: string }>,
): string {
  const rootLines: string[] = []
  const lightLines: string[] = []

  for (const record of records) {
    if (record.kind === "primitive") {
      rootLines.push(`  ${record.cssVar}: ${record.obsidian};`)
      continue
    }
    const raw = rawCssValues.get(record.path)
    const obsVal = raw ? raw.obsidian : record.obsidian
    const lightVal = raw ? raw.light : record.light
    rootLines.push(`  ${record.cssVar}: ${obsVal};`)
    if (lightVal !== obsVal) {
      lightLines.push(`  ${record.cssVar}: ${lightVal};`)
    }
  }

  return [
    "/* Auto-generated by scripts/export-tokens.ts from src/preset/create-preset.ts */",
    "/* Pure design token custom properties for Paper, Storybook, and browser themes. */",
    "",
    ':where(:root, :host, [data-theme="obsidian"], .dark) {',
    ...rootLines,
    "}",
    "",
    ':where([data-theme="light"], .light) {',
    ...lightLines,
    "}",
    "",
  ].join("\n")
}

export function buildTokenExport(): TokenExportBundle {
  const preset = createForgekitPreset()
  const extend = preset.theme?.extend
  const records: FlatTokenRecord[] = []
  const primitiveLookup = new Map<string, string>()
  const rawCssValues = new Map<string, { obsidian: string; light: string }>()

  if (isRecord(extend?.tokens)) {
    for (const [category, group] of Object.entries(extend.tokens).sort(([a], [b]) =>
      a.localeCompare(b),
    )) {
      walkPrimitiveCategory(category, group, [], records, primitiveLookup)
    }
  }

  if (extend?.breakpoints) {
    walkPrimitiveCategory("breakpoints", extend.breakpoints, [], records, primitiveLookup)
  }

  if (isRecord(extend?.semanticTokens)) {
    for (const [category, group] of Object.entries(extend.semanticTokens).sort(([a], [b]) =>
      a.localeCompare(b),
    )) {
      walkSemanticCategory(category, group, [], primitiveLookup, records, rawCssValues)
    }
  }

  records.sort((a, b) => a.path.localeCompare(b.path))

  const flatTokens: Record<string, FlatTokenRecord> = {}
  for (const record of records) {
    flatTokens[record.path] = record
  }

  return {
    schemaVersion: "1.0.0",
    preset: preset.name ?? "forgekit-ui",
    modes: ["obsidian", "light"],
    flatTokens,
    dtcg: buildDtcgDocument(records),
    css: buildTokensCss(records, rawCssValues),
  }
}

export function writeTokenArtifacts(rootDir = process.cwd()): TokenExportBundle {
  const bundle = buildTokenExport()
  const publicDir = path.resolve(rootDir, "public")
  mkdirSync(publicDir, { recursive: true })

  const dtcgJson = `${JSON.stringify(bundle.dtcg, null, 2)}\n`
  writeFileSync(path.resolve(publicDir, "tokens.dtcg.json"), dtcgJson, "utf8")
  writeFileSync(path.resolve(publicDir, "tokens.css"), bundle.css, "utf8")

  const tokenCount = Object.keys(bundle.flatTokens).length
  console.log(
    `Exported ${tokenCount} ForgeKit design tokens -> public/tokens.dtcg.json (${dtcgJson.length}B), public/tokens.css (${bundle.css.length}B)`,
  )
  return bundle
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ""
if (import.meta.url === invokedPath) {
  writeTokenArtifacts()
}
