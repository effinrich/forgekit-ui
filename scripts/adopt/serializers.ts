import {
  ACCENT_PRESETS,
  NEUTRAL_PRESETS,
  RADIUS_PRESETS,
  TYPOGRAPHY_PRESETS,
  getPresetSlug
} from "../../src/shared/theme/theme-presets.ts"
import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  TypographyPresetId
} from "../../src/shared/types/design-system.ts"
import { hexToOklch } from "./color.ts"
import { SEMANTIC_SLOTS, type AdoptResult, type BrandSpec, type SemanticSlot } from "./schema.ts"

export interface NearestPresetMatch {
  neutral: NeutralPresetId
  accent: AccentPresetId
  customAccentHex: string
  radius: RadiusScaleId
  typography: TypographyPresetId
}

function oklchDistance(hexA: string, hexB: string): number {
  const [l1, c1, h1] = hexToOklch(hexA)
  const [l2, c2, h2] = hexToOklch(hexB)
  const a1 = c1 * Math.cos((h1 * Math.PI) / 180)
  const b1 = c1 * Math.sin((h1 * Math.PI) / 180)
  const a2 = c2 * Math.cos((h2 * Math.PI) / 180)
  const b2 = c2 * Math.sin((h2 * Math.PI) / 180)
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2)
}

