import {
  ACCENT_PRESETS,
  DEFAULT_THEME_CONFIG,
  NEUTRAL_PRESETS,
  exportCssVariables,
  exportDtcgJson,
  exportPandaPresetTs
} from "../../shared/theme/theme-presets"
import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  ThemeBuilderConfig,
  TypographyPresetId
} from "../../shared/types/design-system"
import type {
  AdoptExtractResponseDto,
  BrandSpecDto,
  ContrastAuditEntryDto,
  DesignDeliverableId,
  ExtractedTokenDto,
  InventoryReportDto,
  MigrationManifestDto,
  MigrationWaveDto,
  ModeTokensDto,
  NearestPresetDto,
  SemanticSlot,
  TargetFrameworkId
} from "./types"

function normalizeHex(raw: string): string | null {
  const trimmed = raw.trim()
  const shortMatch = /^#([0-9a-f]{3})$/i.exec(trimmed)
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split("")
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase()
  }
  const fullMatch = /^#([0-9a-f]{6})$/i.exec(trimmed)
  if (fullMatch) {
    return `#${fullMatch[1].toUpperCase()}`
  }
  return null
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "")
  const num = Number.parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)))
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${[clampByte(r), clampByte(g), clampByte(b)]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex)
  const l2 = relativeLuminance(bgHex)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2))
}

function mixHex(a: string, b: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(a)
  const [r2, g2, b2] = hexToRgb(b)
  return rgbToHex(
    r1 + (r2 - r1) * weightB,
    g1 + (g2 - g1) * weightB,
    b1 + (b2 - b1) * weightB
  )
}

function colorDistance(a: string, b: string): number {
  const [r1, g1, b1] = hexToRgb(a)
  const [r2, g2, b2] = hexToRgb(b)
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2)
}

function repairContrast(
  fgHex: string,
  bgHex: string,
  minRatio: number
): { hex: string; repaired: boolean } {
  if (computeContrastRatio(fgHex, bgHex) >= minRatio) {
    return { hex: fgHex, repaired: false }
  }
  const bgLum = relativeLuminance(bgHex)
  const target = bgLum < 0.35 ? "#FFFFFF" : "#090C10"
  for (let step = 1; step <= 20; step += 1) {
    const candidate = mixHex(fgHex, target, step / 20)
    if (computeContrastRatio(candidate, bgHex) >= minRatio) {
      return { hex: candidate, repaired: true }
    }
  }
  return { hex: target, repaired: true }
}

function approximateOklch(hex: string): [number, number, number] {
  const lum = relativeLuminance(hex)
  const [r, g, b] = hexToRgb(hex)
  const max = Math.max(r, g, b) / 255
  const min = Math.min(r, g, b) / 255
  const chroma = Number(((max - min) * 0.3).toFixed(3))
  let hue = 0
  if (max !== min) {
    const d = max - min
    if (max === r / 255) hue = ((g / 255 - b / 255) / d + (g < b ? 6 : 0)) * 60
    else if (max === g / 255) hue = ((b / 255 - r / 255) / d + 2) * 60
    else hue = ((r / 255 - g / 255) / d + 4) * 60
  }
  return [Number(Math.cbrt(Math.max(0, lum)).toFixed(3)), chroma, Number(hue.toFixed(1))]
}

function makeToken(
  slot: SemanticSlot,
  hex: string,
  options: { sourceVar?: string; cssValue?: string; confidence?: number; wcagRepaired?: boolean } = {}
): ExtractedTokenDto {
  return {
    slot,
    resolvedHex: hex,
    cssValue: options.cssValue,
    oklch: approximateOklch(hex),
    sourceVar: options.sourceVar,
    confidence: options.confidence ?? 0.85,
    wcagRepaired: options.wcagRepaired ?? false
  }
}

