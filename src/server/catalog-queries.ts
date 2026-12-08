import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from "../preset/tokens-metadata"
import { BLOCK_REGISTRY } from "../shared/blocks/block-registry"
import { COMPONENT_REGISTRY } from "../shared/catalog/component-registry"
import type {
  BlockCatalogItem,
  BlockCategory,
  ComponentCatalogItem,
  ComponentCategory,
} from "../shared/types/design-system"

export interface RegistryPropEntry {
  name: string
  type: string
  required: boolean
  defaultValue?: string
  description?: string
}

export interface ValidationIssue {
  rule: string
  severity: "error" | "warning"
  line: number
  message: string
  fix: string
}

export interface SnippetValidationResult {
  valid: boolean
  errorCount: number
  warningCount: number
  issues: ValidationIssue[]
}

export interface ListComponentsOptions {
  category?: ComponentCategory
  recipeType?: "cva" | "sva"
}

export interface ComponentListItem {
  id: string
  name: string
  category: ComponentCategory
  engine: string
  recipeType: "cva" | "sva"
  partsCount: number
  summary: string
}

export interface ComponentListResult {
  total: number
  components: ComponentListItem[]
}

export interface ComponentDetail extends ComponentCatalogItem {
  importStatement: string
  callable: boolean
  props: RegistryPropEntry[]
  variants: Record<string, string[]>
  defaultVariants: Record<string, string>
  source: string
}

export interface ComponentSearchMatch {
  id: string
  name: string
  category: ComponentCategory
  engine: string
  summary: string
}

export interface ComponentSearchResult {
  query: string
  count: number
  matches: ComponentSearchMatch[]
}

export interface ListBlocksOptions {
  category?: BlockCategory
}

export interface BlockListResult {
  total: number
  blocks: BlockCatalogItem[]
}

export interface BlockDetail extends BlockCatalogItem {
  importStatement: string
  cliCommand: string
  props: RegistryPropEntry[]
  source: string
}

export interface TokenCatalog {
  themes: ["obsidian", "light"]
  semanticColors: typeof SEMANTIC_COLOR_TOKENS
  typography: typeof TYPOGRAPHY_SCALE
}

export type CatalogLookup<T> =
  | { ok: true; data: T }
  | { ok: false; error: "not_found"; message: string }

interface ParsedComponentSchema {
  id: string
  callable: boolean
  props: RegistryPropEntry[]
  variants: Record<string, string[]>
  defaultVariants: Record<string, string>
}

interface ParsedBlockSchema {
  id: string
  props: RegistryPropEntry[]
}

interface ParsedRegistry {
  components: ParsedComponentSchema[]
  blocks: ParsedBlockSchema[]
}

const KNOWN_HELPER_EXPORTS = new Set([
  "createSelectCollection",
  "createComboboxCollection",
  "createListboxCollection",
  "createTreeCollection",
  "Highlight",
  "parseColor",
  "useTour",
  "Toaster",
  "createToaster",
  "createForgekitPreset",
  "forgekitPreset",
  "obsidianPreset",
  "COMPONENT_REGISTRY",
  "CATALOG_CATEGORIES",
  "BLOCK_REGISTRY",
  "BLOCK_CATEGORIES",
])

const COMPONENT_NAME_SET = new Set(COMPONENT_REGISTRY.map((item) => item.name))
const BLOCK_NAME_SET = new Set(BLOCK_REGISTRY.map((block) => block.name))
const COMPOUND_COMPONENTS = new Map(
  COMPONENT_REGISTRY.filter((item) => item.recipeType === "sva" && item.parts.length > 1).map(
    (item) => [item.name, item.parts],
  ),
)

function resolveRepoRoot(): string {
  const moduleRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
  if (existsSync(path.join(moduleRoot, "public", "registry.json"))) return moduleRoot
  return process.cwd()
}

const repoRoot = resolveRepoRoot()

