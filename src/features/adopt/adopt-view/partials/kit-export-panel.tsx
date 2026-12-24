import { ArrowUpRight, Package, ShieldCheck } from "lucide-react"
import { css } from "styled-system/css"
import {
  Alert,
  Button,
  Card,
  Clipboard,
  Input,
  SegmentGroup,
  Switch
} from "../../../../shared/ui"
import { FRAMEWORK_OPTIONS } from "../../consts"
import type { AdoptWorkerStatusDto, CheckoutResponseDto, TargetFrameworkId } from "../../types"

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
  maxWidth: "62ch"
})

const gridStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "1.15fr 0.85fr" },
  gap: "4"
})

const stackStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "4"
})

const fieldLabelStyles = css({
  display: "block",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
  mb: "1.5"
})

const switchListStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  p: "3.5",
  borderRadius: "md",
  bg: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default"
})

const switchHintStyles = css({
  fontSize: "xs",
  color: "fg.muted",
  mt: "0.5",
  pl: "12"
})

const actionsRowStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3"
})

const checklistStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  m: "0",
  p: "0",
  listStyle: "none",
  fontSize: "xs",
  color: "fg.default"
})

const checklistItemStyles = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "2",
  lineHeight: "1.5"
})

const iconAccent = css({ w: "4", h: "4", color: "accent.hover", flexShrink: 0, mt: "0.5" })
const iconSm = css({ w: "4", h: "4" })

const checkoutLinkStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  mt: "2",
  fontSize: "xs",
  fontWeight: "600",
  color: "accent.hover",
  textDecoration: "underline"
})

interface KitExportPanelProps {
  packageName: string
  framework: TargetFrameworkId
  onFrameworkChange: (value: TargetFrameworkId) => void
  includeFigma: boolean
  onIncludeFigmaChange: (checked: boolean) => void
  includePaper: boolean
  onIncludePaperChange: (checked: boolean) => void
  synthesizeGaps: boolean
  onSynthesizeGapsChange: (checked: boolean) => void
  privateOnly: boolean
  onPrivateOnlyChange: (checked: boolean) => void
  exportToken: string
  onExportTokenChange: (value: string) => void
  workerStatus: AdoptWorkerStatusDto | null
  cliCommand: string
  isPackaging: boolean
  packageMessage: string | null
  packageError: string | null
  onDownloadZip: () => void
  isStartingCheckout: boolean
  checkoutResult: CheckoutResponseDto | null
  checkoutError: string | null
  onStartCheckout: (tier: "pro-export" | "team-migration") => void
}