export function nearestPresetFromBrandSpec(spec: BrandSpecDto): NearestPresetDto {
  const canvasHex = spec.modes.dark["bg.canvas"].resolvedHex
  let bestNeutral: NeutralPresetId = "obsidian"
  let minNeutralDist = Number.POSITIVE_INFINITY
  for (const preset of NEUTRAL_PRESETS) {
    const dist = colorDistance(canvasHex, preset.dark.canvas)
    if (dist < minNeutralDist) {
      minNeutralDist = dist
      bestNeutral = preset.id
    }
  }

  const accentHex = spec.modes.dark["accent.default"].resolvedHex
  let bestAccent: AccentPresetId = "custom"
  let minAccentDist = Number.POSITIVE_INFINITY
  for (const preset of ACCENT_PRESETS) {
    const dist = colorDistance(accentHex, preset.dark.default)
    if (dist < minAccentDist) {
      minAccentDist = dist
      if (dist <= 38) {
        bestAccent = preset.id
      }
    }
  }

  const mdPx = Number.parseFloat(spec.radii.md)
  let radius: RadiusScaleId = "md"
  if (Number.isFinite(mdPx)) {
    if (mdPx <= 1) radius = "none"
    else if (mdPx <= 4) radius = "sm"
    else if (mdPx <= 7) radius = "md"
    else radius = "lg"
  }

  const displayFont = spec.typography.display.toLowerCase()
  let typography: TypographyPresetId = "obsidian"
  if (displayFont.includes("bricolage") || displayFont.includes("serif") || displayFont.includes("dm sans")) {
    typography = "editorial"
  } else if (displayFont.includes("manrope") || displayFont.includes("mono") || displayFont.includes("jetbrains")) {
    typography = "technical"
  }

  return { neutral: bestNeutral, accent: bestAccent, radius, typography }
}

export function brandSpecToThemeConfig(
  spec: BrandSpecDto,
  packageName: string,
  nearest?: NearestPresetDto
): ThemeBuilderConfig {
  const matched = nearest ?? nearestPresetFromBrandSpec(spec)
  return {
    ...DEFAULT_THEME_CONFIG,
    neutral: matched.neutral,
    accent: "custom",
    customAccentHex: spec.modes.dark["accent.default"].resolvedHex,
    radius: matched.radius,
    typography: matched.typography,
    packageName: packageName.trim() || "forgekit-ui",
    applyGlobally: true,
    includeLightTheme: true,
    enforceZeroInlineStyles: true
  }
}

