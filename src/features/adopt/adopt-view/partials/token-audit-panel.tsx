import { Download } from "lucide-react"
import { css } from "styled-system/css"
import { Card, Clipboard, DownloadTrigger, Tabs } from "../../../../shared/ui"
import { SEMANTIC_SLOT_ORDER } from "../../consts"
import type { AdoptExtractResponseDto } from "../../types"

const sectionStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  scrollMarginTop: "20"
})

const headerRowStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: "4"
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
  maxWidth: "62ch"
})

const metricStripStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
  gap: "3"
})

const metricBoxStyles = css({
  p: "3.5",
  borderRadius: "md",
  bg: "bg.panel",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default"
})

const metricLabelStyles = css({
  fontSize: "xs",
  color: "fg.muted",
  fontWeight: "500"
})

const metricValueStyles = css({
  fontFamily: "mono",
  fontSize: "lg",
  fontWeight: "600",
  color: "fg.strong",
  mt: "1",
  fontVariantNumeric: "tabular-nums"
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
  py: "2.5",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.subtle",
  color: "fg.default",
  verticalAlign: "middle"
})

const monoCellStyles = css({
  fontFamily: "mono",
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap"
})

const swatchRowStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontVariantNumeric: "tabular-nums"
})

const passTextStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "accent.hover"
})

const repairedTextStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "status.warning"
})

const auditGridStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(3, minmax(0, 1fr))" },
  gap: "3"
})

const auditRowCardStyles = css({
  p: "3.5",
  borderRadius: "md",
  bg: "bg.panel",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  display: "flex",
  flexDirection: "column",
  gap: "1.5"
})

const auditTopStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2"
})

const auditPairStyles = css({
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong"
})

const auditRatioStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontVariantNumeric: "tabular-nums",
  color: "accent.hover",
  fontWeight: "600"
})

const auditMetaStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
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
  maxHeight: "340px"
})

const iconSm = css({ w: "3.5", h: "3.5" })

interface TokenAuditPanelProps {
  adoption: AdoptExtractResponseDto
  packageName: string
}

function ColorSwatch({ hex }: { hex: string }) {
  return (
    <span className={swatchRowStyles}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <rect
          x="0.5"
          y="0.5"
          width="13"
          height="13"
          rx="2.5"
          fill={hex}
          stroke="currentColor"
          strokeOpacity="0.3"
        />
      </svg>
      <span>{hex}</span>
    </span>
  )
}

