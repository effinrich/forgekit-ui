import assert from "node:assert/strict"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"
import {
  buildCleanRoomCandidate,
  buildUpstreamPrDraftFiles,
  deriveGenericComponentIdentity,
  extractForbiddenBrandTerms,
  runCleanRoomLeakageGuard
} from "./clean-room.ts"
import { parseAdoptArgs, runAdopt } from "./cli.ts"
import { extractBrandFromRepo } from "./repo-extractor.ts"
import type { BrandSpec, ComponentGap } from "./schema.ts"
import {
  checkComponentInvariants,
  inferComponentSpec,
  renderSynthesizedComponentFiles,
  synthesizeAndVerifyGaps
} from "./synthesizer.ts"

const thisDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(thisDir, "../..")

function makeSampleBrandSpec(): BrandSpec {
  const tmpRepo = mkdtempSync(path.join(os.tmpdir(), "fk-phasec-brand-"))
  try {
    mkdirSync(path.join(tmpRepo, "src"), { recursive: true })
    writeFileSync(
      path.join(tmpRepo, "src/theme.css"),
      `:root {
  --bg-canvas: #0B1120;
  --surface-panel: #131C31;
  --fg-strong: #F8FAFC;
  --fg-default: #E2E8F0;
  --border-default: #334155;
  --brand-primary: #EC4899;
}`
    )
    return extractBrandFromRepo(tmpRepo).brandSpec
  } finally {
    rmSync(tmpRepo, { recursive: true, force: true })
  }
}

describe("adopt/synthesizer (spec inference and ForgeKit invariants)", () => {
  it("infers compiler-compatible specs and emits invariant-clean components across archetypes", () => {
    const gaps: ComponentGap[] = [
      {
        id: "time-range-picker",
        detectedName: "TimeRangePicker",
        classification: "reusable-primitive",
        evidence: { filePaths: ["src/components/TimeRangePicker.tsx"], propsObserved: ["value", "onChange"] },
        arkPrimitiveCandidate: "@ark-ui/react/date-picker",
        upstreamEligible: true
      },
      {
        id: "coachmark-popover",
        detectedName: "CoachmarkPopover",
        classification: "reusable-primitive",
        evidence: { filePaths: ["src/components/CoachmarkPopover.tsx"], propsObserved: ["open", "onOpenChange"] },
        upstreamEligible: true
      },
      {
        id: "step-switcher",
        detectedName: "StepSwitcher",
        classification: "reusable-primitive",
        evidence: { filePaths: ["src/components/StepSwitcher.tsx"], propsObserved: ["items", "activeId"] },
        upstreamEligible: true
      },
      {
        id: "status-toggle",
        detectedName: "StatusToggle",
        classification: "reusable-primitive",
        evidence: { filePaths: ["src/components/StatusToggle.tsx"], propsObserved: ["pressed", "onToggle"] },
        upstreamEligible: true
      },
      {
        id: "activity-feed",
        detectedName: "ActivityFeed",
        classification: "reusable-block",
        evidence: { filePaths: ["src/components/ActivityFeed.tsx"], propsObserved: ["title"] },
        upstreamEligible: true
      }
    ]

    const archetypes = gaps.map((gap) => {
      const spec = inferComponentSpec(gap)
      const rendered = renderSynthesizedComponentFiles(spec, gap.classification)
      const compSrc = rendered.files.get(rendered.componentRelPath) ?? ""
      const storySrc = rendered.files.get(rendered.storyRelPath) ?? ""
      const inv = checkComponentInvariants(compSrc, storySrc)
      assert.equal(inv.passed, true, `Invariants failed for ${gap.detectedName}: ${inv.reasons.join("; ")}`)
      return spec.archetype
    })

    assert.deepEqual(archetypes, [
      "input-control",
      "overlay",
      "navigation",
      "interactive-control",
      "layout-block"
    ])
  })
})

