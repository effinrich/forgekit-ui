import { ArrowRight, Globe, Palette, Sparkles } from "lucide-react"
import { css } from "styled-system/css"
import type { DocsRoute, ThemeBuilderConfig } from "../../../shared/types/design-system"
import {
  Alert,
  Button,
  Card,
  Input,
  SegmentGroup,
  Separator,
  Textarea
} from "../../../shared/ui"
import { BRAND_CSS_SAMPLES } from "../consts"
import { useAdoptWorkspace } from "../hooks"
import { KitExportPanel } from "./partials/kit-export-panel"
import { MigrationPlannerPanel } from "./partials/migration-planner-panel"
import { TierComparisonPanel } from "./partials/tier-comparison-panel"
import { TokenAuditPanel } from "./partials/token-audit-panel"

const pageStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "10",
  pb: "16"
})

const heroSectionStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  scrollMarginTop: "20"
})

const heroHeadingStyles = css({
  fontFamily: "display",
  fontSize: { base: "2xl", md: "3xl" },
  fontWeight: "700",
  color: "fg.strong",
  letterSpacing: "-0.025em",
  lineHeight: "1.15"
})

const heroSubtitleStyles = css({
  fontSize: "md",
  color: "fg.muted",
  lineHeight: "1.6",
  maxWidth: "66ch"
})

const formGridStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "1.4fr 0.6fr" },
  gap: "3"
})

const fieldLabelStyles = css({
  display: "block",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
  mb: "1.5"
})

const stackStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "4"
})

const rowWrapStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3"
})

const actionGroupStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2.5"
})

const sampleRowStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2"
})

const sampleLabelStyles = css({
  fontSize: "xs",
  color: "fg.muted",
  fontWeight: "500"
})

const iconSm = css({ w: "4", h: "4" })

export interface AdoptViewProps {
  onNavigate: (route: DocsRoute) => void
  onApplyTheme: (config: ThemeBuilderConfig) => void
}