export function TokenAuditPanel({ adoption, packageName }: TokenAuditPanelProps) {
  const { brandSpec, contrastAudit } = adoption.result
  const { artifacts, nearestPreset } = adoption
  const repairedCount = SEMANTIC_SLOT_ORDER.reduce((sum, slot) => {
    const darkRepaired = brandSpec.modes.dark[slot].wcagRepaired ? 1 : 0
    const lightRepaired = brandSpec.modes.light[slot].wcagRepaired ? 1 : 0
    return sum + darkRepaired + lightRepaired
  }, 0)
  const aliasCount = Object.keys(brandSpec.customerAliases).length

  const artifactTabs = [
    {
      value: "panda",
      label: "panda.preset.ts",
      content: (
        <div>
          <div className={codeHeaderStyles}>
            <span className={auditMetaStyles}>Drop-in Panda CSS v2 preset for {packageName}</span>
            <div className={codeActionsStyles}>
              <Clipboard value={artifacts.pandaPresetTs} showInput={false} copyLabel="Copy preset" />
              <DownloadTrigger
                data={artifacts.pandaPresetTs}
                fileName="panda.preset.ts"
                mimeType="text/typescript"
                size="sm"
              >
                <Download className={iconSm} aria-hidden="true" />
                Download
              </DownloadTrigger>
            </div>
          </div>
          <pre className={preStyles}>
            <code>{artifacts.pandaPresetTs}</code>
          </pre>
        </div>
      )
    },
    {
      value: "css",
      label: "tokens.css",
      content: (
        <div>
          <div className={codeHeaderStyles}>
            <span className={auditMetaStyles}>Dual-mode Obsidian Dark + Alabaster Light variables</span>
            <div className={codeActionsStyles}>
              <Clipboard value={artifacts.tokensCss} showInput={false} copyLabel="Copy CSS" />
              <DownloadTrigger
                data={artifacts.tokensCss}
                fileName="tokens.css"
                mimeType="text/css"
                size="sm"
              >
                <Download className={iconSm} aria-hidden="true" />
                Download
              </DownloadTrigger>
            </div>
          </div>
          <pre className={preStyles}>
            <code>{artifacts.tokensCss}</code>
          </pre>
        </div>
      )
    },
    {
      value: "dtcg",
      label: "tokens.dtcg.json",
      content: (
        <div>
          <div className={codeHeaderStyles}>
            <span className={auditMetaStyles}>W3C Design Tokens Community Group format</span>
            <div className={codeActionsStyles}>
              <Clipboard value={artifacts.tokensDtcgJson} showInput={false} copyLabel="Copy JSON" />
              <DownloadTrigger
                data={artifacts.tokensDtcgJson}
                fileName="tokens.dtcg.json"
                mimeType="application/json"
                size="sm"
              >
                <Download className={iconSm} aria-hidden="true" />
                Download
              </DownloadTrigger>
            </div>
          </div>
          <pre className={preStyles}>
            <code>{artifacts.tokensDtcgJson}</code>
          </pre>
        </div>
      )
    }
  ]

  return (
    <section id="adopt-tokens" className={sectionStyles} aria-labelledby="adopt-tokens-heading">
      <div className={headerRowStyles}>
        <div>
          <h2 id="adopt-tokens-heading" className={sectionTitleStyles}>
            Dual-Mode Semantic Token Audit
          </h2>
          <p className={sectionDescStyles}>
            Computed brand values are mapped into 15 ForgeKit semantic slots across Dark and Light
            modes, with automatic WCAG 2.1 AA contrast repair when foreground pairs fall below 4.5:1.
          </p>
        </div>
      </div>

      <div className={metricStripStyles}>
        <div className={metricBoxStyles}>
          <div className={metricLabelStyles}>Nearest Neutral Ramp</div>
          <div className={metricValueStyles}>{nearestPreset.neutral}</div>
        </div>
        <div className={metricBoxStyles}>
          <div className={metricLabelStyles}>Radius Scale</div>
          <div className={metricValueStyles}>
            {nearestPreset.radius} ({brandSpec.radii.md})
          </div>
        </div>
        <div className={metricBoxStyles}>
          <div className={metricLabelStyles}>Matched CSS Variables</div>
          <div className={metricValueStyles}>{aliasCount}</div>
        </div>
        <div className={metricBoxStyles}>
          <div className={metricLabelStyles}>WCAG Auto-Repairs</div>
          <div className={metricValueStyles}>{repairedCount}</div>
        </div>
      </div>

      <div className={tableWrapStyles}>
        <table className={tableStyles}>
          <thead>
            <tr>
              <th className={thStyles}>Semantic Slot</th>
              <th className={thStyles}>Dark (Obsidian)</th>
              <th className={thStyles}>Light (Alabaster)</th>
              <th className={thStyles}>Source Variable</th>
              <th className={thStyles}>Audit</th>
            </tr>
          </thead>
          <tbody>
            {SEMANTIC_SLOT_ORDER.map((slot) => {
              const darkTok = brandSpec.modes.dark[slot]
              const lightTok = brandSpec.modes.light[slot]
              const repaired = darkTok.wcagRepaired || lightTok.wcagRepaired
              return (
                <tr key={slot}>
                  <td className={`${tdStyles} ${monoCellStyles}`}>{slot}</td>
                  <td className={tdStyles}>
                    <ColorSwatch hex={darkTok.resolvedHex} />
                  </td>
                  <td className={tdStyles}>
                    <ColorSwatch hex={lightTok.resolvedHex} />
                  </td>
                  <td className={`${tdStyles} ${monoCellStyles}`}>
                    {darkTok.sourceVar ?? lightTok.sourceVar ?? "Synthesized"}
                  </td>
                  <td className={tdStyles}>
                    <span className={repaired ? repairedTextStyles : passTextStyles}>
                      {repaired ? "AA Repaired" : "AA Verified"}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {contrastAudit.length > 0 ? (
        <div className={auditGridStyles}>
          {contrastAudit.map((entry) => (
            <div key={`${entry.mode}-${entry.pair}`} className={auditRowCardStyles}>
              <div className={auditTopStyles}>
                <span className={auditPairStyles}>
                  {entry.mode === "dark" ? "Dark" : "Light"} / {entry.pair}
                </span>
                <span className={auditRatioStyles}>{entry.ratio.toFixed(2)}:1</span>
              </div>
              <div className={auditMetaStyles}>
                {entry.foreground} on {entry.background} (min {entry.minRequired}:1
                {entry.repaired ? ", repaired" : ""})
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <Card
        title="Generated Token Artifacts"
        description="Copy or download the semantic token layer immediately, or export the full branded component kit below."
      >
        <Tabs items={artifactTabs} defaultValue="panda" />
      </Card>
    </section>
  )
}
