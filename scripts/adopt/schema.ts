import { z } from "zod"

export const SEMANTIC_SLOTS = [
  "bg.canvas",
  "bg.panel",
  "bg.subtle",
  "bg.muted",
  "fg.strong",
  "fg.default",
  "fg.muted",
  "fg.subtle",
  "border.subtle",
  "border.default",
  "border.strong",
  "accent.default",
  "accent.hover",
  "accent.subtle",
  "accent.fg"
] as const

export type SemanticSlot = (typeof SEMANTIC_SLOTS)[number]

export const SemanticSlotSchema = z.enum(SEMANTIC_SLOTS)

export const PseudoStateSchema = z.enum(["default", "hover", "focus-visible"])
export type PseudoState = z.infer<typeof PseudoStateSchema>

export const ExtractedTokenSchema = z.object({
  slot: SemanticSlotSchema,
  resolvedHex: z.string().regex(/^#[0-9A-F]{6}$/, "Expected uppercase 6-digit hex color"),
  cssValue: z.string().min(1).optional(),
  oklch: z.tuple([z.number(), z.number(), z.number()]),
  sourceVar: z.string().min(1).optional(),
  selector: z.string().min(1).optional(),
  pseudoState: PseudoStateSchema.optional(),
  confidence: z.number().min(0).max(1),
  wcagRepaired: z.boolean()
})

export type ExtractedToken = z.infer<typeof ExtractedTokenSchema>

export const ModeTokensSchema = z.object({
  "bg.canvas": ExtractedTokenSchema,
  "bg.panel": ExtractedTokenSchema,
  "bg.subtle": ExtractedTokenSchema,
  "bg.muted": ExtractedTokenSchema,
  "fg.strong": ExtractedTokenSchema,
  "fg.default": ExtractedTokenSchema,
  "fg.muted": ExtractedTokenSchema,
  "fg.subtle": ExtractedTokenSchema,
  "border.subtle": ExtractedTokenSchema,
  "border.default": ExtractedTokenSchema,
  "border.strong": ExtractedTokenSchema,
  "accent.default": ExtractedTokenSchema,
  "accent.hover": ExtractedTokenSchema,
  "accent.subtle": ExtractedTokenSchema,
  "accent.fg": ExtractedTokenSchema
})

export type ModeTokens = z.infer<typeof ModeTokensSchema>

export const BrandSpecSchema = z.object({
  version: z.literal(1),
  source: z.object({
    kind: z.enum(["url", "repo"]),
    value: z.string().min(1),
    capturedAt: z.string().min(1),
    nativeModes: z.array(z.enum(["dark", "light"])).min(1)
  }),
  modes: z.object({
    dark: ModeTokensSchema,
    light: ModeTokensSchema
  }),
  typography: z.object({
    display: z.string().min(1),
    heading: z.string().min(1),
    sans: z.string().min(1),
    mono: z.string().min(1)
  }),
  radii: z.object({
    xs: z.string().min(1),
    sm: z.string().min(1),
    md: z.string().min(1),
    lg: z.string().min(1)
  }),
  shadows: z.record(z.string(), z.string()),
  customerAliases: z.record(z.string(), SemanticSlotSchema)
})

export type BrandSpec = z.infer<typeof BrandSpecSchema>

export const ComponentMatchSchema = z.object({
  sourceName: z.string().min(1),
  sourcePackage: z.string().min(1),
  forgekitId: z.string().min(1),
  forgekitKind: z.enum(["component", "block"]),
  occurrences: z.number().int().positive(),
  files: z.array(z.string()),
  migrationNotes: z.string().min(1)
})

export type ComponentMatch = z.infer<typeof ComponentMatchSchema>

export const GapClassificationSchema = z.enum([
  "reusable-primitive",
  "reusable-block",
  "domain-specific"
])

export type GapClassification = z.infer<typeof GapClassificationSchema>

export const ComponentGapSchema = z.object({
  id: z.string().min(1),
  detectedName: z.string().min(1),
  classification: GapClassificationSchema,
  evidence: z.object({
    selectors: z.array(z.string()).optional(),
    filePaths: z.array(z.string()).optional(),
    propsObserved: z.array(z.string())
  }),
  arkPrimitiveCandidate: z.string().min(1).optional(),
  upstreamEligible: z.boolean()
})

export type ComponentGap = z.infer<typeof ComponentGapSchema>

export const InventoryReportSchema = z.object({
  detectedLibraries: z.array(z.string()),
  filesScanned: z.number().int().nonnegative(),
  matched: z.array(ComponentMatchSchema),
  gaps: z.array(ComponentGapSchema)
})

export type InventoryReport = z.infer<typeof InventoryReportSchema>

export const ContrastAuditEntrySchema = z.object({
  mode: z.enum(["dark", "light"]),
  pair: z.string().min(1),
  foreground: z.string().min(1),
  background: z.string().min(1),
  ratio: z.number().positive(),
  minRequired: z.number().positive(),
  passed: z.boolean(),
  repaired: z.boolean()
})

export type ContrastAuditEntry = z.infer<typeof ContrastAuditEntrySchema>

export const ComponentArchetypeSchema = z.enum([
  "interactive-control",
  "input-control",
  "overlay",
  "navigation",
  "data-display",
  "layout-block"
])

export type ComponentArchetype = z.infer<typeof ComponentArchetypeSchema>

export const PropDefinitionSchema = z.object({
  type: z.string().min(1),
  required: z.boolean(),
  defaultValue: z.string().optional(),
  description: z.string().min(1)
})

export type PropDefinition = z.infer<typeof PropDefinitionSchema>

export const SynthesizedComponentSpecSchema = z.object({
  id: z.string().min(1),
  componentName: z.string().min(1),
  archetype: ComponentArchetypeSchema,
  slots: z.array(z.string().min(1)).min(1),
  variants: z.record(z.string(), z.array(z.string().min(1))),
  propsSchema: z.record(z.string(), PropDefinitionSchema),
  controlledBindings: z.array(
    z.object({
      valueProp: z.string().min(1),
      defaultValueProp: z.string().min(1),
      onChangeProp: z.string().min(1)
    })
  ),
  ariaContract: z.array(z.string().min(1)).min(1),
  arkPrimitiveCandidate: z.string().min(1).optional(),
  semanticTokensUsed: z.array(SemanticSlotSchema).min(1)
})

export type SynthesizedComponentSpec = z.infer<typeof SynthesizedComponentSpecSchema>

export const CleanRoomCandidateSchema = z.object({
  genericName: z.string().min(1),
  genericId: z.string().min(1),
  archetype: ComponentArchetypeSchema,
  slots: z.array(z.string().min(1)).min(1),
  propsSchema: z.record(z.string(), PropDefinitionSchema),
  ariaContract: z.array(z.string().min(1)).min(1),
  semanticTokensUsed: z.array(SemanticSlotSchema).min(1),
  leakageCheckPassed: z.boolean(),
  leakageFindings: z.array(z.string()),
  genericReviewChecklist: z.array(z.string().min(1)).min(1)
})

export type CleanRoomCandidate = z.infer<typeof CleanRoomCandidateSchema>

export const SynthesizedVerificationSchema = z.object({
  pandaCssgen: z.boolean(),
  oxlint: z.boolean(),
  tsc: z.boolean(),
  storybookPlay: z.boolean(),
  a11yViolations: z.number().int().nonnegative()
})

export type SynthesizedVerification = z.infer<typeof SynthesizedVerificationSchema>

export const SynthesizedComponentResultSchema = z.object({
  gapId: z.string().min(1),
  componentName: z.string().min(1),
  kebabId: z.string().min(1),
  classification: GapClassificationSchema,
  status: z.enum(["verified", "failed-partial"]),
  files: z.array(z.string()),
  spec: SynthesizedComponentSpecSchema,
  verification: SynthesizedVerificationSchema,
  failureReasons: z.array(z.string()),
  cleanRoomCandidate: CleanRoomCandidateSchema.optional()
})

export type SynthesizedComponentResult = z.infer<typeof SynthesizedComponentResultSchema>

export const AdoptResultSchema = z.object({
  brandSpec: BrandSpecSchema,
  inventory: InventoryReportSchema,
  contrastAudit: z.array(ContrastAuditEntrySchema),
  themeBuilderUrl: z.string().url(),
  privateOnly: z.boolean().optional(),
  synthesized: z.array(SynthesizedComponentResultSchema).optional()
})

export type AdoptResult = z.infer<typeof AdoptResultSchema>
