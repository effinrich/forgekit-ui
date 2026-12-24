import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseSync } from "oxc-parser"
import {
  auditAndRepairMode,
  deriveCompanionMode,
  isDarkHex,
  makeToken,
  matchCssVarToSlot,
  normalizeHex,
  relativeLuminanceFromHex,
  rgbaSubtleString,
  shiftLightness
} from "./color.ts"
import {
  BrandSpecSchema,
  type BrandSpec,
  type ComponentGap,
  type ComponentMatch,
  type ContrastAuditEntry,
  type GapClassification,
  type InventoryReport,
  type ModeTokens,
  type SemanticSlot
} from "./schema.ts"

interface RegistryItem {
  id: string
  name: string
  category?: string
}

interface RegistryFile {
  components: RegistryItem[]
  blocks: RegistryItem[]
}

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "dist-lib",
  "build",
  ".next",
  ".nuxt",
  ".turbo",
  ".nx",
  "coverage",
  "storybook-static",
  "styled-system",
  "public",
  ".cache"
])

const KNOWN_UI_LIBRARIES: ReadonlyArray<{ prefix: string; label: string }> = [
  { prefix: "@mui/material", label: "MUI (@mui/material)" },
  { prefix: "@mui/lab", label: "MUI Lab (@mui/lab)" },
  { prefix: "@mui/x-data-grid", label: "MUI X Data Grid" },
  { prefix: "@mui/x-date-pickers", label: "MUI X Date Pickers" },
  { prefix: "@chakra-ui/react", label: "Chakra UI" },
  { prefix: "@mantine/core", label: "Mantine" },
  { prefix: "@radix-ui/react-", label: "Radix UI" },
  { prefix: "@headlessui/react", label: "Headless UI" },
  { prefix: "@ark-ui/react", label: "Ark UI" },
  { prefix: "antd", label: "Ant Design" },
  { prefix: "@nextui-org/", label: "NextUI" },
  { prefix: "@heroui/", label: "HeroUI" }
]

