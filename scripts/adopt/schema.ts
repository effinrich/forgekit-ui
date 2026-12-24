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

export const AdoptResultSchema = z.object({
  brandSpec: BrandSpecSchema,
  inventory: InventoryReportSchema,
  contrastAudit: z.array(ContrastAuditEntrySchema),
  themeBuilderUrl: z.string().url()
})

export type AdoptResult = z.infer<typeof AdoptResultSchema>