export function KitExportPanel({
  packageName,
  framework,
  onFrameworkChange,
  includeFigma,
  onIncludeFigmaChange,
  includePaper,
  onIncludePaperChange,
  synthesizeGaps,
  onSynthesizeGapsChange,
  privateOnly,
  onPrivateOnlyChange,
  exportToken,
  onExportTokenChange,
  workerStatus,
  cliCommand,
  isPackaging,
  packageMessage,
  packageError,
  onDownloadZip,
  isStartingCheckout,
  checkoutResult,
  checkoutError,
  onStartCheckout
}: KitExportPanelProps) {
  return (
    <section id="adopt-package" className={sectionStyles} aria-labelledby="adopt-package-heading">
      <div>
        <h2 id="adopt-package-heading" className={sectionTitleStyles}>
          Branded Kit ZIP & Design Deliverables
        </h2>
        <p className={sectionDescStyles}>
          Package your extracted brand tokens into a deterministic ZIP containing a pre-wired Panda
          CSS v2 workspace, Storybook stories, Figma Variables JSON, Paper artboards, and verified
          synthesized gap components.
        </p>
      </div>

      <div className={gridStyles}>
        <Card
          title="Configure Branded Package"
          description={`Target package name: ${packageName || "forgekit-ui"}`}
        >
          <div className={stackStyles}>
            <div>
              <span className={fieldLabelStyles}>Target Framework & Workspace</span>
              <SegmentGroup
                value={framework}
                onValueChange={(next) => {
                  const found = FRAMEWORK_OPTIONS.find((opt) => opt.value === next)
                  if (found) onFrameworkChange(found.value)
                }}
                options={FRAMEWORK_OPTIONS}
              />
            </div>

            <div className={switchListStyles}>
              <div>
                <Switch
                  label="Include Figma Variables JSON & design spec"
                  checked={includeFigma}
                  onCheckedChange={onIncludeFigmaChange}
                />
                <p className={switchHintStyles}>
                  Emits design/figma/figma-variables.json with Obsidian Dark and Alabaster Light
                  modes.
                </p>
              </div>
              <div>
                <Switch
                  label="Include Paper.design artboards & tokens"
                  checked={includePaper}
                  onCheckedChange={onIncludePaperChange}
                />
                <p className={switchHintStyles}>
                  Generates branded Paper.design artboard HTML templates and token manifests.
                </p>
              </div>
              <div>
                <Switch
                  label="Synthesize missing custom components (--synthesize-gaps)"
                  checked={synthesizeGaps}
                  onCheckedChange={onSynthesizeGapsChange}
                />
                <p className={switchHintStyles}>
                  Builds Panda sva + Ark UI components for detected gaps, verified in an isolated
                  Chromium sandbox.
                </p>
              </div>
              <div>
                <Switch
                  label="Private-only gap synthesis (--private-only)"
                  checked={privateOnly}
                  onCheckedChange={onPrivateOnlyChange}
                />
                <p className={switchHintStyles}>
                  Keeps synthesized gap components strictly inside your branded ZIP with zero
                  clean-room upstream PR candidates.
                </p>
              </div>
            </div>

            {workerStatus?.exportGateEnabled ? (
              <div>
                <label htmlFor="adopt-export-token" className={fieldLabelStyles}>
                  Pro Export Token
                </label>
                <Input
                  id="adopt-export-token"
                  type="password"
                  placeholder="Enter your Pro export token"
                  value={exportToken}
                  onChange={(event) => onExportTokenChange(event.target.value)}
                />
              </div>
            ) : null}

            <Clipboard
              label="Equivalent CLI command (local or CI)"
              value={cliCommand}
              copyLabel="Copy CLI"
            />

            <div className={actionsRowStyles}>
              <Button
                variant="solid"
                disabled={isPackaging}
                onClick={onDownloadZip}
              >
                <Package className={iconSm} aria-hidden="true" />
                {isPackaging ? "Packaging Branded ZIP..." : "Download Branded Kit (.zip)"}
              </Button>
              <Button
                variant="outline"
                disabled={isStartingCheckout}
                onClick={() => onStartCheckout("pro-export")}
              >
                {isStartingCheckout ? "Starting Checkout..." : "Pro Kit Checkout ($149)"}
              </Button>
            </div>

            {packageMessage ? (
              <Alert tone="success" title="Branded kit archive ready" description={packageMessage} />
            ) : null}

            {packageError ? (
              <Alert tone="danger" title="Export blocked or unavailable" description={packageError} />
            ) : null}

            {checkoutError ? (
              <Alert tone="danger" title="Checkout error" description={checkoutError} />
            ) : null}

            {checkoutResult ? (
              <Alert
                tone={checkoutResult.mode === "stripe" ? "success" : "info"}
                title={
                  checkoutResult.mode === "stripe"
                    ? "Stripe Checkout session created"
                    : "Server-side Stripe configuration needed"
                }
                description={
                  checkoutResult.mode === "stripe"
                    ? "Your hosted Stripe Checkout session is ready."
                    : checkoutResult.message
                }
              >
                {checkoutResult.checkoutUrl ? (
                  <a
                    href={checkoutResult.checkoutUrl}
                    rel="noreferrer"
                    className={checkoutLinkStyles}
                  >
                    Continue to Stripe Checkout
                    <ArrowUpRight className={iconSm} aria-hidden="true" />
                  </a>
                ) : null}
              </Alert>
            ) : null}
          </div>
        </Card>

        <Card
          title="What Ships Inside the Branded ZIP"
          description="Verified against real consuming Vite + Panda CSS extraction."
        >
          <ul className={checklistStyles}>
            <li className={checklistItemStyles}>
              <ShieldCheck className={iconAccent} aria-hidden="true" />
              <span>
                <strong>Pre-wired Panda CSS v2 build:</strong> Includes panda.config.ts,
                src/brand/brand.preset.ts, and src/styles/brand-tokens.css so consuming apps always
                emit full ForgeKit CSS utilities.
              </span>
            </li>
            <li className={checklistItemStyles}>
              <ShieldCheck className={iconAccent} aria-hidden="true" />
              <span>
                <strong>Dual-mode brand parity:</strong> Both Obsidian Dark and Alabaster Light
                modes are pre-populated with your extracted palette and WCAG AA contrast repairs.
              </span>
            </li>
            <li className={checklistItemStyles}>
              <ShieldCheck className={iconAccent} aria-hidden="true" />
              <span>
                <strong>Storybook & adoption report:</strong> Includes Storybook 11 config,
                colocated component stories, and adopt/report.md.
              </span>
            </li>
            <li className={checklistItemStyles}>
              <ShieldCheck className={iconAccent} aria-hidden="true" />
              <span>
                <strong>Clean-room gap protection:</strong> Synthesized components run through a
                static leakage guard (zero brand domains, hex literals, or customer identifiers)
                before any upstream candidate is staged.
              </span>
            </li>
            <li className={checklistItemStyles}>
              <ShieldCheck className={iconAccent} aria-hidden="true" />
              <span>
                <strong>Deterministic archive bytes:</strong> Stable entry ordering and fixed ZIP
                timestamps guarantee reproducible checksums in CI pipelines.
              </span>
            </li>
          </ul>
        </Card>
      </div>
    </section>
  )
}