function readRepoFile(relativePath: string): string {
  return readFileSync(path.resolve(repoRoot, relativePath), "utf8")
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readProps(value: unknown): RegistryPropEntry[] {
  if (!Array.isArray(value)) return []
  const props: RegistryPropEntry[] = []
  for (const item of value) {
    if (!isRecord(item)) continue
    const { name, type, required, defaultValue, description } = item
    if (typeof name !== "string" || typeof type !== "string" || typeof required !== "boolean") {
      continue
    }
    const prop: RegistryPropEntry = { name, type, required }
    if (typeof defaultValue === "string") prop.defaultValue = defaultValue
    if (typeof description === "string") prop.description = description
    props.push(prop)
  }
  return props
}

function readStringMap(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {}
  const result: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === "string") result[key] = entry
  }
  return result
}

function readStringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined
  const values: string[] = []
  for (const item of value) {
    if (typeof item !== "string") return undefined
    values.push(item)
  }
  return values
}

function readVariants(value: unknown): Record<string, string[]> {
  if (!isRecord(value)) return {}
  const result: Record<string, string[]> = {}
  for (const [key, entry] of Object.entries(value)) {
    const values = readStringList(entry)
    if (values) result[key] = values
  }
  return result
}

function readComponents(value: unknown): ParsedComponentSchema[] {
  if (!Array.isArray(value)) return []
  const components: ParsedComponentSchema[] = []
  for (const item of value) {
    if (!isRecord(item) || typeof item.id !== "string") continue
    components.push({
      id: item.id,
      callable: item.callable === true,
      props: readProps(item.props),
      variants: readVariants(item.variants),
      defaultVariants: readStringMap(item.defaultVariants),
    })
  }
  return components
}

function readBlocks(value: unknown): ParsedBlockSchema[] {
  if (!Array.isArray(value)) return []
  const blocks: ParsedBlockSchema[] = []
  for (const item of value) {
    if (!isRecord(item) || typeof item.id !== "string") continue
    blocks.push({ id: item.id, props: readProps(item.props) })
  }
  return blocks
}

function readRegistryFile(): ParsedRegistry | undefined {
  try {
    const parsed: unknown = JSON.parse(readRepoFile("public/registry.json"))
    if (!isRecord(parsed)) return undefined
    return {
      components: readComponents(parsed.components),
      blocks: readBlocks(parsed.blocks),
    }
  } catch {
    return undefined
  }
}

function readRegistryComponentSchema(id: string): {
  callable: boolean
  props: RegistryPropEntry[]
  variants: Record<string, string[]>
  defaultVariants: Record<string, string>
} {
  const found = readRegistryFile()?.components.find((item) => item.id === id)
  if (!found) {
    return { callable: false, props: [], variants: {}, defaultVariants: {} }
  }
  return {
    callable: found.callable,
    props: found.props,
    variants: found.variants,
    defaultVariants: found.defaultVariants,
  }
}

function readRegistryBlockProps(id: string): RegistryPropEntry[] {
  return readRegistryFile()?.blocks.find((item) => item.id === id)?.props ?? []
}

function readSourceFile(relativePath: string, fallback: string): string {
  try {
    return readRepoFile(relativePath)
  } catch {
    return fallback
  }
}

function getLineNumber(source: string, index: number): number {
  return source.slice(0, index).split("\n").length
}

export function listComponents(options: ListComponentsOptions = {}): ComponentListResult {
  const { category, recipeType } = options
  const filtered = COMPONENT_REGISTRY.filter((item) => {
    if (category && item.category !== category) return false
    if (recipeType && item.recipeType !== recipeType) return false
    return true
  })
  const components = filtered.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    engine: item.engine,
    recipeType: item.recipeType,
    partsCount: item.parts.length,
    summary: item.summary,
  }))
  return { total: components.length, components }
}

