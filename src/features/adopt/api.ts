import type {
  AdoptExtractResponseDto,
  AdoptWorkerStatusDto,
  BrandSpecDto,
  CheckoutResponseDto,
  DesignDeliverableId,
  InventoryReportDto,
  MigrationManifestDto,
  MigrationWaveDto,
  TargetFrameworkId
} from "./types"

function getApiBase(): string {
  const configured = import.meta.env.VITE_ADOPT_API_BASE
  if (typeof configured === "string" && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, "")
  }
  return ""
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string")
}

function isAdoptExtractResponse(value: unknown): value is AdoptExtractResponseDto {
  if (!isRecord(value)) return false
  if (!isRecord(value.result) || !isRecord(value.nearestPreset) || !isRecord(value.artifacts)) {
    return false
  }
  return (
    isRecord(value.result.brandSpec) &&
    isRecord(value.result.inventory) &&
    Array.isArray(value.result.contrastAudit) &&
    typeof value.artifacts.pandaPresetTs === "string" &&
    typeof value.artifacts.tokensCss === "string" &&
    typeof value.artifacts.tokensDtcgJson === "string"
  )
}

function decodeMigrationWave(value: unknown): MigrationWaveDto | null {
  if (!isRecord(value)) return null
  if (
    typeof value.wave !== "number" ||
    typeof value.label !== "string" ||
    (value.blastRadius !== "low" &&
      value.blastRadius !== "medium" &&
      value.blastRadius !== "high") ||
    typeof value.branchName !== "string" ||
    typeof value.prTitle !== "string" ||
    !Array.isArray(value.components) ||
    !isStringArray(value.filesAffected) ||
    !isStringArray(value.verificationSteps)
  ) {
    return null
  }
  const components: MigrationWaveDto["components"] = []
  for (const item of value.components) {
    if (
      isRecord(item) &&
      typeof item.sourceName === "string" &&
      typeof item.sourcePackage === "string" &&
      typeof item.forgekitId === "string" &&
      typeof item.occurrences === "number" &&
      typeof item.migrationNotes === "string"
    ) {
      components.push({
        sourceName: item.sourceName,
        sourcePackage: item.sourcePackage,
        forgekitId: item.forgekitId,
        occurrences: item.occurrences,
        migrationNotes: item.migrationNotes
      })
    }
  }
  return {
    wave: value.wave,
    label: value.label,
    blastRadius: value.blastRadius,
    branchName: value.branchName,
    prTitle: value.prTitle,
    components,
    filesAffected: value.filesAffected,
    verificationSteps: value.verificationSteps
  }
}

function decodeMigrationManifest(value: unknown): MigrationManifestDto | null {
  if (!isRecord(value)) return null
  if (
    value.version !== 1 ||
    typeof value.packageName !== "string" ||
    typeof value.generatedAt !== "string" ||
    !isStringArray(value.detectedLibraries) ||
    typeof value.totalMatchedComponents !== "number" ||
    typeof value.totalWaves !== "number" ||
    !Array.isArray(value.waves) ||
    typeof value.githubWorkflowYaml !== "string"
  ) {
    return null
  }
  const waves: MigrationWaveDto[] = []
  for (const entry of value.waves) {
    const decoded = decodeMigrationWave(entry)
    if (decoded) waves.push(decoded)
  }
  return {
    version: 1,
    packageName: value.packageName,
    generatedAt: value.generatedAt,
    detectedLibraries: value.detectedLibraries,
    totalMatchedComponents: value.totalMatchedComponents,
    totalWaves: value.totalWaves,
    waves,
    githubWorkflowYaml: value.githubWorkflowYaml
  }
}

async function readJsonUnknown(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text.trim()) return null
  const parsed: unknown = JSON.parse(text)
  return parsed
}

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const raw = await readJsonUnknown(response)
    if (isRecord(raw)) {
      if (typeof raw.message === "string" && raw.message.trim()) {
        return raw.message
      }
      if (typeof raw.error === "string" && raw.error.trim()) {
        return raw.error
      }
    }
  } catch {
    // Non-JSON error body
  }
  return `${fallback} (HTTP ${response.status})`
}