/** Maps external library component names (normalized lowercase) to ForgeKit registry IDs. */
const EXTERNAL_COMPONENT_MAP: Readonly<Record<string, { id: string; note: string }>> = {
  button: { id: "button", note: "Map variant/size props to ForgeKit Button recipe variants." },
  iconbutton: { id: "icon-button", note: "Replace with ForgeKit IconButton + aria-label." },
  loadingbutton: { id: "button", note: "Use ForgeKit Button with loading/disabled state + Spinner." },
  textfield: { id: "field", note: "Compose ForgeKit Field.Root + Field.Label + Input." },
  input: { id: "input", note: "Replace with ForgeKit Input." },
  outlinedinput: { id: "input", note: "Replace with ForgeKit Input." },
  textarea: { id: "textarea", note: "Replace with ForgeKit Textarea." },
  textareaautosize: { id: "textarea", note: "Replace with ForgeKit Textarea." },
  checkbox: { id: "checkbox", note: "Replace with ForgeKit Checkbox (Ark UI v5)." },
  switch: { id: "switch", note: "Replace with ForgeKit Switch (Ark UI v5)." },
  radio: { id: "radio-group", note: "Use ForgeKit RadioGroup.Root / Item." },
  radiogroup: { id: "radio-group", note: "Replace with ForgeKit RadioGroup." },
  select: { id: "select", note: "Use ForgeKit Select + createSelectCollection." },
  autocomplete: { id: "combobox", note: "Use ForgeKit Combobox + createComboboxCollection." },
  combobox: { id: "combobox", note: "Replace with ForgeKit Combobox." },
  slider: { id: "slider", note: "Replace with ForgeKit Slider." },
  rating: { id: "rating-group", note: "Replace with ForgeKit RatingGroup." },
  dialog: { id: "dialog", note: "Replace with ForgeKit Dialog compound parts." },
  modal: { id: "dialog", note: "Replace with ForgeKit Dialog compound parts." },
  alertdialog: { id: "alert-dialog", note: "Replace with ForgeKit AlertDialog." },
  drawer: { id: "drawer", note: "Replace with ForgeKit Drawer." },
  sheet: { id: "drawer", note: "Replace shadcn Sheet with ForgeKit Drawer." },
  popover: { id: "popover", note: "Replace with ForgeKit Popover." },
  tooltip: { id: "tooltip", note: "Replace with ForgeKit Tooltip." },
  hovercard: { id: "hover-card", note: "Replace with ForgeKit HoverCard." },
  menu: { id: "menu", note: "Replace with ForgeKit Menu." },
  dropdownmenu: { id: "menu", note: "Replace DropdownMenu with ForgeKit Menu." },
  contextmenu: { id: "context-menu", note: "Replace with ForgeKit ContextMenu." },
  tabs: { id: "tabs", note: "Replace with ForgeKit Tabs." },
  accordion: { id: "accordion", note: "Replace with ForgeKit Accordion." },
  collapsible: { id: "collapsible", note: "Replace with ForgeKit Collapsible." },
  breadcrumbs: { id: "breadcrumb", note: "Replace with ForgeKit Breadcrumb." },
  breadcrumb: { id: "breadcrumb", note: "Replace with ForgeKit Breadcrumb." },
  pagination: { id: "pagination", note: "Replace with ForgeKit Pagination." },
  stepper: { id: "steps", note: "Replace Stepper with ForgeKit Steps." },
  steps: { id: "steps", note: "Replace with ForgeKit Steps." },
  alert: { id: "alert", note: "Replace with ForgeKit Alert." },
  snackbar: { id: "toast", note: "Replace Snackbar with ForgeKit Toaster + createToaster." },
  toast: { id: "toast", note: "Replace with ForgeKit Toaster + createToaster." },
  toaster: { id: "toast", note: "Replace with ForgeKit Toaster + createToaster." },
  badge: { id: "badge", note: "Replace with ForgeKit Badge." },
  chip: { id: "tag", note: "Replace Chip with ForgeKit Tag." },
  tag: { id: "tag", note: "Replace with ForgeKit Tag." },
  avatar: { id: "avatar", note: "Replace with ForgeKit Avatar." },
  card: { id: "card", note: "Replace with ForgeKit Card." },
  paper: { id: "card", note: "Map surface Paper container to ForgeKit Card." },
  divider: { id: "separator", note: "Replace Divider with ForgeKit Separator." },
  separator: { id: "separator", note: "Replace with ForgeKit Separator." },
  skeleton: { id: "skeleton", note: "Replace with ForgeKit Skeleton." },
  circularprogress: { id: "spinner", note: "Replace CircularProgress with ForgeKit Spinner." },
  spinner: { id: "spinner", note: "Replace with ForgeKit Spinner." },
  linearprogress: { id: "progress", note: "Replace LinearProgress with ForgeKit Progress." },
  progress: { id: "progress", note: "Replace with ForgeKit Progress." },
  table: { id: "table", note: "Replace with ForgeKit Table." },
  datagrid: { id: "data-table", note: "Replace DataGrid with ForgeKit DataTable." },
  datatable: { id: "data-table", note: "Replace with ForgeKit DataTable." },
  datepicker: { id: "date-picker", note: "Replace with ForgeKit DatePicker." },
  colorpicker: { id: "color-picker", note: "Replace with ForgeKit ColorPicker." },
  fileupload: { id: "file-upload", note: "Replace with ForgeKit FileUpload." },
  dropzone: { id: "file-upload", note: "Replace Dropzone with ForgeKit FileUpload." },
  numberinput: { id: "number-input", note: "Replace with ForgeKit NumberInput." },
  pininput: { id: "pin-input", note: "Replace with ForgeKit PinInput." },
  inputotp: { id: "pin-input", note: "Replace InputOTP with ForgeKit PinInput." },
  segmentedcontrol: { id: "segment-group", note: "Replace SegmentedControl with ForgeKit SegmentGroup." },
  togglegroup: { id: "toggle-group", note: "Replace with ForgeKit ToggleGroup." },
  toggle: { id: "toggle", note: "Replace with ForgeKit Toggle." },
  command: { id: "command-palette", note: "Replace Command with ForgeKit CommandPalette." },
  commanddialog: { id: "command-palette", note: "Replace CommandDialog with ForgeKit CommandPalette." },
  scrollarea: { id: "scroll-area", note: "Replace with ForgeKit ScrollArea." },
  splitter: { id: "splitter", note: "Replace with ForgeKit Splitter." },
  carousel: { id: "carousel", note: "Replace with ForgeKit Carousel." },
  timeline: { id: "timeline", note: "Replace with ForgeKit Timeline." },
  treeview: { id: "tree-view", note: "Replace with ForgeKit TreeView." },
  kbd: { id: "kbd", note: "Replace with ForgeKit Kbd." },
  code: { id: "code-block", note: "Replace with ForgeKit CodeBlock." },
  stat: { id: "stat", note: "Replace with ForgeKit Stat." },
  banner: { id: "banner", note: "Replace with ForgeKit Banner." }
}

const DOMAIN_SPECIFIC_PATTERN =
  /(page|screen|view|layout|route|dashboard|checkout|billing|account|profile|settings|login|signup|signin|auth|onboarding|navbar|topbar|header|footer|hero|landing|pricing|cart|order|invoice|customer|tenant|workspace|org|admin|app)$/i

const REUSABLE_BLOCK_PATTERN =
  /(table|grid|board|feed|wizard|form|panel|bar|toolbar|sidebar|shell|modal|drawer|gallery|picker|editor|viewer|chart|calendar|scheduler|timeline|inbox|chat|composer)$/i