export function findNearestPresetMatches(brandSpec: BrandSpec): NearestPresetMatch {
  const darkCanvas = brandSpec.modes.dark["bg.canvas"].resolvedHex
  const darkPanel = brandSpec.modes.dark["bg.panel"].resolvedHex
  const darkAccent = brandSpec.modes.dark["accent.default"].resolvedHex

  let bestNeutral: NeutralPresetId = "obsidian"
  let bestNeutralDist = Number.POSITIVE_INFINITY
  for (const preset of NEUTRAL_PRESETS) {
    const dist =
      oklchDistance(darkCanvas, preset.dark.canvas) + oklchDistance(darkPanel, preset.dark.panel)
    if (dist < bestNeutralDist) {
      bestNeutralDist = dist
      bestNeutral = preset.id
    }
  }

  let bestAccent: AccentPresetId = "custom"
  let bestAccentDist = Number.POSITIVE_INFINITY
  for (const preset of ACCENT_PRESETS) {
    const dist = oklchDistance(darkAccent, preset.dark.default)
    if (dist < bestAccentDist) {
      bestAccentDist = dist
      if (dist < 0.045) {
        bestAccent = preset.id
      }
    }
  }

  const mdPx = Number.parseFloat(brandSpec.radii.md)
  let bestRadius: RadiusScaleId = "md"
  let bestRadiusDiff = Number.POSITIVE_INFINITY
  for (const preset of RADIUS_PRESETS) {
    const targetPx = Number.parseFloat(preset.values.md)
    const diff = Math.abs((Number.isFinite(mdPx) ? mdPx : 6) - targetPx)
    if (diff < bestRadiusDiff) {
      bestRadiusDiff = diff
      bestRadius = preset.id
    }
  }

  const displayLower = brandSpec.typography.display.toLowerCase()
  let bestTypography: TypographyPresetId = "obsidian"
  for (const preset of TYPOGRAPHY_PRESETS) {
    const firstFamily = preset.display.split(",")[0].replace(/['"]/g, "").trim().toLowerCase()
    if (displayLower.includes(firstFamily)) {
      bestTypography = preset.id
      break
    }
  }

  return {
    neutral: bestNeutral,
    accent: bestAccent,
    customAccentHex: darkAccent,
    radius: bestRadius,
    typography: bestTypography
  }
}

export function buildThemeBuilderUrl(
  brandSpec: BrandSpec,
  packageName = "forgekit-ui",
  baseUrl = "https://ui.forgekit.cloud"
): string {
  const nearest = findNearestPresetMatches(brandSpec)
  const params = new URLSearchParams({
    neutral: nearest.neutral,
    accent: nearest.accent,
    radius: nearest.radius,
    typography: nearest.typography,
    pkg: packageName
  })
  if (nearest.accent === "custom") {
    params.set("customAccentHex", nearest.customAccentHex)
  }
  const cleanBase = baseUrl.replace(/\/+$/, "")
  return `${cleanBase}/#/docs/themes?${params.toString()}`
}

function slotToCssVar(slot: SemanticSlot): string {
  return `--colors-${slot.replace(".", "-")}`
}

export function serializeTokensCss(brandSpec: BrandSpec, packageName = "forgekit-ui"): string {
  const darkLines: string[] = []
  const lightLines: string[] = []

  for (const slot of SEMANTIC_SLOTS) {
    const cssVar = slotToCssVar(slot)
    const d = brandSpec.modes.dark[slot]
    const l = brandSpec.modes.light[slot]
    const dVal = d.cssValue ?? d.resolvedHex
    const lVal = l.cssValue ?? l.resolvedHex
    darkLines.push(`  ${cssVar}: ${dVal};`)
    lightLines.push(`  ${cssVar}: ${lVal};`)
  }

  darkLines.push(
    `  --radii-xs: ${brandSpec.radii.xs};`,
    `  --radii-sm: ${brandSpec.radii.sm};`,
    `  --radii-md: ${brandSpec.radii.md};`,
    `  --radii-lg: ${brandSpec.radii.lg};`,
    `  --fonts-display: ${brandSpec.typography.display};`,
    `  --fonts-heading: ${brandSpec.typography.heading};`,
    `  --fonts-sans: ${brandSpec.typography.sans};`,
    `  --fonts-mono: ${brandSpec.typography.mono};`
  )

  const aliasEntries = Object.entries(brandSpec.customerAliases).sort(([a], [b]) =>
    a.localeCompare(b)
  )
  const aliasSection =
    aliasEntries.length > 0
      ? [
          "",
          "/* Customer CSS custom property compatibility aliases */",
          ":where(:root, :host) {",
          ...aliasEntries.map(([customerVar, slot]) => `  ${customerVar}: var(${slotToCssVar(slot)});`),
          "}"
        ].join("\n")
      : ""

  return [
    `/* Generated by npx forgekit-ui adopt (${packageName}) */`,
    `/* Source: ${brandSpec.source.kind} -> ${brandSpec.source.value} */`,
    "",
    ':where(:root, :host, [data-theme="obsidian"], .dark) {',
    ...darkLines,
    "}",
    "",
    ':where([data-theme="light"], .light) {',
    ...lightLines,
    "}",
    aliasSection,
    ""
  ].join("\n")
}

export function serializeDtcgJson(brandSpec: BrandSpec, packageName = "forgekit-ui"): string {
  const buildModeTree = (modeName: "dark" | "light") => {
    const mode = brandSpec.modes[modeName]
    const tree: Record<string, Record<string, unknown>> = {}
    for (const slot of SEMANTIC_SLOTS) {
      const [group, key] = slot.split(".")
      const token = mode[slot]
      tree[group] ??= {}
      tree[group][key] = {
        $type: "color",
        $value: token.cssValue ?? token.resolvedHex,
        $extensions: {
          "com.forgekit.cssVar": slotToCssVar(slot),
          "com.forgekit.oklch": token.oklch,
          "com.forgekit.confidence": token.confidence,
          "com.forgekit.wcagRepaired": token.wcagRepaired,
          ...(token.sourceVar ? { "com.forgekit.customerAlias": token.sourceVar } : {})
        }
      }
    }
    return tree
  }

  const doc = {
    $schema: "https://design-tokens.github.io/community-group/format/",
    $description: `Brand tokens adopted by ForgeKit UI from ${brandSpec.source.kind} (${brandSpec.source.value}).`,
    forgekit: {
      meta: {
        packageName,
        sourceKind: brandSpec.source.kind,
        sourceValue: brandSpec.source.value,
        nativeModes: brandSpec.source.nativeModes,
        capturedAt: brandSpec.source.capturedAt
      },
      color: {
        obsidian: buildModeTree("dark"),
        light: buildModeTree("light")
      },
      radius: {
        xs: { $type: "dimension", $value: brandSpec.radii.xs },
        sm: { $type: "dimension", $value: brandSpec.radii.sm },
        md: { $type: "dimension", $value: brandSpec.radii.md },
        lg: { $type: "dimension", $value: brandSpec.radii.lg }
      },
      fontFamily: {
        display: { $type: "fontFamily", $value: brandSpec.typography.display },
        heading: { $type: "fontFamily", $value: brandSpec.typography.heading },
        sans: { $type: "fontFamily", $value: brandSpec.typography.sans },
        mono: { $type: "fontFamily", $value: brandSpec.typography.mono }
      }
    }
  }

  return `${JSON.stringify(doc, null, 2)}\n`
}

export function serializePandaPresetTs(brandSpec: BrandSpec, packageName = "forgekit-ui"): string {
  const nearest = findNearestPresetMatches(brandSpec)
  const slug = getPresetSlug(packageName)

  const semanticColorEntries = SEMANTIC_SLOTS.map((slot) => {
    const [group, key] = slot.split(".")
    const darkVal = brandSpec.modes.dark[slot].cssValue ?? brandSpec.modes.dark[slot].resolvedHex
    const lightVal = brandSpec.modes.light[slot].cssValue ?? brandSpec.modes.light[slot].resolvedHex
    return { group, key, darkVal, lightVal }
  })

  const grouped = new Map<string, Array<{ key: string; darkVal: string; lightVal: string }>>()
  for (const item of semanticColorEntries) {
    const list = grouped.get(item.group) ?? []
    list.push({ key: item.key, darkVal: item.darkVal, lightVal: item.lightVal })
    grouped.set(item.group, list)
  }

  const overrideBlocks: string[] = []
  for (const [group, items] of grouped) {
    const inner = items
      .map(
        (item) =>
          `          ${item.key}: { value: { base: ${JSON.stringify(item.darkVal)}, _light: ${JSON.stringify(item.lightVal)} } },`
      )
      .join("\n")
    overrideBlocks.push(`        ${group}: {\n${inner}\n        },`)
  }

  const presetLines = [
    `  name: ${JSON.stringify(`${slug}-adopted`)},`,
    `  neutral: ${JSON.stringify(nearest.neutral)},`,
    `  accent: ${JSON.stringify(nearest.accent)},`,
    ...(nearest.accent === "custom"
      ? [`  customAccentHex: ${JSON.stringify(nearest.customAccentHex)},`]
      : []),
    `  radius: ${JSON.stringify(nearest.radius)},`,
    `  typography: ${JSON.stringify(nearest.typography)},`,
    "  includeLightTheme: true,"
  ]

  return `// Auto-generated by npx forgekit-ui adopt
// Source: ${brandSpec.source.kind} (${brandSpec.source.value})
import { definePreset } from '@pandacss/dev';
import { createForgekitPreset } from 'forgekit-ui/preset';

const basePreset = createForgekitPreset({
${presetLines.join("\n")}
});

export const adoptedBrandPreset = definePreset({
  name: ${JSON.stringify(`${slug}-brand`)},
  theme: {
    extend: {
      tokens: {
        fonts: {
          display: { value: ${JSON.stringify(brandSpec.typography.display)} },
          heading: { value: ${JSON.stringify(brandSpec.typography.heading)} },
          sans: { value: ${JSON.stringify(brandSpec.typography.sans)} },
          mono: { value: ${JSON.stringify(brandSpec.typography.mono)} },
        },
        radii: {
          xs: { value: ${JSON.stringify(brandSpec.radii.xs)} },
          sm: { value: ${JSON.stringify(brandSpec.radii.sm)} },
          md: { value: ${JSON.stringify(brandSpec.radii.md)} },
          lg: { value: ${JSON.stringify(brandSpec.radii.lg)} },
        },
      },
      semanticTokens: {
        colors: {
${overrideBlocks.join("\n")}
        },
      },
    },
  },
});

export const forgekitPresets = [basePreset, adoptedBrandPreset];
`
}

export function serializeMarkdownReport(result: AdoptResult, packageName = "forgekit-ui"): string {
  const { brandSpec, inventory, contrastAudit, themeBuilderUrl } = result
  const repairedCount = contrastAudit.filter((c) => c.repaired).length
  const failedCount = contrastAudit.filter((c) => !c.passed).length
  const upstreamGaps = inventory.gaps.filter((g) => g.upstreamEligible)
  const localOnlyGaps = inventory.gaps.filter((g) => !g.upstreamEligible)

  const lines: string[] = [
    `# ForgeKit UI Brand Adoption Report (${packageName})`,
    "",
    `- **Source:** \`${brandSpec.source.kind}\` (${brandSpec.source.value})`,
    `- **Native Modes Detected:** ${brandSpec.source.nativeModes.join(", ")} (companion mode derived automatically where missing)`,
    `- **WCAG 2.1 AA Audit:** ${contrastAudit.length - failedCount}/${contrastAudit.length} pairs passing (${repairedCount} repaired automatically)`,
    `- **Theme Builder Preview:** ${themeBuilderUrl}`,
    ""
  ]

  if (Object.keys(brandSpec.customerAliases).length > 0) {
    lines.push("## Preserved CSS Variable Aliases", "")
    for (const [alias, slot] of Object.entries(brandSpec.customerAliases).sort(([a], [b]) =>
      a.localeCompare(b)
    )) {
      lines.push(`- \`${alias}\` -> \`${slot}\``)
    }
    lines.push("")
  }

  lines.push("## Component Inventory", "")
  if (inventory.detectedLibraries.length > 0) {
    lines.push(`- **Detected UI Libraries:** ${inventory.detectedLibraries.join(", ")}`)
  }
  lines.push(`- **Files Scanned:** ${inventory.filesScanned}`)
  lines.push(`- **Matched to ForgeKit Catalog:** ${inventory.matched.length}`)
  lines.push(
    `- **Missing Component Gaps:** ${inventory.gaps.length} (${upstreamGaps.length} reusable synthesis candidates, ${localOnlyGaps.length} domain-specific local)`
  )
  lines.push("")

  if (inventory.matched.length > 0) {
    lines.push("### Direct ForgeKit Matches", "", "| Source | Package | ForgeKit ID | Uses | Migration Notes |", "| --- | --- | --- | --- | --- |")
    for (const m of inventory.matched) {
      lines.push(`| \`${m.sourceName}\` | \`${m.sourcePackage}\` | \`${m.forgekitId}\` | ${m.occurrences} | ${m.migrationNotes} |`)
    }
    lines.push("")
  }

  if (inventory.gaps.length > 0) {
    lines.push("### Missing Component Gaps", "", "| Component | Classification | Upstream Eligible | Ark Candidate | Files |", "| --- | --- | --- | --- | --- |")
    for (const g of inventory.gaps) {
      lines.push(
        `| \`${g.detectedName}\` | \`${g.classification}\` | ${g.upstreamEligible ? "yes" : "no"} | ${g.arkPrimitiveCandidate ?? "-"} | ${(g.evidence.filePaths ?? []).join(", ")} |`
      )
    }
    lines.push("")
  }

  if (result.synthesized && result.synthesized.length > 0) {
    const verified = result.synthesized.filter((s) => s.status === "verified")
    const failed = result.synthesized.filter((s) => s.status === "failed-partial")
    lines.push(
      "## Synthesized Custom Components",
      "",
      `- **Mode:** ${result.privateOnly ? "Private-Only (zero upstream candidates emitted)" : "Standard (clean-room generic candidates eligible for gated upstream PR)"}`,
      `- **Verified & Bundled:** ${verified.length}`,
      `- **Failed Verification (Excluded):** ${failed.length}`,
      "",
      "| Component | Archetype | Status | Panda CSS | oxlint | tsc | Chromium Play | A11y Violations | Upstream Candidate |",
      "| --- | --- | --- | --- | --- | --- | --- | --- | --- |"
    )
    for (const item of result.synthesized) {
      const upstreamStatus = result.privateOnly
        ? "disabled (private-only)"
        : item.cleanRoomCandidate
          ? item.cleanRoomCandidate.leakageCheckPassed
            ? `clean-room (\`${item.cleanRoomCandidate.genericName}\`)`
            : "blocked (leakage check)"
          : "none"
      lines.push(
        `| \`${item.componentName}\` | \`${item.spec.archetype}\` | \`${item.status}\` | ${item.verification.pandaCssgen ? "pass" : "fail"} | ${item.verification.oxlint ? "pass" : "fail"} | ${item.verification.tsc ? "pass" : "fail"} | ${item.verification.storybookPlay ? "pass" : "fail"} | ${item.verification.a11yViolations} | ${upstreamStatus} |`
      )
    }
    lines.push("")

    if (failed.length > 0) {
      lines.push("### Partial Report (Components Excluded After Verification Failure)", "")
      for (const item of failed) {
        lines.push(
          `- **\`${item.componentName}\`** (\`${item.gapId}\`): ${item.failureReasons.join(" | ") || "Failed sandbox verification."}`
        )
      }
      lines.push("")
    }
  }

  return lines.join("\n")
}