export function extractBrandFromCssText(
  cssText: string,
  packageName: string
): AdoptExtractResponseDto {
  const vars = new Map<string, string>()
  const varPattern = /(--[a-z0-9-_]+)\s*:\s*([^;}\n]+);?/gi
  for (const match of cssText.matchAll(varPattern)) {
    vars.set(match[1].toLowerCase(), match[2].trim())
  }

  const findVarHex = (patterns: RegExp[], fallback: string): { hex: string; sourceVar?: string } => {
    for (const pattern of patterns) {
      for (const [name, value] of vars.entries()) {
        if (!pattern.test(name)) continue
        const hex = normalizeHex(value)
        if (hex) return { hex, sourceVar: name }
      }
    }
    return { hex: fallback }
  }

  const findVarString = (patterns: RegExp[], fallback: string): string => {
    for (const pattern of patterns) {
      for (const [name, value] of vars.entries()) {
        if (pattern.test(name) && value.length > 0) return value
      }
    }
    return fallback
  }

  const canvasMatch = findVarHex([/bg-canvas/, /background$/, /surface-canvas/, /canvas/], "#090C10")
  const panelMatch = findVarHex([/bg-panel/, /surface$/, /card/, /panel/], mixHex(canvasMatch.hex, "#FFFFFF", 0.04))
  const subtleMatch = findVarHex([/bg-subtle/, /surface-subtle/, /subtle/], mixHex(panelMatch.hex, "#FFFFFF", 0.05))
  const mutedMatch = findVarHex([/bg-muted/, /muted-bg/], mixHex(subtleMatch.hex, "#FFFFFF", 0.06))
  const fgStrongMatch = findVarHex([/fg-strong/, /foreground/, /text-strong/, /heading/], "#F0F6FC")
  const fgDefaultMatch = findVarHex([/fg-default/, /text-primary/, /foreground/], mixHex(fgStrongMatch.hex, "#CBD5E1", 0.12))
  const fgMutedMatch = findVarHex([/fg-muted/, /text-muted/, /muted-foreground/], "#94A3B8")
  const borderMatch = findVarHex([/border-default/, /border$/], "#222B36")
  const accentMatch = findVarHex([/accent-default/, /brand-primary/, /primary$/, /accent$/], "#10B981")
  const accentHoverMatch = findVarHex([/accent-hover/, /brand-hover/, /primary-hover/], mixHex(accentMatch.hex, "#FFFFFF", 0.18))

  const darkBgLum = relativeLuminance(canvasMatch.hex)
  const darkCanvas = darkBgLum < 0.35 ? canvasMatch.hex : "#0B1120"
  const darkPanel = darkBgLum < 0.35 ? panelMatch.hex : "#0F172A"
  const darkSubtle = darkBgLum < 0.35 ? subtleMatch.hex : "#1E293B"
  const darkMuted = darkBgLum < 0.35 ? mutedMatch.hex : "#273549"

  const darkFgStrong = repairContrast(fgStrongMatch.hex, darkCanvas, 7.0)
  const darkFgDefault = repairContrast(fgDefaultMatch.hex, darkPanel, 4.5)
  const darkFgMuted = repairContrast(fgMutedMatch.hex, darkPanel, 4.5)
  const darkFgSubtle = repairContrast(mixHex(darkFgMuted.hex, darkPanel, 0.15), darkPanel, 4.5)
  const darkAccentFg = repairContrast(
    relativeLuminance(accentMatch.hex) > 0.34 ? "#090C10" : "#FFFFFF",
    accentMatch.hex,
    4.5
  )

  const [ar, ag, ab] = hexToRgb(accentMatch.hex)
  const lightAccentRaw = rgbToHex(ar * 0.72, ag * 0.72, ab * 0.72)
  const lightCanvas = darkBgLum >= 0.35 ? canvasMatch.hex : "#F8FAFC"
  const lightPanel = "#FFFFFF"
  const lightSubtle = "#F1F5F9"
  const lightMuted = "#E2E8F0"
  const lightAccent = repairContrast(lightAccentRaw, lightPanel, 4.5)
  const lightAccentFg = repairContrast("#FFFFFF", lightAccent.hex, 4.5)
  const [lar, lag, lab] = hexToRgb(lightAccent.hex)

  const darkMode: ModeTokensDto = {
    "bg.canvas": makeToken("bg.canvas", darkCanvas, { sourceVar: canvasMatch.sourceVar, confidence: canvasMatch.sourceVar ? 0.96 : 0.72 }),
    "bg.panel": makeToken("bg.panel", darkPanel, { sourceVar: panelMatch.sourceVar, confidence: panelMatch.sourceVar ? 0.94 : 0.72 }),
    "bg.subtle": makeToken("bg.subtle", darkSubtle, { sourceVar: subtleMatch.sourceVar }),
    "bg.muted": makeToken("bg.muted", darkMuted, { sourceVar: mutedMatch.sourceVar }),
    "fg.strong": makeToken("fg.strong", darkFgStrong.hex, { sourceVar: fgStrongMatch.sourceVar, wcagRepaired: darkFgStrong.repaired }),
    "fg.default": makeToken("fg.default", darkFgDefault.hex, { sourceVar: fgDefaultMatch.sourceVar, wcagRepaired: darkFgDefault.repaired }),
    "fg.muted": makeToken("fg.muted", darkFgMuted.hex, { sourceVar: fgMutedMatch.sourceVar, wcagRepaired: darkFgMuted.repaired }),
    "fg.subtle": makeToken("fg.subtle", darkFgSubtle.hex, { wcagRepaired: darkFgSubtle.repaired }),
    "border.subtle": makeToken("border.subtle", mixHex(borderMatch.hex, darkCanvas, 0.35)),
    "border.default": makeToken("border.default", borderMatch.hex, { sourceVar: borderMatch.sourceVar }),
    "border.strong": makeToken("border.strong", mixHex(borderMatch.hex, "#FFFFFF", 0.2)),
    "accent.default": makeToken("accent.default", accentMatch.hex, { sourceVar: accentMatch.sourceVar, confidence: accentMatch.sourceVar ? 0.98 : 0.75 }),
    "accent.hover": makeToken("accent.hover", accentHoverMatch.hex, { sourceVar: accentHoverMatch.sourceVar }),
    "accent.subtle": makeToken("accent.subtle", mixHex(accentMatch.hex, darkCanvas, 0.85), { cssValue: `rgba(${ar}, ${ag}, ${ab}, 0.15)` }),
    "accent.fg": makeToken("accent.fg", darkAccentFg.hex, { wcagRepaired: darkAccentFg.repaired })
  }

  const lightMode: ModeTokensDto = {
    "bg.canvas": makeToken("bg.canvas", lightCanvas, { confidence: 0.88 }),
    "bg.panel": makeToken("bg.panel", lightPanel, { confidence: 0.92 }),
    "bg.subtle": makeToken("bg.subtle", lightSubtle),
    "bg.muted": makeToken("bg.muted", lightMuted),
    "fg.strong": makeToken("fg.strong", "#090C10"),
    "fg.default": makeToken("fg.default", "#0F172A"),
    "fg.muted": makeToken("fg.muted", "#334155"),
    "fg.subtle": makeToken("fg.subtle", "#475569"),
    "border.subtle": makeToken("border.subtle", "#E2E8F0"),
    "border.default": makeToken("border.default", "#CBD5E1"),
    "border.strong": makeToken("border.strong", "#94A3B8"),
    "accent.default": makeToken("accent.default", lightAccent.hex, { wcagRepaired: lightAccent.repaired }),
    "accent.hover": makeToken("accent.hover", mixHex(lightAccent.hex, "#000000", 0.16)),
    "accent.subtle": makeToken("accent.subtle", mixHex(lightAccent.hex, "#FFFFFF", 0.88), { cssValue: `rgba(${lar}, ${lag}, ${lab}, 0.10)` }),
    "accent.fg": makeToken("accent.fg", lightAccentFg.hex, { wcagRepaired: lightAccentFg.repaired })
  }

  const mdRadius = findVarString([/radius-md/, /radius$/], "6px")
  const mdNum = Number.parseFloat(mdRadius)
  const radii = Number.isFinite(mdNum) && mdNum <= 1
    ? { xs: "0px", sm: "0px", md: "0px", lg: "0px" }
    : Number.isFinite(mdNum) && mdNum >= 9
      ? { xs: "4px", sm: "6px", md: "10px", lg: "14px" }
      : { xs: "2px", sm: "4px", md: mdRadius, lg: "8px" }

  const displayFont = findVarString(
    [/font-display/, /font-heading/],
    "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif"
  )
  const sansFont = findVarString(
    [/font-sans/, /font-body/],
    "'Public Sans', ui-sans-serif, system-ui, sans-serif"
  )
  const monoFont = findVarString(
    [/font-mono/],
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
  )

  const customerAliases: Record<string, SemanticSlot> = {}
  for (const token of Object.values(darkMode)) {
    if (token.sourceVar) {
      customerAliases[token.sourceVar] = token.slot
    }
  }

  const brandSpec: BrandSpecDto = {
    version: 1,
    source: {
      kind: "repo",
      value: "pasted-css-tokens",
      capturedAt: new Date().toISOString(),
      nativeModes: [darkBgLum < 0.35 ? "dark" : "light"]
    },
    modes: { dark: darkMode, light: lightMode },
    typography: {
      display: displayFont,
      heading: displayFont,
      sans: sansFont,
      mono: monoFont
    },
    radii,
    shadows: {
      elevated: "0 12px 32px rgba(0, 0, 0, 0.32)"
    },
    customerAliases
  }

  const contrastAudit: ContrastAuditEntryDto[] = [
    buildAuditRow("dark", "fg.default on bg.panel", darkMode["fg.default"].resolvedHex, darkMode["bg.panel"].resolvedHex, 4.5, darkMode["fg.default"].wcagRepaired),
    buildAuditRow("dark", "fg.muted on bg.panel", darkMode["fg.muted"].resolvedHex, darkMode["bg.panel"].resolvedHex, 4.5, darkMode["fg.muted"].wcagRepaired),
    buildAuditRow("dark", "accent.fg on accent.default", darkMode["accent.fg"].resolvedHex, darkMode["accent.default"].resolvedHex, 4.5, darkMode["accent.fg"].wcagRepaired),
    buildAuditRow("light", "fg.default on bg.panel", lightMode["fg.default"].resolvedHex, lightMode["bg.panel"].resolvedHex, 4.5, lightMode["fg.default"].wcagRepaired),
    buildAuditRow("light", "accent.default on bg.panel", lightMode["accent.default"].resolvedHex, lightMode["bg.panel"].resolvedHex, 4.5, lightMode["accent.default"].wcagRepaired),
    buildAuditRow("light", "accent.fg on accent.default", lightMode["accent.fg"].resolvedHex, lightMode["accent.default"].resolvedHex, 4.5, lightMode["accent.fg"].wcagRepaired)
  ]

  const nearestPreset = nearestPresetFromBrandSpec(brandSpec)
  const themeConfig = brandSpecToThemeConfig(brandSpec, packageName, nearestPreset)

  return {
    result: {
      brandSpec,
      inventory: {
        detectedLibraries: ["css-custom-properties"],
        filesScanned: 1,
        matched: [],
        gaps: []
      },
      contrastAudit,
      themeBuilderUrl: `https://ui.forgekit.cloud/#/docs/themes?package=${encodeURIComponent(packageName)}`
    },
    nearestPreset,
    artifacts: {
      pandaPresetTs: exportPandaPresetTs(themeConfig),
      tokensCss: exportCssVariables(themeConfig),
      tokensDtcgJson: exportDtcgJson(themeConfig),
      reportMd: `# Brand Adoption Report (${packageName})\n\nExtracted ${Object.keys(customerAliases).length} CSS variables into 15 semantic ForgeKit slots across Dark and Light modes.`
    }
  }
}