describe("adopt/clean-room (scrubber, leakage guard, and Private-Only boundary)", () => {
  it("strips customer brand prefixes, enforces Private-Only, and catches injected leaks", () => {
    const brandSpec = makeSampleBrandSpec()
    const context = {
      brandSpec: {
        ...brandSpec,
        source: { ...brandSpec.source, kind: "url" as const, value: "https://app.acme.io/dashboard" }
      },
      packageName: "@acme/ui",
      privateOnly: false
    }

    const forbidden = extractForbiddenBrandTerms(context)
    assert.ok(forbidden.includes("acme"))
    assert.ok(forbidden.includes("app.acme.io"))

    const identity = deriveGenericComponentIdentity("AcmeTimeRangePicker", forbidden)
    assert.equal(identity.genericName, "TimeRangePicker")
    assert.equal(identity.genericId, "time-range-picker")

    const gap: ComponentGap = {
      id: "acme-time-range-picker",
      detectedName: "AcmeTimeRangePicker",
      classification: "reusable-primitive",
      evidence: { filePaths: ["src/components/AcmeTimeRangePicker.tsx"], propsObserved: ["value", "onChange"] },
      upstreamEligible: true
    }
    const spec = inferComponentSpec(gap)

    // Standard run produces a clean, leakage-free upstream candidate + draft PR bundle
    const candidate = buildCleanRoomCandidate(gap, spec, context)
    assert.ok(candidate)
    assert.equal(candidate.genericName, "TimeRangePicker")
    assert.equal(candidate.leakageCheckPassed, true)
    assert.equal(candidate.leakageFindings.length, 0)
    assert.ok(candidate.genericReviewChecklist.length >= 3)

    const prDraft = buildUpstreamPrDraftFiles(candidate, spec, gap.classification, forbidden)
    assert.ok(prDraft)
    assert.equal(prDraft.leakageCheckPassed, true)
    assert.ok(prDraft.files.has("adopt/upstream-pr/time-range-picker/pr-draft.md"))
    assert.ok(
      prDraft.files.has(
        "adopt/upstream-pr/time-range-picker/src/shared/ui/time-range-picker/time-range-picker.tsx"
      )
    )

    // Private-Only mode omits candidate completely
    const privateCandidate = buildCleanRoomCandidate(gap, spec, { ...context, privateOnly: true })
    assert.equal(privateCandidate, undefined)

    // Domain-specific gaps are never upstream-eligible
    const domainGap: ComponentGap = {
      id: "acme-billing-header",
      detectedName: "AcmeBillingHeader",
      classification: "domain-specific",
      evidence: { filePaths: ["src/components/AcmeBillingHeader.tsx"], propsObserved: [] },
      upstreamEligible: false
    }
    assert.equal(buildCleanRoomCandidate(domainGap, inferComponentSpec(domainGap), context), undefined)

    // Static leakage guard catches brand strings, domains, hex colors, and repo paths
    const leakyPayload = JSON.stringify({
      name: "AcmeWidget",
      docs: "https://acme.io/widget",
      color: "#EC4899",
      source: "src/features/billing/widget.tsx"
    })
    const guard = runCleanRoomLeakageGuard(leakyPayload, forbidden)
    assert.equal(guard.passed, false)
    assert.ok(guard.findings.length >= 4, `Expected >= 4 leakage findings, got ${guard.findings.length}`)
  })
})

