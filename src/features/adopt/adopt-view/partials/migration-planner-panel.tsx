import { Download, GitPullRequest, Layers } from "lucide-react"
import { css } from "styled-system/css"
import {
  Alert,
  Button,
  Card,
  Clipboard,
  DownloadTrigger,
  SegmentGroup,
  Tabs,
  Textarea
} from "../../../../shared/ui"
import { INVENTORY_SAMPLE_PRESETS } from "../../consts"
import type { MigrationManifestDto } from "../../types"

const sectionStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  scrollMarginTop: "20"
})

const sectionTitleStyles = css({
  fontFamily: "display",
  fontSize: "xl",
  fontWeight: "600",
  color: "fg.strong",
  letterSpacing: "-0.02em"
})

const sectionDescStyles = css({
  fontSize: "sm",
  color: "fg.muted",
  mt: "1",
  maxWidth: "64ch"
})

const toolbarStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3"
})

const tableWrapStyles = css({
  width: "100%",
  overflowX: "auto",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  borderRadius: "md",
  bg: "bg.panel"
})

const tableStyles = css({
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "xs",
  textAlign: "left"
})

const thStyles = css({
  px: "3.5",
  py: "2.5",
  fontWeight: "600",
  color: "fg.muted",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.subtle",
  whiteSpace: "nowrap"
})

const tdStyles = css({
  px: "3.5",
  py: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.subtle",
  color: "fg.default",
  verticalAlign: "top"
})

const monoStyles = css({
  fontFamily: "mono",
  fontVariantNumeric: "tabular-nums"
})

const prTitleStyles = css({
  fontWeight: "600",
  color: "fg.strong",
  mb: "1"
})

const subMetaStyles = css({
  fontSize: "xs",
  color: "fg.muted"
})

const blastLowStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "accent.hover"
})

const blastMedStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "status.warning"
})

const blastHighStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "status.danger"
})

const codeHeaderStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  mb: "2.5"
})

const codeActionsStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "2"
})

const preStyles = css({
  m: "0",
  p: "3.5",
  borderRadius: "md",
  bg: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  fontFamily: "mono",
  fontSize: "xs",
  lineHeight: "1.6",
  color: "fg.default",
  overflowX: "auto",
  maxHeight: "320px"
})

const stackStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "3.5"
})

const iconSm = css({ w: "3.5", h: "3.5" })

interface MigrationPlannerPanelProps {
  selectedInventoryId: string
  onSelectInventoryPreset: (presetId: string) => void
  inventoryJson: string
  onInventoryJsonChange: (value: string) => void
  migrationManifest: MigrationManifestDto
  isPlanningMigration: boolean
  migrationError: string | null
  onPlanMigration: () => void
}

function getBlastRadiusClass(radius: "low" | "medium" | "high"): string {
  if (radius === "low") return blastLowStyles
  if (radius === "medium") return blastMedStyles
  return blastHighStyles
}