function buildAuditRow(
  mode: "dark" | "light",
  pair: string,
  fg: string,
  bg: string,
  minRequired: number,
  repaired: boolean
): ContrastAuditEntryDto {
  const ratio = computeContrastRatio(fg, bg)
  return {
    mode,
    pair,
    foreground: fg,
    background: bg,
    ratio,
    minRequired,
    passed: ratio >= minRequired,
    repaired
  }
}

export function buildAdoptCliCommand(params: {
  sourceUrl: string
  packageName: string
  framework: TargetFrameworkId
  designTargets: DesignDeliverableId[]
  synthesizeGaps: boolean
  privateOnly: boolean
}): string {
  const target = params.sourceUrl.trim() || "https://your-product.com"
  const parts = [
    `npx forgekit-ui adopt --url ${target}`,
    `--package ${params.packageName.trim() || "@acme/ui"}`,
    `--format zip`,
    `--framework ${params.framework}`
  ]
  if (params.designTargets.length > 0) {
    parts.push(`--design ${params.designTargets.join(",")}`)
  }
  if (params.synthesizeGaps) {
    parts.push("--synthesize-gaps")
  }
  if (params.privateOnly) {
    parts.push("--private-only")
  }
  return parts.join(" ")
}

const LEAF_IDS = new Set(["button", "icon-button", "badge", "card", "avatar", "separator", "alert", "banner", "code", "kbd"])
const FORM_IDS = new Set(["input", "textarea", "field", "checkbox", "switch", "select", "combobox", "radio-group", "slider"])