export function getComponent(id: string): CatalogLookup<ComponentDetail> {
  const needle = id.toLowerCase()
  const entry = COMPONENT_REGISTRY.find(
    (item) => item.id === needle || item.name.toLowerCase() === needle,
  )
  if (!entry) {
    return {
      ok: false,
      error: "not_found",
      message: `Component "${id}" not found. Call list_components to inspect all ${COMPONENT_REGISTRY.length} available IDs.`,
    }
  }

  const schema = readRegistryComponentSchema(entry.id)
  return {
    ok: true,
    data: {
      ...entry,
      importStatement: `import { ${entry.name} } from 'forgekit-ui';`,
      callable: schema.callable,
      props: schema.props,
      variants: schema.variants,
      defaultVariants: schema.defaultVariants,
      source: readSourceFile(
        `src/shared/ui/${entry.id}/${entry.id}.tsx`,
        "// Source file unavailable",
      ),
    },
  }
}

export function searchComponents(query: string): ComponentSearchResult {
  const q = query.trim().toLowerCase()
  const matches = COMPONENT_REGISTRY.filter(
    (item) =>
      item.id.includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.engine.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.parts.some((part) => part.toLowerCase().includes(q)),
  ).map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    engine: item.engine,
    summary: item.summary,
  }))
  return { query, count: matches.length, matches }
}

export function listBlocks(options: ListBlocksOptions = {}): BlockListResult {
  const { category } = options
  const blocks = category
    ? BLOCK_REGISTRY.filter((block) => block.category === category)
    : BLOCK_REGISTRY
  return { total: blocks.length, blocks }
}

export function getBlock(id: string): CatalogLookup<BlockDetail> {
  const needle = id.toLowerCase()
  const entry = BLOCK_REGISTRY.find(
    (block) => block.id === needle || block.name.toLowerCase() === needle,
  )
  if (!entry) {
    return {
      ok: false,
      error: "not_found",
      message: `Block "${id}" not found. Call list_blocks to inspect all ${BLOCK_REGISTRY.length} available blocks.`,
    }
  }

  return {
    ok: true,
    data: {
      ...entry,
      importStatement: `import { ${entry.name} } from 'forgekit-ui/blocks';`,
      cliCommand: `npx forgekit-ui add ${entry.id}`,
      props: readRegistryBlockProps(entry.id),
      source: readSourceFile(
        `src/shared/blocks/${entry.id}/${entry.id}.tsx`,
        "// Block source file unavailable",
      ),
    },
  }
}

export function getTokens(): TokenCatalog {
  return {
    themes: ["obsidian", "light"],
    semanticColors: SEMANTIC_COLOR_TOKENS,
    typography: TYPOGRAPHY_SCALE,
  }
}