export async function fetchAdoptStatus(): Promise<AdoptWorkerStatusDto | null> {
  try {
    const response = await fetch(`${getApiBase()}/api/adopt/status`, {
      method: "GET",
      headers: { Accept: "application/json" }
    })
    if (!response.ok) return null
    const raw = await readJsonUnknown(response)
    if (!isRecord(raw) || raw.ok !== true || typeof raw.worker !== "string") {
      return null
    }
    return {
      ok: true,
      worker: raw.worker,
      stripeConfigured: Boolean(raw.stripeConfigured),
      exportGateEnabled: Boolean(raw.exportGateEnabled),
      endpoints: isStringArray(raw.endpoints) ? raw.endpoints : []
    }
  } catch {
    return null
  }
}

export async function extractBrandFromLiveUrl(params: {
  url: string
  packageName: string
}): Promise<AdoptExtractResponseDto> {
  const response = await fetch(`${getApiBase()}/api/adopt/extract`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      url: params.url.trim(),
      packageName: params.packageName.trim() || "forgekit-ui",
      baseUrl: typeof window !== "undefined" ? window.location.origin : "https://ui.forgekit.cloud"
    })
  })
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Live URL extraction failed"))
  }
  const raw = await readJsonUnknown(response)
  if (!isAdoptExtractResponse(raw)) {
    throw new Error("Unexpected response payload from /api/adopt/extract.")
  }
  return raw
}

export async function downloadBrandedKitZip(params: {
  brandSpec: BrandSpecDto
  inventory?: InventoryReportDto
  packageName: string
  framework: TargetFrameworkId
  designTargets: DesignDeliverableId[]
  privateOnly: boolean
  exportToken?: string
}): Promise<{ blob: Blob; filename: string }> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/zip, application/json"
  }
  if (params.exportToken && params.exportToken.trim()) {
    headers["x-forgekit-export-token"] = params.exportToken.trim()
  }

  const response = await fetch(`${getApiBase()}/api/adopt/package`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      brandSpec: params.brandSpec,
      inventory: params.inventory,
      packageName: params.packageName.trim() || "forgekit-ui",
      framework: params.framework,
      designTargets: params.designTargets,
      privateOnly: params.privateOnly
    })
  })

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Branded kit ZIP packaging failed"))
  }

  const disposition = response.headers.get("content-disposition") ?? ""
  const match = /filename="([^"]+)"/.exec(disposition)
  const filename = match?.[1] ?? "branded-forgekit-ui.zip"
  const blob = await response.blob()
  return { blob, filename }
}

export async function createProCheckoutSession(params: {
  tier: "pro-export" | "team-migration"
  packageName: string
}): Promise<CheckoutResponseDto> {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://ui.forgekit.cloud"
  const response = await fetch(`${getApiBase()}/api/adopt/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      tier: params.tier,
      packageName: params.packageName.trim() || "forgekit-ui",
      successUrl: `${origin}/#/docs/adopt?checkout=success`,
      cancelUrl: `${origin}/#/docs/adopt?checkout=cancel`
    })
  })
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Checkout session request failed"))
  }
  const raw = await readJsonUnknown(response)
  if (!isRecord(raw) || (raw.mode !== "stripe" && raw.mode !== "unconfigured")) {
    throw new Error("Unexpected response payload from /api/adopt/checkout.")
  }
  return {
    mode: raw.mode,
    tier:
      raw.tier === "pro-export" || raw.tier === "team-migration" ? raw.tier : undefined,
    sessionId: typeof raw.sessionId === "string" ? raw.sessionId : undefined,
    checkoutUrl: typeof raw.checkoutUrl === "string" ? raw.checkoutUrl : undefined,
    message: typeof raw.message === "string" ? raw.message : undefined
  }
}

export async function generateMigrationPlan(params: {
  packageName: string
  inventory: InventoryReportDto
}): Promise<MigrationManifestDto> {
  const response = await fetch(`${getApiBase()}/api/adopt/migration-plan`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      packageName: params.packageName.trim() || "@acme/ui",
      inventory: params.inventory
    })
  })
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Migration plan generation failed"))
  }
  const raw = await readJsonUnknown(response)
  if (!isRecord(raw)) {
    throw new Error("Unexpected response payload from /api/adopt/migration-plan.")
  }
  const manifest = decodeMigrationManifest(raw.manifest)
  if (!manifest) {
    throw new Error("Invalid migration manifest received from /api/adopt/migration-plan.")
  }
  return manifest
}
