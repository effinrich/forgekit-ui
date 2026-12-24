import { z } from "zod"
import type { ComponentMatch, InventoryReport, SynthesizedComponentResult } from "./schema.ts"

export const MigrationWaveSchema = z.object({
  wave: z.number().int().min(1).max(4),
  label: z.string().min(1),
  blastRadius: z.enum(["low", "medium", "high"]),
  branchName: z.string().min(1),
  prTitle: z.string().min(1),
  components: z.array(
    z.object({
      sourceName: z.string().min(1),
      sourcePackage: z.string().min(1),
      forgekitId: z.string().min(1),
      occurrences: z.number().int().positive(),
      migrationNotes: z.string().min(1)
    })
  ),
  filesAffected: z.array(z.string()),
  verificationSteps: z.array(z.string().min(1)).min(1)
})

export type MigrationWave = z.infer<typeof MigrationWaveSchema>

export const MigrationManifestSchema = z.object({
  version: z.literal(1),
  packageName: z.string().min(1),
  generatedAt: z.string().min(1),
  detectedLibraries: z.array(z.string()),
  totalMatchedComponents: z.number().int().nonnegative(),
  totalWaves: z.number().int().nonnegative(),
  waves: z.array(MigrationWaveSchema),
  githubWorkflowYaml: z.string().min(1)
})

export type MigrationManifest = z.infer<typeof MigrationManifestSchema>

const WAVE_1_LEAF_PRIMITIVES = new Set([
  "button",
  "icon-button",
  "badge",
  "tag",
  "avatar",
  "separator",
  "skeleton",
  "spinner",
  "progress",
  "kbd",
  "code-block",
  "stat",
  "banner",
  "alert",
  "card",
  "link",
  "status",
  "heading",
  "text",
  "code"
])

const WAVE_2_FORM_CONTROLS = new Set([
  "input",
  "textarea",
  "field",
  "checkbox",
  "switch",
  "radio-group",
  "select",
  "combobox",
  "slider",
  "rating-group",
  "number-input",
  "pin-input",
  "date-picker",
  "color-picker",
  "file-upload",
  "segment-group",
  "toggle",
  "toggle-group",
  "tags-input",
  "password-input"
])

function assignWaveNumber(match: ComponentMatch): 1 | 2 | 3 | 4 {
  if (match.forgekitKind === "block") return 4
  if (WAVE_1_LEAF_PRIMITIVES.has(match.forgekitId)) return 1
  if (WAVE_2_FORM_CONTROLS.has(match.forgekitId)) return 2
  return 3
}

const WAVE_META: Record<
  1 | 2 | 3 | 4,
  {
    label: string
    slug: string
    blastRadius: "low" | "medium" | "high"
  }
> = {
  1: { label: "Leaf Primitives", slug: "wave-1-primitives", blastRadius: "low" },
  2: { label: "Form Controls", slug: "wave-2-forms", blastRadius: "medium" },
  3: { label: "Navigation & Overlays", slug: "wave-3-overlays", blastRadius: "medium" },
  4: { label: "Page Blocks & Synthesized Gaps", slug: "wave-4-blocks", blastRadius: "high" }
}

const STANDARD_VERIFICATION_STEPS = [
  "npm run lint (oxlint --deny-warnings)",
  "npx tsc --noEmit",
  "npx forgekit-ui mcp validate_snippet on migrated JSX",
  "Playwright before/after visual diff screenshot comparison"
]

function buildGithubAppWorkflowYaml(packageName: string): string {
  return `name: ForgeKit Incremental Migration Gate

on:
  pull_request:
    branches: [main]
    paths:
      - "src/**"
      - "apps/**"
      - "libs/**"
      - "packages/**"

jobs:
  verify-migration-pr:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - name: Extract Panda CSS for ${packageName}
        run: npm run panda:css
      - name: Lint and typecheck migrated components
        run: npm run lint
      - name: Run Storybook Chromium & a11y visual checks
        run: npm run test:browser
`
}

export function buildMigrationManifest(
  inventory: InventoryReport,
  packageName = "@acme/ui",
  synthesized: SynthesizedComponentResult[] = []
): MigrationManifest {
  const buckets = new Map<1 | 2 | 3 | 4, ComponentMatch[]>([
    [1, []],
    [2, []],
    [3, []],
    [4, []]
  ])

  for (const match of inventory.matched) {
    const waveNum = assignWaveNumber(match)
    buckets.get(waveNum)?.push(match)
  }

  for (const synth of synthesized) {
    if (synth.status !== "verified") continue
    buckets.get(4)?.push({
      sourceName: synth.componentName,
      sourcePackage: "synthesized-gap",
      forgekitId: synth.kebabId,
      forgekitKind: synth.classification === "reusable-block" ? "block" : "component",
      occurrences: 1,
      files: synth.files.filter((f) => f.startsWith("src/")),
      migrationNotes: `Swap custom ${synth.componentName} imports to verified synthesized ${packageName} export.`
    })
  }

  const waves: MigrationWave[] = []
  for (const waveNum of [1, 2, 3, 4] as const) {
    const items = buckets.get(waveNum) ?? []
    if (items.length === 0) continue

    const meta = WAVE_META[waveNum]
    const filesSet = new Set<string>()
    for (const item of items) {
      for (const file of item.files) {
        filesSet.add(file)
      }
    }

    const sortedItems = [...items].sort((a, b) => b.occurrences - a.occurrences)
    waves.push({
      wave: waveNum,
      label: meta.label,
      blastRadius: meta.blastRadius,
      branchName: `forgekit/migrate-${meta.slug}`,
      prTitle: `refactor(ui): migrate ${meta.label.toLowerCase()} to ${packageName} (Wave ${waveNum})`,
      components: sortedItems.map((item) => ({
        sourceName: item.sourceName,
        sourcePackage: item.sourcePackage,
        forgekitId: item.forgekitId,
        occurrences: item.occurrences,
        migrationNotes: item.migrationNotes
      })),
      filesAffected: Array.from(filesSet).sort(),
      verificationSteps: [...STANDARD_VERIFICATION_STEPS]
    })
  }

  return MigrationManifestSchema.parse({
    version: 1,
    packageName,
    generatedAt: new Date().toISOString(),
    detectedLibraries: [...inventory.detectedLibraries],
    totalMatchedComponents: inventory.matched.length,
    totalWaves: waves.length,
    waves,
    githubWorkflowYaml: buildGithubAppWorkflowYaml(packageName)
  })
}