export function validateSnippet(code: string): SnippetValidationResult {
  const issues: ValidationIssue[] = []

  // 1. Zero inline styles rule
  const stylePropRe = /\bstyle\s*=\s*\{/g
  let match = stylePropRe.exec(code)
  while (match !== null) {
    issues.push({
      rule: "zero-inline-styles",
      severity: "error",
      line: getLineNumber(code, match.index),
      message: "Inline `style={...}` props are forbidden by NoInlineStyle<P> and Oxlint.",
      fix: "Move styles into a Panda CSS `css({ ... })` class and pass `className={...}` instead.",
    })
    match = stylePropRe.exec(code)
  }

  // 2. Forbid dangerouslySetInnerHTML
  const rawHtmlRe = /\bdangerouslySetInnerHTML\b/g
  match = rawHtmlRe.exec(code)
  while (match !== null) {
    issues.push({
      rule: "no-raw-html",
      severity: "error",
      line: getLineNumber(code, match.index),
      message: "Avoid dangerouslySetInnerHTML in ForgeKit UI components.",
      fix: "Render structured JSX elements using safe React bindings.",
    })
    match = rawHtmlRe.exec(code)
  }

  // 3. Validate named imports from forgekit-ui or local shared/ui
  const normalizedImportRe =
    /import\s*\{([^}]+)\}\s*from\s*['"]((?:@forgekit\/ui|forgekit-ui)(?:\/blocks)?|(?:\.\.?\/)+(?:shared\/)?ui)['"]/g
  match = normalizedImportRe.exec(code)
  while (match !== null) {
    const specifierList = match[1] ?? ""
    const sourceModule = match[2] ?? ""
    const line = getLineNumber(code, match.index)
    const items = specifierList
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)

    for (const rawItem of items) {
      if (rawItem.startsWith("type ")) continue
      const importedName = rawItem.split(/\s+as\s+/)[0]?.trim() ?? ""
      if (!importedName) continue
      if (importedName.endsWith("Recipe") || importedName.endsWith("Props")) continue

      const isKnown =
        COMPONENT_NAME_SET.has(importedName) ||
        BLOCK_NAME_SET.has(importedName) ||
        KNOWN_HELPER_EXPORTS.has(importedName)

      if (!isKnown) {
        issues.push({
          rule: "valid-forgekit-imports",
          severity: "error",
          line,
          message: `"${importedName}" is not an exported component or block in "${sourceModule}".`,
          fix: "Call list_components or search_components to find the exact ForgeKit export name.",
        })
      }
    }
    match = normalizedImportRe.exec(code)
  }

  // 4. Compound component anatomy checks (only for components without a callable root API)
  for (const [componentName, parts] of COMPOUND_COMPONENTS.entries()) {
    const entry = COMPONENT_REGISTRY.find((item) => item.name === componentName)
    if (entry) {
      const schema = readRegistryComponentSchema(entry.id)
      if (schema.callable) continue
    }
    const bareTagRe = new RegExp(`<${componentName}(?=[\\s/>])`, "g")
    let bareMatch = bareTagRe.exec(code)
    while (bareMatch !== null) {
      const hasLine = parts.includes("Line")
      const hint =
        componentName === "Separator" && hasLine
          ? "<Separator.Root><Separator.Line /></Separator.Root>"
          : `<${componentName}.Root>...</${componentName}.Root>`
      issues.push({
        rule: "compound-anatomy",
        severity: "error",
        line: getLineNumber(code, bareMatch.index),
        message: `<${componentName}> requires composing its slot parts.`,
        fix: `Compose using ${hint} (available parts: ${parts.join(", ")}).`,
      })
      bareMatch = bareTagRe.exec(code)
    }
  }

  // 5. Raw hex colors instead of semantic tokens
  const hexColorRe = /['"]#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})['"]/g
  match = hexColorRe.exec(code)
  while (match !== null) {
    issues.push({
      rule: "semantic-tokens-only",
      severity: "warning",
      line: getLineNumber(code, match.index),
      message: `Hardcoded hex color ${match[0]} breaks Obsidian Dark / Alabaster Light automatic theming.`,
      fix: "Replace with a semantic token such as bg.panel, fg.strong, border.default, or accent.default (call get_tokens).",
    })
    match = hexColorRe.exec(code)
  }

  // 6. Tailwind utility strings on className="..."
  const tailwindRe =
    /className\s*=\s*["'][^"']*\b(?:bg-(?:slate|gray|zinc|neutral|stone|emerald|blue|red)-\d{2,3}|text-(?:slate|gray|zinc|neutral|stone|white|black)|px-\d|py-\d|rounded-(?:md|lg|xl|full))\b[^"']*["']/g
  match = tailwindRe.exec(code)
  while (match !== null) {
    issues.push({
      rule: "panda-css-only",
      severity: "warning",
      line: getLineNumber(code, match.index),
      message: "Detected literal Tailwind utility classes on className.",
      fix: "Use Panda CSS v2 `css({ ... })` with ForgeKit semantic tokens instead of Tailwind utility strings.",
    })
    match = tailwindRe.exec(code)
  }

  const errorCount = issues.filter((issue) => issue.severity === "error").length
  const warningCount = issues.filter((issue) => issue.severity === "warning").length

  return {
    valid: errorCount === 0,
    errorCount,
    warningCount,
    issues,
  }
}

export const validateForgeKitSnippet = validateSnippet