export function buildClientMigrationFallback(
  inventory: InventoryReportDto,
  packageName: string
): MigrationManifestDto {
  const buckets = new Map<1 | 2 | 3 | 4, InventoryReportDto["matched"]>([
    [1, []],
    [2, []],
    [3, []],
    [4, []]
  ])
  for (const item of inventory.matched) {
    const wave: 1 | 2 | 3 | 4 =
      item.forgekitKind === "block"
        ? 4
        : LEAF_IDS.has(item.forgekitId)
          ? 1
          : FORM_IDS.has(item.forgekitId)
            ? 2
            : 3
    buckets.get(wave)?.push(item)
  }

  const meta: Record<1 | 2 | 3 | 4, { label: string; slug: string; blastRadius: "low" | "medium" | "high" }> = {
    1: { label: "Leaf Primitives", slug: "wave-1-primitives", blastRadius: "low" },
    2: { label: "Form Controls", slug: "wave-2-forms", blastRadius: "medium" },
    3: { label: "Navigation & Overlays", slug: "wave-3-overlays", blastRadius: "medium" },
    4: { label: "Page Blocks & Synthesized Gaps", slug: "wave-4-blocks", blastRadius: "high" }
  }

  const waves: MigrationWaveDto[] = []
  for (const num of [1, 2, 3, 4] as const) {
    const items = buckets.get(num) ?? []
    if (items.length === 0) continue
    const files = Array.from(new Set(items.flatMap((i) => i.files))).toSorted()
    waves.push({
      wave: num,
      label: meta[num].label,
      blastRadius: meta[num].blastRadius,
      branchName: `forgekit/migrate-${meta[num].slug}`,
      prTitle: `refactor(ui): migrate ${meta[num].label.toLowerCase()} to ${packageName} (Wave ${num})`,
      components: items.map((i) => ({
        sourceName: i.sourceName,
        sourcePackage: i.sourcePackage,
        forgekitId: i.forgekitId,
        occurrences: i.occurrences,
        migrationNotes: i.migrationNotes
      })),
      filesAffected: files,
      verificationSteps: [
        "npm run lint (oxlint --deny-warnings)",
        "npx tsc --noEmit",
        "npx forgekit-ui mcp validate_snippet on migrated JSX",
        "Playwright before/after visual diff screenshot comparison"
      ]
    })
  }

  return {
    version: 1,
    packageName,
    generatedAt: new Date().toISOString(),
    detectedLibraries: inventory.detectedLibraries,
    totalMatchedComponents: inventory.matched.length,
    totalWaves: waves.length,
    waves,
    githubWorkflowYaml: `name: ForgeKit Incremental Migration Gate\non:\n  pull_request:\n    branches: [main]\njobs:\n  verify-migration-pr:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm run panda:css\n      - run: npm run lint\n      - run: npm run test:browser\n`
  }
}