export function MigrationPlannerPanel({
  selectedInventoryId,
  onSelectInventoryPreset,
  inventoryJson,
  onInventoryJsonChange,
  migrationManifest,
  isPlanningMigration,
  migrationError,
  onPlanMigration
}: MigrationPlannerPanelProps) {
  const manifestJsonString = `${JSON.stringify(migrationManifest, null, 2)}\n`

  const outputTabs = [
    {
      value: "waves",
      label: `PR Waves (${migrationManifest.totalWaves})`,
      content: (
        <div className={tableWrapStyles}>
          <table className={tableStyles}>
            <thead>
              <tr>
                <th className={thStyles}>Wave</th>
                <th className={thStyles}>Branch & PR Title</th>
                <th className={thStyles}>Blast Radius</th>
                <th className={thStyles}>Components Mapped</th>
                <th className={thStyles}>Files</th>
              </tr>
            </thead>
            <tbody>
              {migrationManifest.waves.map((wave) => (
                <tr key={wave.wave}>
                  <td className={`${tdStyles} ${monoStyles}`}>
                    Wave {wave.wave}
                    <div className={subMetaStyles}>{wave.label}</div>
                  </td>
                  <td className={tdStyles}>
                    <div className={prTitleStyles}>{wave.prTitle}</div>
                    <div className={`${subMetaStyles} ${monoStyles}`}>{wave.branchName}</div>
                  </td>
                  <td className={tdStyles}>
                    <span className={getBlastRadiusClass(wave.blastRadius)}>
                      {wave.blastRadius.toUpperCase()}
                    </span>
                  </td>
                  <td className={tdStyles}>
                    {wave.components.map((comp) => (
                      <div key={`${wave.wave}-${comp.sourceName}`} className={monoStyles}>
                        {comp.sourceName} -&gt; {comp.forgekitId} ({comp.occurrences})
                      </div>
                    ))}
                  </td>
                  <td className={`${tdStyles} ${monoStyles}`}>{wave.filesAffected.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    },
    {
      value: "workflow",
      label: "GitHub Actions Gate",
      content: (
        <div>
          <div className={codeHeaderStyles}>
            <span className={subMetaStyles}>.github/workflows/forgekit-migration.yml</span>
            <div className={codeActionsStyles}>
              <Clipboard
                value={migrationManifest.githubWorkflowYaml}
                showInput={false}
                copyLabel="Copy YAML"
              />
              <DownloadTrigger
                data={migrationManifest.githubWorkflowYaml}
                fileName="forgekit-migration.yml"
                mimeType="text/yaml"
                size="sm"
              >
                <Download className={iconSm} aria-hidden="true" />
                Download
              </DownloadTrigger>
            </div>
          </div>
          <pre className={preStyles}>
            <code>{migrationManifest.githubWorkflowYaml}</code>
          </pre>
        </div>
      )
    },
    {
      value: "manifest",
      label: "migration-manifest.json",
      content: (
        <div>
          <div className={codeHeaderStyles}>
            <span className={subMetaStyles}>
              Machine-readable manifest for the ForgeKit GitHub App PR runner
            </span>
            <div className={codeActionsStyles}>
              <Clipboard value={manifestJsonString} showInput={false} copyLabel="Copy JSON" />
              <DownloadTrigger
                data={manifestJsonString}
                fileName="migration-manifest.json"
                mimeType="application/json"
                size="sm"
              >
                <Download className={iconSm} aria-hidden="true" />
                Download
              </DownloadTrigger>
            </div>
          </div>
          <pre className={preStyles}>
            <code>{manifestJsonString}</code>
          </pre>
        </div>
      )
    },
    {
      value: "input",
      label: "Edit Inventory JSON",
      content: (
        <div className={stackStyles}>
          <Textarea
            rows={10}
            value={inventoryJson}
            onChange={(event) => onInventoryJsonChange(event.target.value)}
            aria-label="Component inventory JSON"
          />
          <div>
            <Button variant="solid" size="sm" disabled={isPlanningMigration} onClick={onPlanMigration}>
              <Layers className={iconSm} aria-hidden="true" />
              {isPlanningMigration ? "Rebuilding PR Waves..." : "Recompute Migration Waves"}
            </Button>
          </div>
        </div>
      )
    }
  ]

  return (
    <section
      id="adopt-migration"
      className={sectionStyles}
      aria-labelledby="adopt-migration-heading"
    >
      <div>
        <h2 id="adopt-migration-heading" className={sectionTitleStyles}>
          Incremental Migration PR Planner
        </h2>
        <p className={sectionDescStyles}>
          Avoid big-bang UI rewrites. The migration planner groups detected components into four
          dependency-ordered PR waves (Leaf Primitives, Form Controls, Overlays, and Page Blocks)
          backed by automated Panda CSS, lint, typecheck, and Playwright verification gates.
        </p>
      </div>

      <Card
        title="Dependency-Ordered Wave Schedule"
        description={`Detected libraries: ${migrationManifest.detectedLibraries.join(", ") || "custom"} · ${migrationManifest.totalMatchedComponents} matched components across ${migrationManifest.totalWaves} PR waves`}
      >
        <div className={stackStyles}>
          <div className={toolbarStyles}>
            <SegmentGroup
              value={selectedInventoryId}
              onValueChange={onSelectInventoryPreset}
              options={INVENTORY_SAMPLE_PRESETS.map((preset) => ({
                value: preset.id,
                label: preset.label
              }))}
            />
            <Button variant="outline" size="sm" disabled={isPlanningMigration} onClick={onPlanMigration}>
              <GitPullRequest className={iconSm} aria-hidden="true" />
              {isPlanningMigration ? "Generating Plan..." : "Refresh PR Plan"}
            </Button>
          </div>

          {migrationError ? (
            <Alert tone="danger" title="Invalid inventory JSON" description={migrationError} />
          ) : null}

          <Tabs items={outputTabs} defaultValue="waves" />
        </div>
      </Card>
    </section>
  )
}
