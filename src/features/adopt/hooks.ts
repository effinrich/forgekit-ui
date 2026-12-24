import { useCallback, useEffect, useMemo, useState } from "react"
import type { ThemeBuilderConfig } from "../../shared/types/design-system"
import {
  createProCheckoutSession,
  downloadBrandedKitZip,
  extractBrandFromLiveUrl,
  fetchAdoptStatus,
  generateMigrationPlan
} from "./api"
import { BRAND_CSS_SAMPLES, INVENTORY_SAMPLE_PRESETS } from "./consts"
import type {
  AdoptExtractResponseDto,
  AdoptWorkerStatusDto,
  CheckoutResponseDto,
  DesignDeliverableId,
  InventoryReportDto,
  MigrationManifestDto,
  TargetFrameworkId
} from "./types"
import {
  brandSpecToThemeConfig,
  buildAdoptCliCommand,
  buildClientMigrationFallback,
  extractBrandFromCssText,
  parseInventoryJson,
  triggerBlobDownload
} from "./utils"

export function useAdoptWorkspace() {
  const initialSample = BRAND_CSS_SAMPLES[0]
  const initialInventoryPreset = INVENTORY_SAMPLE_PRESETS[0]

  const [workerStatus, setWorkerStatus] = useState<AdoptWorkerStatusDto | null>(null)
  const [inputMode, setInputMode] = useState<"url" | "css">("url")
  const [targetUrl, setTargetUrl] = useState("https://stripe.com")
  const [packageName, setPackageName] = useState(initialSample.packageName)
  const [cssInput, setCssInput] = useState(initialSample.css)

  const [adoption, setAdoption] = useState<AdoptExtractResponseDto>(() =>
    extractBrandFromCssText(initialSample.css, initialSample.packageName)
  )
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractError, setExtractError] = useState<string | null>(null)
  const [extractNotice, setExtractNotice] = useState<string | null>(null)

  const [framework, setFramework] = useState<TargetFrameworkId>("vite")
  const [includeFigma, setIncludeFigma] = useState(true)
  const [includePaper, setIncludePaper] = useState(true)
  const [synthesizeGaps, setSynthesizeGaps] = useState(true)
  const [privateOnly, setPrivateOnly] = useState(false)
  const [exportToken, setExportToken] = useState("")
  const [isPackaging, setIsPackaging] = useState(false)
  const [packageMessage, setPackageMessage] = useState<string | null>(null)
  const [packageError, setPackageError] = useState<string | null>(null)

  const [isStartingCheckout, setIsStartingCheckout] = useState(false)
  const [checkoutResult, setCheckoutResult] = useState<CheckoutResponseDto | null>(null)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  const [selectedInventoryId, setSelectedInventoryId] = useState(initialInventoryPreset.id)
  const [inventoryJson, setInventoryJson] = useState(() =>
    JSON.stringify(initialInventoryPreset.inventory, null, 2)
  )
  const [migrationManifest, setMigrationManifest] = useState<MigrationManifestDto>(() =>
    buildClientMigrationFallback(initialInventoryPreset.inventory, initialInventoryPreset.packageName)
  )
  const [isPlanningMigration, setIsPlanningMigration] = useState(false)
  const [migrationError, setMigrationError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    void fetchAdoptStatus().then((status) => {
      if (active) {
        setWorkerStatus(status)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const designTargets = useMemo<DesignDeliverableId[]>(() => {
    const list: DesignDeliverableId[] = []
    if (includeFigma) list.push("figma")
    if (includePaper) list.push("paper")
    return list
  }, [includeFigma, includePaper])

  const cliCommand = useMemo(
    () =>
      buildAdoptCliCommand({
        sourceUrl: targetUrl,
        packageName,
        framework,
        designTargets,
        synthesizeGaps,
        privateOnly
      }),
    [targetUrl, packageName, framework, designTargets, synthesizeGaps, privateOnly]
  )

  const themeConfig = useMemo<ThemeBuilderConfig>(
    () => brandSpecToThemeConfig(adoption.result.brandSpec, packageName, adoption.nearestPreset),
    [adoption, packageName]
  )

  const handleExtractUrl = useCallback(async () => {
    setIsExtracting(true)
    setExtractError(null)
    setExtractNotice(null)
    try {
      const response = await extractBrandFromLiveUrl({ url: targetUrl, packageName })
      setAdoption(response)
      setExtractNotice(`Extracted live computed tokens from ${targetUrl.trim()}.`)
    } catch (error) {
      setExtractError(
        error instanceof Error
          ? error.message
          : "Live URL extraction failed. You can also paste CSS custom properties directly."
      )
    } finally {
      setIsExtracting(false)
    }
  }, [targetUrl, packageName])

  const handleExtractCss = useCallback(
    (overrideCss?: string, overridePackage?: string) => {
      const nextCss = overrideCss ?? cssInput
      const nextPkg = overridePackage ?? packageName
      setExtractError(null)
      const parsed = extractBrandFromCssText(nextCss, nextPkg)
      setAdoption(parsed)
      setExtractNotice(`Mapped CSS tokens into dual-mode ForgeKit preset for ${nextPkg}.`)
    },
    [cssInput, packageName]
  )

  const handleSelectCssSample = useCallback((sampleId: string) => {
    const sample = BRAND_CSS_SAMPLES.find((s) => s.id === sampleId)
    if (!sample) return
    setCssInput(sample.css)
    setPackageName(sample.packageName)
    setInputMode("css")
    const parsed = extractBrandFromCssText(sample.css, sample.packageName)
    setAdoption(parsed)
    setExtractError(null)
    setExtractNotice(`Loaded ${sample.label} token preset (${sample.packageName}).`)
  }, [])

  const handleDownloadZip = useCallback(async () => {
    setIsPackaging(true)
    setPackageError(null)
    setPackageMessage(null)
    try {
      const { blob, filename } = await downloadBrandedKitZip({
        brandSpec: adoption.result.brandSpec,
        inventory: adoption.result.inventory,
        packageName,
        framework,
        designTargets,
        privateOnly,
        exportToken
      })
      triggerBlobDownload(blob, filename)
      setPackageMessage(`Downloaded ${filename} (${Math.max(1, Math.round(blob.size / 1024))} KB).`)
    } catch (error) {
      setPackageError(
        error instanceof Error
          ? error.message
          : "Branded kit ZIP export requires the /api/adopt worker."
      )
    } finally {
      setIsPackaging(false)
    }
  }, [adoption, packageName, framework, designTargets, privateOnly, exportToken])

  const handleStartCheckout = useCallback(
    async (tier: "pro-export" | "team-migration") => {
      setIsStartingCheckout(true)
      setCheckoutError(null)
      try {
        const res = await createProCheckoutSession({ tier, packageName })
        setCheckoutResult(res)
      } catch (error) {
        setCheckoutError(
          error instanceof Error ? error.message : "Unable to start checkout session."
        )
      } finally {
        setIsStartingCheckout(false)
      }
    },
    [packageName]
  )

  const handlePlanMigration = useCallback(
    async (overrideInventory?: InventoryReportDto, overridePkg?: string) => {
      setIsPlanningMigration(true)
      setMigrationError(null)
      try {
        const parsedInventory = overrideInventory ?? parseInventoryJson(inventoryJson)
        const targetPkg = overridePkg ?? packageName
        try {
          const manifest = await generateMigrationPlan({
            packageName: targetPkg,
            inventory: parsedInventory
          })
          setMigrationManifest(manifest)
        } catch {
          setMigrationManifest(buildClientMigrationFallback(parsedInventory, targetPkg))
        }
      } catch (error) {
        setMigrationError(
          error instanceof Error ? error.message : "Inventory JSON must be valid."
        )
      } finally {
        setIsPlanningMigration(false)
      }
    },
    [inventoryJson, packageName]
  )

  const handleSelectInventoryPreset = useCallback(
    (presetId: string) => {
      const preset = INVENTORY_SAMPLE_PRESETS.find((p) => p.id === presetId)
      if (!preset) return
      setSelectedInventoryId(preset.id)
      setInventoryJson(JSON.stringify(preset.inventory, null, 2))
      void handlePlanMigration(preset.inventory, preset.packageName)
    },
    [handlePlanMigration]
  )

  return {
    workerStatus,
    inputMode,
    setInputMode,
    targetUrl,
    setTargetUrl,
    packageName,
    setPackageName,
    cssInput,
    setCssInput,
    adoption,
    themeConfig,
    isExtracting,
    extractError,
    extractNotice,
    handleExtractUrl,
    handleExtractCss,
    handleSelectCssSample,
    framework,
    setFramework,
    includeFigma,
    setIncludeFigma,
    includePaper,
    setIncludePaper,
    synthesizeGaps,
    setSynthesizeGaps,
    privateOnly,
    setPrivateOnly,
    exportToken,
    setExportToken,
    isPackaging,
    packageMessage,
    packageError,
    cliCommand,
    handleDownloadZip,
    isStartingCheckout,
    checkoutResult,
    checkoutError,
    handleStartCheckout,
    selectedInventoryId,
    inventoryJson,
    setInventoryJson,
    migrationManifest,
    isPlanningMigration,
    migrationError,
    handlePlanMigration,
    handleSelectInventoryPreset
  }
}
