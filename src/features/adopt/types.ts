import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  TypographyPresetId
} from "../../shared/types/design-system"

export type SemanticSlot =
  | "bg.canvas"
  | "bg.panel"
  | "bg.subtle"
  | "bg.muted"
  | "fg.strong"
  | "fg.default"
  | "fg.muted"
  | "fg.subtle"
  | "border.subtle"
  | "border.default"
  | "border.strong"
  | "accent.default"
  | "accent.hover"
  | "accent.subtle"
  | "accent.fg"

export interface ExtractedTokenDto {
  slot: SemanticSlot
  resolvedHex: string
  cssValue?: string
  oklch: [number, number, number]
  sourceVar?: string
  selector?: string
  pseudoState?: "default" | "hover" | "focus-visible"
  confidence: number
  wcagRepaired: boolean
}

export type ModeTokensDto = Record<SemanticSlot, ExtractedTokenDto>

export interface BrandSpecDto {
  version: 1
  source: {
    kind: "url" | "repo"
    value: string
    capturedAt: string
    nativeModes: Array<"dark" | "light">
  }
  modes: {
    dark: ModeTokensDto
    light: ModeTokensDto
  }
  typography: {
    display: string
    heading: string
    sans: string
    mono: string
  }
  radii: {
    xs: string
    sm: string
    md: string
    lg: string
  }
  shadows: Record<string, string>
  customerAliases: Record<string, SemanticSlot>
}

export interface ComponentMatchDto {
  sourceName: string
  sourcePackage: string
  forgekitId: string
  forgekitKind: "component" | "block"
  occurrences: number
  files: string[]
  migrationNotes: string
}

export interface ComponentGapDto {
  id: string
  detectedName: string
  classification: "reusable-primitive" | "reusable-block" | "domain-specific"
  evidence: {
    selectors?: string[]
    filePaths?: string[]
    propsObserved: string[]
  }
  arkPrimitiveCandidate?: string
  upstreamEligible: boolean
}

export interface InventoryReportDto {
  detectedLibraries: string[]
  filesScanned: number
  matched: ComponentMatchDto[]
  gaps: ComponentGapDto[]
}

export interface ContrastAuditEntryDto {
  mode: "dark" | "light"
  pair: string
  foreground: string
  background: string
  ratio: number
  minRequired: number
  passed: boolean
  repaired: boolean
}

export interface AdoptResultDto {
  brandSpec: BrandSpecDto
  inventory: InventoryReportDto
  contrastAudit: ContrastAuditEntryDto[]
  themeBuilderUrl: string
  privateOnly?: boolean
}

export interface NearestPresetDto {
  neutral: NeutralPresetId
  accent: AccentPresetId
  radius: RadiusScaleId
  typography: TypographyPresetId
}

export interface AdoptArtifactsDto {
  pandaPresetTs: string
  tokensCss: string
  tokensDtcgJson: string
  reportMd: string
}

export interface AdoptExtractResponseDto {
  result: AdoptResultDto
  nearestPreset: NearestPresetDto
  artifacts: AdoptArtifactsDto
}

export interface AdoptWorkerStatusDto {
  ok: boolean
  worker: string
  stripeConfigured: boolean
  exportGateEnabled: boolean
  endpoints: string[]
}

export type TargetFrameworkId = "react" | "vite" | "next" | "nx" | "turbo"
export type DesignDeliverableId = "paper" | "figma"

export interface MigrationWaveComponentDto {
  sourceName: string
  sourcePackage: string
  forgekitId: string
  occurrences: number
  migrationNotes: string
}

export interface MigrationWaveDto {
  wave: number
  label: string
  blastRadius: "low" | "medium" | "high"
  branchName: string
  prTitle: string
  components: MigrationWaveComponentDto[]
  filesAffected: string[]
  verificationSteps: string[]
}

export interface MigrationManifestDto {
  version: 1
  packageName: string
  generatedAt: string
  detectedLibraries: string[]
  totalMatchedComponents: number
  totalWaves: number
  waves: MigrationWaveDto[]
  githubWorkflowYaml: string
}

export interface CheckoutResponseDto {
  mode: "stripe" | "unconfigured"
  tier?: "pro-export" | "team-migration"
  sessionId?: string
  checkoutUrl?: string
  message?: string
}

export interface BrandCssSample {
  id: string
  label: string
  packageName: string
  description: string
  css: string
}

export interface InventorySamplePreset {
  id: string
  label: string
  packageName: string
  summary: string
  inventory: InventoryReportDto
}

export interface AdoptTierDefinition {
  id: "free" | "pro-export" | "team-migration"
  name: string
  priceLabel: string
  cadence: string
  summary: string
  deliverables: string[]
  ctaLabel: string
  highlighted: boolean
}