function isRecordValue(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string")
}

function decodeComponentMatch(value: unknown): InventoryReportDto["matched"][number] | null {
  if (!isRecordValue(value)) return null
  if (
    typeof value.sourceName !== "string" ||
    typeof value.sourcePackage !== "string" ||
    typeof value.forgekitId !== "string" ||
    (value.forgekitKind !== "component" && value.forgekitKind !== "block") ||
    typeof value.occurrences !== "number" ||
    !isStringArray(value.files) ||
    typeof value.migrationNotes !== "string"
  ) {
    return null
  }
  return {
    sourceName: value.sourceName,
    sourcePackage: value.sourcePackage,
    forgekitId: value.forgekitId,
    forgekitKind: value.forgekitKind,
    occurrences: value.occurrences,
    files: value.files,
    migrationNotes: value.migrationNotes
  }
}

function decodeComponentGap(value: unknown): InventoryReportDto["gaps"][number] | null {
  if (!isRecordValue(value)) return null
  if (
    typeof value.id !== "string" ||
    typeof value.detectedName !== "string" ||
    (value.classification !== "reusable-primitive" &&
      value.classification !== "reusable-block" &&
      value.classification !== "domain-specific") ||
    !isRecordValue(value.evidence) ||
    !isStringArray(value.evidence.propsObserved) ||
    typeof value.upstreamEligible !== "boolean"
  ) {
    return null
  }
  return {
    id: value.id,
    detectedName: value.detectedName,
    classification: value.classification,
    evidence: {
      selectors: isStringArray(value.evidence.selectors) ? value.evidence.selectors : undefined,
      filePaths: isStringArray(value.evidence.filePaths) ? value.evidence.filePaths : undefined,
      propsObserved: value.evidence.propsObserved
    },
    arkPrimitiveCandidate:
      typeof value.arkPrimitiveCandidate === "string" ? value.arkPrimitiveCandidate : undefined,
    upstreamEligible: value.upstreamEligible
  }
}

export function parseInventoryJson(raw: string): InventoryReportDto {
  const parsed: unknown = JSON.parse(raw)
  if (!isRecordValue(parsed)) {
    throw new Error("Inventory JSON must be an object.")
  }
  if (!Array.isArray(parsed.matched) || !Array.isArray(parsed.detectedLibraries)) {
    throw new Error("Inventory JSON must include detectedLibraries and matched arrays.")
  }
  const matched: InventoryReportDto["matched"] = []
  for (const item of parsed.matched) {
    const decoded = decodeComponentMatch(item)
    if (decoded) matched.push(decoded)
  }
  const gaps: InventoryReportDto["gaps"] = []
  if (Array.isArray(parsed.gaps)) {
    for (const item of parsed.gaps) {
      const decoded = decodeComponentGap(item)
      if (decoded) gaps.push(decoded)
    }
  }
  return {
    detectedLibraries: parsed.detectedLibraries.filter((v): v is string => typeof v === "string"),
    filesScanned: typeof parsed.filesScanned === "number" ? parsed.filesScanned : 0,
    matched,
    gaps
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = objectUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(objectUrl)
}