describe("adopt/synthesizer sandbox gate + end-to-end Phase C pipeline", () => {
  it("blocks broken components as failed-partial while verifying and bundling valid ones", async () => {
    const brandSpec = makeSampleBrandSpec()
    const validGap: ComponentGap = {
      id: "filter-bar",
      detectedName: "FilterBar",
      classification: "reusable-primitive",
      evidence: { filePaths: ["src/components/FilterBar.tsx"], propsObserved: ["value", "onChange"] },
      upstreamEligible: true
    }
    const brokenGap: ComponentGap = {
      id: "broken-widget",
      detectedName: "BrokenWidget",
      classification: "reusable-primitive",
      evidence: { filePaths: ["src/components/BrokenWidget.tsx"], propsObserved: [] },
      upstreamEligible: true
    }

    const overrides = new Map([
      [
        "broken-widget",
        {
          componentSource: `export function BrokenWidget(props: any) { return <div style={{ color: "#FF0000" }}>{props.label}</div> }`,
          storySource: `export default { title: "Broken" }`
        }
      ]
    ])

    const bundle = await synthesizeAndVerifyGaps([validGap, brokenGap], {
      brandSpec,
      packageName: "@acme/ui",
      skipBrowserCheck: true,
      pkgRoot: repoRoot,
      overrideFiles: overrides
    })

    const validRes = bundle.results.find((r) => r.gapId === "filter-bar")
    const brokenRes = bundle.results.find((r) => r.gapId === "broken-widget")

    assert.ok(validRes)
    assert.equal(validRes.status, "verified")
    assert.equal(validRes.verification.pandaCssgen, true)
    assert.equal(validRes.verification.oxlint, true)
    assert.equal(validRes.verification.tsc, true)
    assert.ok(bundle.verifiedFiles.has("src/components/filter-bar/filter-bar.tsx"))

    assert.ok(brokenRes)
    assert.equal(brokenRes.status, "failed-partial")
    assert.ok(brokenRes.failureReasons.length > 0)
    assert.equal(bundle.verifiedFiles.has("src/components/broken-widget/broken-widget.tsx"), false)
    assert.equal(
      bundle.verifiedComponentExports.some((e) => e.kebabId === "broken-widget"),
      false
    )
  })

  it("synthesizes, verifies in Chromium, bundles into branded kit, and enforces --private-only", async () => {
    const tmpRoot = mkdtempSync(path.join(os.tmpdir(), "fk-phasec-e2e-"))
    const srcRepo = path.join(tmpRoot, "acme-portal")
    const stdOut = path.join(tmpRoot, "kit-standard")
    const privOut = path.join(tmpRoot, "kit-private")
    try {
      mkdirSync(path.join(srcRepo, "src/components"), { recursive: true })
      writeFileSync(
        path.join(srcRepo, "src/theme.css"),
        `:root {
  --bg-canvas: #0B1120;
  --surface-panel: #131C31;
  --fg-strong: #F8FAFC;
  --fg-default: #E2E8F0;
  --border-default: #334155;
  --brand-primary: #EC4899;
}`
      )
      writeFileSync(
        path.join(srcRepo, "src/components/AcmeTimeRangePicker.tsx"),
        `export interface AcmeTimeRangePickerProps { value?: string; onChange?: (v: string) => void }
export function AcmeTimeRangePicker(_props: AcmeTimeRangePickerProps) { return null }`
      )
      writeFileSync(
        path.join(srcRepo, "src/components/AcmeStatusToggle.tsx"),
        `export interface AcmeStatusToggleProps { pressed?: boolean; onToggle?: (v: boolean) => void }
export function AcmeStatusToggle(_props: AcmeStatusToggleProps) { return null }`
      )
      writeFileSync(
        path.join(srcRepo, "src/components/AcmeBillingHeader.tsx"),
        `export function AcmeBillingHeader() { return null }`
      )

      // 1. Standard mode: synthesizes + runs real Playwright Chromium audit + emits clean-room upstream PR drafts
      const stdArgs = parseAdoptArgs([
        "--repo",
        srcRepo,
        "--out",
        stdOut,
        "--pkg",
        "@acme/ui",
        "--format",
        "dir",
        "--framework",
        "react",
        "--synthesize-gaps"
      ])
      const stdRun = await runAdopt(stdArgs)
      assert.ok(stdRun.result.synthesized)
      assert.equal(stdRun.result.synthesized.length, 2)

      for (const synth of stdRun.result.synthesized) {
        assert.equal(synth.status, "verified", `Failed reasons: ${synth.failureReasons.join("; ")}`)
        assert.equal(synth.verification.pandaCssgen, true)
        assert.equal(synth.verification.oxlint, true)
        assert.equal(synth.verification.tsc, true)
        assert.equal(synth.verification.storybookPlay, true)
        assert.equal(synth.verification.a11yViolations, 0)
        assert.ok(synth.cleanRoomCandidate)
        assert.equal(synth.cleanRoomCandidate.leakageCheckPassed, true)
        assert.equal(synth.cleanRoomCandidate.genericName.toLowerCase().includes("acme"), false)
      }

      // Customer kit exports synthesized components directly
      const compIndex = readFileSync(path.join(stdOut, "src/components/index.ts"), "utf8")
      assert.ok(compIndex.includes("AcmeTimeRangePicker"))
      assert.ok(compIndex.includes("AcmeStatusToggle"))
      assert.equal(compIndex.includes("AcmeBillingHeader"), false)

      // Clean-room upstream PR drafts exist and contain zero customer brand leaks
      const upstreamPrPath = path.join(stdOut, "adopt/upstream-pr/time-range-picker/pr-draft.md")
      assert.ok(existsSync(upstreamPrPath), "Expected clean-room upstream PR draft on disk")
      const prText = readFileSync(upstreamPrPath, "utf8")
      assert.equal(/acme/i.test(prText), false)
      assert.equal(/#[0-9a-fA-F]{6}/.test(prText), false)

      // 2. Private-Only mode: bundles components for customer but emits ZERO upstream candidates or PR files
      const privArgs = parseAdoptArgs([
        "--repo",
        srcRepo,
        "--out",
        privOut,
        "--pkg",
        "@acme/ui",
        "--format",
        "dir",
        "--framework",
        "react",
        "--synthesize-gaps",
        "--private-only",
        "--skip-synth-browser"
      ])
      const privRun = await runAdopt(privArgs)
      assert.equal(privRun.result.privateOnly, true)
      assert.ok(privRun.result.synthesized && privRun.result.synthesized.length === 2)
      for (const synth of privRun.result.synthesized) {
        assert.equal(synth.status, "verified")
        assert.equal(synth.cleanRoomCandidate, undefined)
      }
      assert.equal(existsSync(path.join(privOut, "adopt/upstream-pr")), false)
      const privReport = readFileSync(path.join(privOut, "adopt/report.md"), "utf8")
      assert.ok(privReport.includes("Private-Only"))
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true })
    }
  })
})