export function AdoptView({ onNavigate, onApplyTheme }: AdoptViewProps) {
  const ws = useAdoptWorkspace()

  return (
    <div className={pageStyles}>
      <section id="adopt-extract" className={heroSectionStyles} aria-labelledby="adopt-title">
        <div>
          <h1 id="adopt-title" className={heroHeadingStyles}>
            Adopt Your Brand into ForgeKit UI
          </h1>
          <p className={heroSubtitleStyles}>
            Inspect any public product URL or paste your existing CSS custom properties. ForgeKit
            extracts your true computed tokens, repairs WCAG 2.1 AA contrast across Dark and Light
            modes, hydrates the live Theme Builder, and packages a branded component kit ZIP.
          </p>
        </div>

        <Card
          title="Brand Extraction Workspace"
          description="URL inspection blocks loopback, private network ranges, and cloud metadata hosts automatically."
        >
          <div className={stackStyles}>
            <div className={rowWrapStyles}>
              <SegmentGroup
                value={ws.inputMode}
                onValueChange={(next) => {
                  if (next === "url" || next === "css") {
                    ws.setInputMode(next)
                  }
                }}
                options={[
                  { value: "url", label: "Live URL Inspection" },
                  { value: "css", label: "Paste CSS Tokens" }
                ]}
              />

              <div className={actionGroupStyles}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onApplyTheme(ws.themeConfig)}
                >
                  <Palette className={iconSm} aria-hidden="true" />
                  Open in Theme Builder
                  <ArrowRight className={iconSm} aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate({ kind: "overview" })}
                >
                  Browse 85 Components
                </Button>
              </div>
            </div>

            {ws.inputMode === "url" ? (
              <div className={stackStyles}>
                <div className={formGridStyles}>
                  <div>
                    <label htmlFor="adopt-url-input" className={fieldLabelStyles}>
                      Public Product URL
                    </label>
                    <Input
                      id="adopt-url-input"
                      type="url"
                      placeholder="https://your-product.com"
                      value={ws.targetUrl}
                      onChange={(event) => ws.setTargetUrl(event.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="adopt-pkg-input" className={fieldLabelStyles}>
                      Target Package Name
                    </label>
                    <Input
                      id="adopt-pkg-input"
                      type="text"
                      placeholder="@acme/ui"
                      value={ws.packageName}
                      onChange={(event) => ws.setPackageName(event.target.value)}
                    />
                  </div>
                </div>

                <div className={actionGroupStyles}>
                  <Button
                    variant="solid"
                    disabled={ws.isExtracting}
                    onClick={() => void ws.handleExtractUrl()}
                  >
                    <Globe className={iconSm} aria-hidden="true" />
                    {ws.isExtracting ? "Inspecting Live URL..." : "Extract Brand from URL"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => ws.setInputMode("css")}
                  >
                    Or Paste CSS Variables
                  </Button>
                </div>
              </div>
            ) : (
              <div className={stackStyles}>
                <div className={sampleRowStyles}>
                  <span className={sampleLabelStyles}>Try a sample brand:</span>
                  {BRAND_CSS_SAMPLES.map((sample) => (
                    <Button
                      key={sample.id}
                      variant="outline"
                      size="sm"
                      onClick={() => ws.handleSelectCssSample(sample.id)}
                    >
                      {sample.label}
                    </Button>
                  ))}
                </div>

                <div className={formGridStyles}>
                  <div>
                    <label htmlFor="adopt-css-textarea" className={fieldLabelStyles}>
                      CSS Custom Properties (:root tokens)
                    </label>
                    <Textarea
                      id="adopt-css-textarea"
                      rows={8}
                      value={ws.cssInput}
                      onChange={(event) => ws.setCssInput(event.target.value)}
                    />
                  </div>
                  <div className={stackStyles}>
                    <div>
                      <label htmlFor="adopt-css-pkg-input" className={fieldLabelStyles}>
                        Target Package Name
                      </label>
                      <Input
                        id="adopt-css-pkg-input"
                        type="text"
                        placeholder="@acme/ui"
                        value={ws.packageName}
                        onChange={(event) => ws.setPackageName(event.target.value)}
                      />
                    </div>
                    <Button
                      variant="solid"
                      onClick={() => ws.handleExtractCss()}
                    >
                      <Sparkles className={iconSm} aria-hidden="true" />
                      Extract & Audit Tokens
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {ws.extractNotice ? (
              <Alert tone="success" title="Extraction complete" description={ws.extractNotice} />
            ) : null}

            {ws.extractError ? (
              <Alert tone="danger" title="URL inspection error" description={ws.extractError} />
            ) : null}
          </div>
        </Card>
      </section>

      <Separator />

      <TokenAuditPanel adoption={ws.adoption} packageName={ws.packageName} />

      <Separator />

      <KitExportPanel
        packageName={ws.packageName}
        framework={ws.framework}
        onFrameworkChange={ws.setFramework}
        includeFigma={ws.includeFigma}
        onIncludeFigmaChange={ws.setIncludeFigma}
        includePaper={ws.includePaper}
        onIncludePaperChange={ws.setIncludePaper}
        synthesizeGaps={ws.synthesizeGaps}
        onSynthesizeGapsChange={ws.setSynthesizeGaps}
        privateOnly={ws.privateOnly}
        onPrivateOnlyChange={ws.setPrivateOnly}
        exportToken={ws.exportToken}
        onExportTokenChange={ws.setExportToken}
        workerStatus={ws.workerStatus}
        cliCommand={ws.cliCommand}
        isPackaging={ws.isPackaging}
        packageMessage={ws.packageMessage}
        packageError={ws.packageError}
        onDownloadZip={() => void ws.handleDownloadZip()}
        isStartingCheckout={ws.isStartingCheckout}
        checkoutResult={ws.checkoutResult}
        checkoutError={ws.checkoutError}
        onStartCheckout={(tier) => void ws.handleStartCheckout(tier)}
      />

      <Separator />

      <MigrationPlannerPanel
        selectedInventoryId={ws.selectedInventoryId}
        onSelectInventoryPreset={ws.handleSelectInventoryPreset}
        inventoryJson={ws.inventoryJson}
        onInventoryJsonChange={ws.setInventoryJson}
        migrationManifest={ws.migrationManifest}
        isPlanningMigration={ws.isPlanningMigration}
        migrationError={ws.migrationError}
        onPlanMigration={() => void ws.handlePlanMigration()}
      />

      <Separator />

      <TierComparisonPanel
        onOpenThemeBuilder={() => onApplyTheme(ws.themeConfig)}
        onStartCheckout={(tier) => void ws.handleStartCheckout(tier)}
        isStartingCheckout={ws.isStartingCheckout}
      />
    </div>
  )
}