const ARK_PRIMITIVE_HINTS: ReadonlyArray<{ pattern: RegExp; primitive: string }> = [
  { pattern: /(time|clock|duration)/i, primitive: "@ark-ui/react/date-picker" },
  { pattern: /(tag|chip|token|multi).*input/i, primitive: "@ark-ui/react/tags-input" },
  { pattern: /(otp|code|pin).*input/i, primitive: "@ark-ui/react/pin-input" },
  { pattern: /(split|pane|resize)/i, primitive: "@ark-ui/react/splitter" },
  { pattern: /(tree|outline|hierarchy)/i, primitive: "@ark-ui/react/tree-view" },
  { pattern: /(menu|command|action)/i, primitive: "@ark-ui/react/menu" },
  { pattern: /(tour|walkthrough|coachmark)/i, primitive: "@ark-ui/react/tour" },
  { pattern: /(signature|draw|pad)/i, primitive: "@ark-ui/react/signature-pad" }
]

function loadForgekitRegistry(): {
  componentByNorm: Map<string, RegistryItem>
  blockByNorm: Map<string, RegistryItem>
} {
  const thisDir = path.dirname(fileURLToPath(import.meta.url))
  const pkgRoot = path.resolve(thisDir, "../..")
  const registryPath = path.join(pkgRoot, "public/registry.json")
  const raw = JSON.parse(readFileSync(registryPath, "utf8")) as RegistryFile

  const componentByNorm = new Map<string, RegistryItem>()
  const blockByNorm = new Map<string, RegistryItem>()

  for (const item of raw.components) {
    componentByNorm.set(normalizeIdentifier(item.id), item)
    componentByNorm.set(normalizeIdentifier(item.name), item)
  }
  for (const block of raw.blocks) {
    blockByNorm.set(normalizeIdentifier(block.id), block)
    blockByNorm.set(normalizeIdentifier(block.name), block)
  }

  return { componentByNorm, blockByNorm }
}

function normalizeIdentifier(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]/g, "")
}

function toKebabId(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
}

function walkRepoFiles(rootDir: string, maxFiles = 2000): string[] {
  const files: string[] = []
  const stack: string[] = [rootDir]

  while (stack.length > 0 && files.length < maxFiles) {
    const current = stack.pop()
    if (!current) continue
    let entries
    try {
      entries = readdirSync(current, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith(".")) {
          stack.push(path.join(current, entry.name))
        }
      } else if (entry.isFile()) {
        files.push(path.join(current, entry.name))
        if (files.length >= maxFiles) break
      }
    }
  }

  return files.sort()
}

interface RawExtractedTokens {
  darkVars: Map<string, { hex: string; sourceVar: string; file: string; confidence: number }>
  lightVars: Map<string, { hex: string; sourceVar: string; file: string; confidence: number }>
  customerAliases: Record<string, SemanticSlot>
  fonts: Partial<{ display: string; heading: string; sans: string; mono: string }>
  radii: number[]
  shadows: Record<string, string>
  sawExplicitDark: boolean
  sawExplicitLight: boolean
}

function recordCandidate(
  bucket: Map<string, { hex: string; sourceVar: string; file: string; confidence: number }>,
  slot: SemanticSlot,
  hex: string,
  sourceVar: string,
  file: string,
  confidence: number
): void {
  const existing = bucket.get(slot)
  if (!existing || confidence >= existing.confidence) {
    bucket.set(slot, { hex, sourceVar, file, confidence })
  }
}

function extractCssTokensFromSource(
  source: string,
  relPath: string,
  acc: RawExtractedTokens
): void {
  const blockRe = /([^{}]+)\{([^{}]+)\}/g
  let match: RegExpExecArray | null
  while ((match = blockRe.exec(source)) !== null) {
    const selector = match[1].trim()
    const body = match[2]
    const isDarkSelector =
      /\.dark\b|\[data-theme=["']?(?:dark|obsidian)["']?\]|prefers-color-scheme:\s*dark/i.test(
        selector
      )
    const isLightSelector =
      /\.light\b|\[data-theme=["']?light["']?\]|prefers-color-scheme:\s*light/i.test(selector)
    const isRootSelector = /:root\b|@theme\b/i.test(selector)

    if (!isDarkSelector && !isLightSelector && !isRootSelector) continue
    if (isDarkSelector) acc.sawExplicitDark = true
    if (isLightSelector) acc.sawExplicitLight = true

    const declRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g
    let decl: RegExpExecArray | null
    while ((decl = declRe.exec(body)) !== null) {
      const varName = decl[1].trim()
      const rawValue = decl[2].trim()

      // Font family vars
      if (/font[-_]?(mono|code)/i.test(varName)) {
        acc.fonts.mono = rawValue
        continue
      }
      if (/font[-_]?(display|heading)/i.test(varName)) {
        acc.fonts.display = rawValue
        acc.fonts.heading = rawValue
        continue
      }
      if (/font[-_]?(sans|body)/i.test(varName)) {
        acc.fonts.sans = rawValue
        continue
      }

      // Radius vars
      if (/radius/i.test(varName)) {
        const pxMatch = /([0-9]+(?:\.[0-9]+)?)px/.exec(rawValue)
        const remMatch = /([0-9]+(?:\.[0-9]+)?)rem/.exec(rawValue)
        if (pxMatch) acc.radii.push(Number.parseFloat(pxMatch[1]))
        else if (remMatch) acc.radii.push(Number.parseFloat(remMatch[1]) * 16)
        continue
      }

      const slotMatch = matchCssVarToSlot(varName)
      if (!slotMatch) continue

      // Handle bare HSL triplets common in shadcn (`222.2 84% 4.9%`)
      const maybeHslTriplet = /^([0-9.]+)\s+([0-9.]+%)\s+([0-9.]+%)$/.exec(rawValue)
      const normalizedValue = maybeHslTriplet
        ? `hsl(${maybeHslTriplet[1]} ${maybeHslTriplet[2]} ${maybeHslTriplet[3]})`
        : rawValue
      const hex = normalizeHex(normalizedValue)
      if (!hex) continue

      acc.customerAliases[varName] = slotMatch.slot
      if (isDarkSelector) {
        recordCandidate(acc.darkVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence)
      } else if (isLightSelector) {
        recordCandidate(acc.lightVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence)
      } else {
        // :root or @theme — route by inferred brightness if canvas, otherwise place in both buckets conservatively
        if (slotMatch.slot === "bg.canvas") {
          if (isDarkHex(hex)) {
            acc.sawExplicitDark = true
            recordCandidate(acc.darkVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence)
          } else {
            acc.sawExplicitLight = true
            recordCandidate(acc.lightVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence)
          }
        } else {
          recordCandidate(acc.darkVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence - 0.05)
          recordCandidate(acc.lightVars, slotMatch.slot, hex, varName, relPath, slotMatch.confidence - 0.05)
        }
      }
    }
  }
}

function extractJsThemeTokens(source: string, relPath: string, acc: RawExtractedTokens): void {
  const isDarkThemeFile = /mode\s*:\s*["']dark["']/i.test(source)
  const isLightThemeFile = /mode\s*:\s*["']light["']/i.test(source)
  if (isDarkThemeFile) acc.sawExplicitDark = true
  if (isLightThemeFile) acc.sawExplicitLight = true

  const targetBuckets = isDarkThemeFile
    ? [acc.darkVars]
    : isLightThemeFile
      ? [acc.lightVars]
      : [acc.darkVars, acc.lightVars]

  const keyPatterns: ReadonlyArray<{ re: RegExp; slot: SemanticSlot; alias: string; confidence: number }> = [
    { re: /primary\s*:\s*\{[^}]*?(?:main|DEFAULT|500|600)\s*:\s*["']([^"']+)["']/s, slot: "accent.default", alias: "theme.primary", confidence: 0.92 },
    { re: /accent\s*:\s*\{[^}]*?(?:main|DEFAULT|500|600)\s*:\s*["']([^"']+)["']/s, slot: "accent.default", alias: "theme.accent", confidence: 0.92 },
    { re: /brand\s*:\s*\{[^}]*?(?:main|DEFAULT|500|600)\s*:\s*["']([^"']+)["']/s, slot: "accent.default", alias: "theme.brand", confidence: 0.92 },
    { re: /(?:primary|accent|brand)\s*:\s*["'](#[0-9a-fA-F]{3,8})["']/i, slot: "accent.default", alias: "theme.primary", confidence: 0.9 },
    { re: /background\s*:\s*\{[^}]*?(?:default|canvas)\s*:\s*["']([^"']+)["']/s, slot: "bg.canvas", alias: "theme.background.default", confidence: 0.9 },
    { re: /background\s*:\s*\{[^}]*?(?:paper|panel|card)\s*:\s*["']([^"']+)["']/s, slot: "bg.panel", alias: "theme.background.paper", confidence: 0.9 },
    { re: /text\s*:\s*\{[^}]*?primary\s*:\s*["']([^"']+)["']/s, slot: "fg.default", alias: "theme.text.primary", confidence: 0.9 },
    { re: /text\s*:\s*\{[^}]*?secondary\s*:\s*["']([^"']+)["']/s, slot: "fg.muted", alias: "theme.text.secondary", confidence: 0.88 },
    { re: /divider\s*:\s*["']([^"']+)["']/, slot: "border.default", alias: "theme.divider", confidence: 0.88 }
  ]

  for (const kp of keyPatterns) {
    const m = kp.re.exec(source)
    if (!m) continue
    const hex = normalizeHex(m[1])
    if (!hex) continue
    if (kp.slot === "bg.canvas") {
      if (isDarkHex(hex)) {
        acc.sawExplicitDark = true
        recordCandidate(acc.darkVars, kp.slot, hex, kp.alias, relPath, kp.confidence)
      } else {
        acc.sawExplicitLight = true
        recordCandidate(acc.lightVars, kp.slot, hex, kp.alias, relPath, kp.confidence)
      }
    } else {
      for (const bucket of targetBuckets) {
        recordCandidate(bucket, kp.slot, hex, kp.alias, relPath, kp.confidence)
      }
    }
  }

  const radiusMatch = /borderRadius\s*:\s*(?:["']([0-9.]+)px["']|([0-9.]+))/.exec(source)
  if (radiusMatch) {
    const val = Number.parseFloat(radiusMatch[1] ?? radiusMatch[2])
    if (Number.isFinite(val)) acc.radii.push(val)
  }

  const fontMatch = /fontFamily\s*:\s*["']([^"']+)["']/.exec(source)
  if (fontMatch && !acc.fonts.sans) {
    acc.fonts.sans = fontMatch[1]
  }
}

function buildModeFromBucket(
  bucket: ReadonlyMap<string, { hex: string; sourceVar: string; file: string; confidence: number }>,
  kind: "dark" | "light"
): ModeTokens {
  const defaults =
    kind === "dark"
      ? {
          "bg.canvas": "#090C10",
          "bg.panel": "#11161D",
          "bg.subtle": "#161D26",
          "bg.muted": "#1C2430",
          "fg.strong": "#F0F6FC",
          "fg.default": "#E6EDF3",
          "fg.muted": "#8B949E",
          "fg.subtle": "#738190",
          "border.subtle": "#1C2430",
          "border.default": "#222B36",
          "border.strong": "#303C4B",
          "accent.default": "#10B981",
          "accent.hover": "#34D399",
          "accent.subtle": "#10B981",
          "accent.fg": "#06130E"
        }
      : {
          "bg.canvas": "#F8FAFC",
          "bg.panel": "#FFFFFF",
          "bg.subtle": "#F1F5F9",
          "bg.muted": "#E2E8F0",
          "fg.strong": "#090C10",
          "fg.default": "#0F172A",
          "fg.muted": "#334155",
          "fg.subtle": "#475569",
          "border.subtle": "#E2E8F0",
          "border.default": "#CBD5E1",
          "border.strong": "#94A3B8",
          "accent.default": "#047857",
          "accent.hover": "#065F46",
          "accent.subtle": "#047857",
          "accent.fg": "#FFFFFF"
        }

  const pick = (slot: SemanticSlot, fallbackHex: string) => {
    const hit = bucket.get(slot)
    if (hit) {
      return makeToken(slot, hit.hex, {
        sourceVar: hit.sourceVar,
        selector: hit.file,
        confidence: hit.confidence
      })
    }
    return makeToken(slot, fallbackHex, { confidence: 0.5 })
  }

  const accentDefault = pick("accent.default", defaults["accent.default"])
  const accentHoverFallback =
    kind === "dark"
      ? shiftLightness(accentDefault.resolvedHex, 0.08, 0.95)
      : shiftLightness(accentDefault.resolvedHex, -0.07, 1)
  const accentFgFallback =
    relativeLuminanceFromHex(accentDefault.resolvedHex) > 0.35 ? "#090C10" : "#FFFFFF"

  const accentHover = pick("accent.hover", accentHoverFallback)
  const accentFg = pick("accent.fg", accentFgFallback)

  return {
    "bg.canvas": pick("bg.canvas", defaults["bg.canvas"]),
    "bg.panel": pick("bg.panel", defaults["bg.panel"]),
    "bg.subtle": pick("bg.subtle", defaults["bg.subtle"]),
    "bg.muted": pick("bg.muted", defaults["bg.muted"]),
    "fg.strong": pick("fg.strong", defaults["fg.strong"]),
    "fg.default": pick("fg.default", defaults["fg.default"]),
    "fg.muted": pick("fg.muted", defaults["fg.muted"]),
    "fg.subtle": pick("fg.subtle", defaults["fg.subtle"]),
    "border.subtle": pick("border.subtle", defaults["border.subtle"]),
    "border.default": pick("border.default", defaults["border.default"]),
    "border.strong": pick("border.strong", defaults["border.strong"]),
    "accent.default": accentDefault,
    "accent.hover": { ...accentHover, pseudoState: "hover" },
    "accent.subtle": makeToken("accent.subtle", accentDefault.resolvedHex, {
      cssValue: rgbaSubtleString(accentDefault.resolvedHex, kind === "dark" ? 0.15 : 0.1),
      confidence: accentDefault.confidence
    }),
    "accent.fg": accentFg
  }
}

function classifyGap(name: string, filePath: string): {
  classification: GapClassification
  upstreamEligible: boolean
  arkPrimitiveCandidate?: string
} {
  const lowerPath = filePath.toLowerCase()
  const inPagesOrFeatures = /\/(pages|routes|app|screens|views)\//.test(lowerPath)
  if (inPagesOrFeatures || DOMAIN_SPECIFIC_PATTERN.test(name)) {
    return { classification: "domain-specific", upstreamEligible: false }
  }

  const arkHint = ARK_PRIMITIVE_HINTS.find((h) => h.pattern.test(name))?.primitive
  if (REUSABLE_BLOCK_PATTERN.test(name) && !arkHint) {
    return {
      classification: "reusable-block",
      upstreamEligible: true
    }
  }

  return {
    classification: "reusable-primitive",
    upstreamEligible: true,
    ...(arkHint ? { arkPrimitiveCandidate: arkHint } : {})
  }
}

interface AstNodeLike {
  type?: string
  source?: { value?: string }
  specifiers?: Array<{
    type?: string
    imported?: { name?: string; value?: string }
    local?: { name?: string }
  }>
  declaration?: AstNodeLike
  declarations?: AstNodeLike[]
  id?: { name?: string }
  body?: { body?: AstNodeLike[] }
  key?: { name?: string }
  name?: string
}

function isAstNode(value: unknown): value is AstNodeLike {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function extractPropsFromAst(statements: unknown[]): string[] {
  const props: string[] = []
  for (const stmt of statements) {
    if (!isAstNode(stmt)) continue
    const decl = stmt.type === "ExportNamedDeclaration" ? stmt.declaration : stmt
    if (!isAstNode(decl)) continue
    if (decl.type === "TSInterfaceDeclaration" && /Props$/.test(decl.id?.name ?? "")) {
      const members = decl.body?.body ?? []
      for (const member of members) {
        if (isAstNode(member) && member.type === "TSPropertySignature" && member.key?.name) {
          props.push(member.key.name)
        }
      }
    }
  }
  return props
}

function extractExportedComponentNames(statements: unknown[]): string[] {
  const names: string[] = []
  for (const stmt of statements) {
    if (!isAstNode(stmt)) continue
    if (stmt.type === "ExportNamedDeclaration" && isAstNode(stmt.declaration)) {
      const decl = stmt.declaration
      if (decl.type === "FunctionDeclaration" && decl.id?.name && /^[A-Z]/.test(decl.id.name)) {
        names.push(decl.id.name)
      } else if (decl.type === "VariableDeclaration" && Array.isArray(decl.declarations)) {
        for (const v of decl.declarations) {
          if (isAstNode(v) && v.id?.name && /^[A-Z]/.test(v.id.name)) {
            names.push(v.id.name)
          }
        }
      }
    } else if (stmt.type === "ExportDefaultDeclaration" && isAstNode(stmt.declaration)) {
      if (stmt.declaration.id?.name && /^[A-Z]/.test(stmt.declaration.id.name)) {
        names.push(stmt.declaration.id.name)
      }
    }
  }
  return names
}

function deriveRadiusScale(samples: number[]): { xs: string; sm: string; md: string; lg: string } {
  const valid = samples.filter((v) => v >= 0 && v <= 40).sort((a, b) => a - b)
  if (valid.length === 0) {
    return { xs: "2px", sm: "4px", md: "6px", lg: "8px" }
  }
  const median = valid[Math.floor(valid.length / 2)]
  if (median <= 1) return { xs: "0px", sm: "0px", md: "0px", lg: "0px" }
  if (median <= 4) {
    return { xs: "2px", sm: "3px", md: `${Math.round(median)}px`, lg: `${Math.round(median + 2)}px` }
  }
  return {
    xs: `${Math.max(2, Math.round(median * 0.35))}px`,
    sm: `${Math.max(3, Math.round(median * 0.65))}px`,
    md: `${Math.round(median)}px`,
    lg: `${Math.round(median * 1.4)}px`
  }
}

export function extractBrandFromRepo(repoDirInput: string): {
  brandSpec: BrandSpec
  inventory: InventoryReport
  contrastAudit: ContrastAuditEntry[]
} {
  const repoRoot = path.resolve(repoDirInput)
  if (!existsSync(repoRoot) || !statSync(repoRoot).isDirectory()) {
    throw new Error(`Repository directory does not exist: ${repoRoot}`)
  }

  const { componentByNorm, blockByNorm } = loadForgekitRegistry()
  const files = walkRepoFiles(repoRoot)

  const detectedLibraries = new Set<string>()
  const pkgJsonPath = path.join(repoRoot, "package.json")
  if (existsSync(pkgJsonPath)) {
    try {
      const pkg = JSON.parse(readFileSync(pkgJsonPath, "utf8")) as {
        dependencies?: Record<string, string>
        devDependencies?: Record<string, string>
      }
      const allDeps = { ...pkg.dependencies, ...pkg.devDependencies }
      for (const depName of Object.keys(allDeps)) {
        if (depName === "tailwindcss") detectedLibraries.add("Tailwind CSS")
        if (depName === "@pandacss/dev") detectedLibraries.add("Panda CSS")
        for (const lib of KNOWN_UI_LIBRARIES) {
          if (depName === lib.prefix || depName.startsWith(lib.prefix)) {
            detectedLibraries.add(lib.label)
          }
        }
      }
    } catch {
      // Ignore malformed package.json
    }
  }
  if (existsSync(path.join(repoRoot, "components.json"))) {
    detectedLibraries.add("shadcn/ui")
  }

  const tokenAcc: RawExtractedTokens = {
    darkVars: new Map(),
    lightVars: new Map(),
    customerAliases: {},
    fonts: {},
    radii: [],
    shadows: {},
    sawExplicitDark: false,
    sawExplicitLight: false
  }

  const matchMap = new Map<string, ComponentMatch>()
  const gapMap = new Map<string, ComponentGap>()
  let filesScanned = 0

  const recordMatch = (
    sourceName: string,
    sourcePackage: string,
    forgekitId: string,
    forgekitKind: "component" | "block",
    relPath: string,
    migrationNotes: string
  ) => {
    const key = `${sourcePackage}::${sourceName}::${forgekitId}`
    const existing = matchMap.get(key)
    if (existing) {
      existing.occurrences += 1
      if (!existing.files.includes(relPath) && existing.files.length < 10) {
        existing.files.push(relPath)
      }
      return
    }
    matchMap.set(key, {
      sourceName,
      sourcePackage,
      forgekitId,
      forgekitKind,
      occurrences: 1,
      files: [relPath],
      migrationNotes
    })
  }

  for (const fullPath of files) {
    const relPath = path.relative(repoRoot, fullPath).replace(/\\/g, "/")
    const ext = path.extname(fullPath).toLowerCase()
    const baseName = path.basename(fullPath).toLowerCase()

    if (ext === ".css" || ext === ".scss") {
      filesScanned += 1
      try {
        extractCssTokensFromSource(readFileSync(fullPath, "utf8"), relPath, tokenAcc)
      } catch {
        // Ignore unreadable CSS
      }
      continue
    }

    if (
      ext === ".ts" ||
      ext === ".tsx" ||
      ext === ".js" ||
      ext === ".jsx" ||
      ext === ".mjs" ||
      ext === ".cjs"
    ) {
      filesScanned += 1
      let source: string
      try {
        source = readFileSync(fullPath, "utf8")
      } catch {
        continue
      }

      if (
        baseName.includes("tailwind.config") ||
        baseName.includes("theme") ||
        baseName.includes("preset") ||
        source.includes("createTheme(")
      ) {
        extractJsThemeTokens(source, relPath, tokenAcc)
      }

      // Skip test/story files for component inventory scanning
      if (/\.(test|spec|stories)\.[jt]sx?$/.test(baseName)) {
        continue
      }

      let parsed
      try {
        parsed = parseSync(fullPath, source)
      } catch {
        continue
      }

      const body = parsed.program.body as unknown[]

      // 1. Scan imports from external UI libraries & shadcn-style local UI folders
      for (const stmt of body) {
        if (!isAstNode(stmt) || stmt.type !== "ImportDeclaration") continue
        const modSpec = stmt.source?.value
        if (!modSpec) continue

        const knownLib = KNOWN_UI_LIBRARIES.find(
          (lib) => modSpec === lib.prefix || modSpec.startsWith(lib.prefix)
        )
        const isShadcnUiImport = /(?:^|\/)components\/ui\/([a-z0-9-]+)$/i.exec(modSpec)

        if (knownLib) {
          detectedLibraries.add(knownLib.label)
        } else if (isShadcnUiImport) {
          detectedLibraries.add("shadcn/ui")
        } else {
          continue
        }

        for (const spec of stmt.specifiers ?? []) {
          const importedName =
            spec.type === "ImportSpecifier"
              ? (spec.imported?.name ?? spec.imported?.value)
              : spec.local?.name
          if (!importedName || !/^[A-Z]/.test(importedName)) continue

          const norm = normalizeIdentifier(importedName)
          const mapped = EXTERNAL_COMPONENT_MAP[norm]
          const directComp = componentByNorm.get(norm)
          const directBlock = blockByNorm.get(norm)

          if (mapped) {
            recordMatch(importedName, modSpec, mapped.id, "component", relPath, mapped.note)
          } else if (directComp) {
            recordMatch(
              importedName,
              modSpec,
              directComp.id,
              "component",
              relPath,
              `Direct equivalent to ForgeKit "${directComp.name}".`
            )
          } else if (directBlock) {
            recordMatch(
              importedName,
              modSpec,
              directBlock.id,
              "block",
              relPath,
              `Direct equivalent to ForgeKit Block "${directBlock.name}".`
            )
          } else if (modSpec.startsWith("@radix-ui/react-")) {
            const radixPart = modSpec.slice("@radix-ui/react-".length)
            const radixNorm = normalizeIdentifier(radixPart)
            const radixComp = componentByNorm.get(radixNorm) ?? (EXTERNAL_COMPONENT_MAP[radixNorm] ? { id: EXTERNAL_COMPONENT_MAP[radixNorm].id, name: radixPart } : undefined)
            if (radixComp) {
              recordMatch(
                importedName,
                modSpec,
                radixComp.id,
                "component",
                relPath,
                `Replace Radix "${radixPart}" primitive with ForgeKit "${radixComp.id}".`
              )
            }
          }
        }
      }

      // 2. Scan local reusable components under components/ or ui/ for matched vs gap classification
      const isUiComponentFile =
        (ext === ".tsx" || ext === ".jsx") &&
        /(?:^|\/)(?:components|ui|primitives)\//i.test(relPath) &&
        !baseName.startsWith("index.")

      if (isUiComponentFile) {
        const exportedNames = extractExportedComponentNames(body)
        const observedProps = extractPropsFromAst(body)
        for (const compName of exportedNames) {
          const norm = normalizeIdentifier(compName)
          const mapped = EXTERNAL_COMPONENT_MAP[norm]
          const directComp = componentByNorm.get(norm)
          const directBlock = blockByNorm.get(norm)

          if (mapped) {
            recordMatch(compName, "local-ui", mapped.id, "component", relPath, mapped.note)
          } else if (directComp) {
            recordMatch(
              compName,
              "local-ui",
              directComp.id,
              "component",
              relPath,
              `Local "${compName}" maps directly to ForgeKit "${directComp.id}".`
            )
          } else if (directBlock) {
            recordMatch(
              compName,
              "local-ui",
              directBlock.id,
              "block",
              relPath,
              `Local "${compName}" maps directly to ForgeKit Block "${directBlock.id}".`
            )
          } else {
            const gapId = toKebabId(compName)
            if (!gapId) continue
            const existingGap = gapMap.get(gapId)
            if (existingGap) {
              if (existingGap.evidence.filePaths && !existingGap.evidence.filePaths.includes(relPath)) {
                existingGap.evidence.filePaths.push(relPath)
              }
            } else {
              const info = classifyGap(compName, relPath)
              gapMap.set(gapId, {
                id: gapId,
                detectedName: compName,
                classification: info.classification,
                evidence: {
                  filePaths: [relPath],
                  propsObserved: observedProps
                },
                ...(info.arkPrimitiveCandidate
                  ? { arkPrimitiveCandidate: info.arkPrimitiveCandidate }
                  : {}),
                upstreamEligible: info.upstreamEligible
              })
            }
          }
        }
      }
    }
  }

  const nativeModes: Array<"dark" | "light"> = []
  let darkTokens: ModeTokens
  let lightTokens: ModeTokens

  if (tokenAcc.sawExplicitDark && tokenAcc.sawExplicitLight) {
    nativeModes.push("dark", "light")
    darkTokens = buildModeFromBucket(tokenAcc.darkVars, "dark")
    lightTokens = buildModeFromBucket(tokenAcc.lightVars, "light")
  } else if (tokenAcc.sawExplicitLight && !tokenAcc.sawExplicitDark) {
    nativeModes.push("light")
    lightTokens = buildModeFromBucket(tokenAcc.lightVars, "light")
    darkTokens = deriveCompanionMode(lightTokens, "dark")
  } else {
    nativeModes.push("dark")
    darkTokens = buildModeFromBucket(tokenAcc.darkVars, "dark")
    lightTokens = deriveCompanionMode(darkTokens, "light")
  }

  const auditedDark = auditAndRepairMode(darkTokens, "dark")
  const auditedLight = auditAndRepairMode(lightTokens, "light")

  const brandSpec = BrandSpecSchema.parse({
    version: 1,
    source: {
      kind: "repo",
      value: repoRoot,
      capturedAt: new Date().toISOString(),
      nativeModes
    },
    modes: {
      dark: auditedDark.mode,
      light: auditedLight.mode
    },
    typography: {
      display:
        tokenAcc.fonts.display ??
        tokenAcc.fonts.sans ??
        "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      heading:
        tokenAcc.fonts.heading ??
        tokenAcc.fonts.display ??
        tokenAcc.fonts.sans ??
        "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      sans: tokenAcc.fonts.sans ?? "'Public Sans', ui-sans-serif, system-ui, sans-serif",
      mono: tokenAcc.fonts.mono ?? "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    },
    radii: deriveRadiusScale(tokenAcc.radii),
    shadows: tokenAcc.shadows,
    customerAliases: tokenAcc.customerAliases
  })

  const matched = Array.from(matchMap.values()).sort((a, b) => b.occurrences - a.occurrences)
  const gaps = Array.from(gapMap.values()).sort((a, b) => {
    if (a.upstreamEligible !== b.upstreamEligible) return a.upstreamEligible ? -1 : 1
    return a.detectedName.localeCompare(b.detectedName)
  })

  return {
    brandSpec,
    inventory: {
      detectedLibraries: Array.from(detectedLibraries).sort(),
      filesScanned,
      matched,
      gaps
    },
    contrastAudit: [...auditedDark.audit, ...auditedLight.audit]
  }
}
