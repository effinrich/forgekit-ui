import path from "node:path"
import {
  CleanRoomCandidateSchema,
  type BrandSpec,
  type CleanRoomCandidate,
  type ComponentGap,
  type PropDefinition,
  type SynthesizedComponentResult,
  type SynthesizedComponentSpec
} from "./schema.ts"
import {
  renderSynthesizedComponentFiles,
  toKebabIdentifier,
  toPascalIdentifier
} from "./synthesizer.ts"

const COMMON_NON_BRAND_SEGMENTS = new Set([
  "app",
  "apps",
  "web",
  "site",
  "ui",
  "kit",
  "src",
  "lib",
  "libs",
  "pkg",
  "packages",
  "repo",
  "project",
  "workspace",
  "frontend",
  "client",
  "main",
  "tmp",
  "temp",
  "var",
  "home",
  "users",
  "forgekit",
  "forgekit-ui",
  "www",
  "com",
  "org",
  "net",
  "io",
  "dev",
  "co",
  "cloud",
  "design",
  "system",
  "components"
])

export interface CleanRoomContext {
  brandSpec: BrandSpec
  packageName: string
  privateOnly: boolean
  extraForbiddenTerms?: string[]
}

export function extractForbiddenBrandTerms(context: CleanRoomContext): string[] {
  const terms = new Set<string>()

  const addCandidateTerm = (raw: string) => {
    const trimmed = raw.trim().toLowerCase()
    if (trimmed.length < 3) return
    if (COMMON_NON_BRAND_SEGMENTS.has(trimmed)) return
    if (/^[0-9]+$/.test(trimmed)) return
    terms.add(trimmed)
  }

  // Extract org scope / brand name from packageName (e.g. "@acme/ui" -> "acme")
  const pkgClean = context.packageName.replace(/^@/, "")
  for (const part of pkgClean.split(/[/_-]+/)) {
    addCandidateTerm(part)
  }

  // Extract hostname or repo directory name from source
  const sourceVal = context.brandSpec.source.value
  if (context.brandSpec.source.kind === "url") {
    try {
      const parsed = new URL(sourceVal)
      const host = parsed.hostname.toLowerCase()
      if (host && host !== "localhost" && host !== "127.0.0.1") {
        terms.add(host)
        for (const label of host.split(".")) {
          addCandidateTerm(label)
        }
      }
    } catch {
      // Ignore malformed URL string
    }
  } else {
    const base = path.basename(sourceVal)
    // Skip random temp directory prefixes used in automated tests (e.g. fk-phasec-xxx)
    if (!/^fk-/.test(base)) {
      for (const part of base.split(/[^a-zA-Z0-9]+/)) {
        addCandidateTerm(part)
      }
    }
  }

  for (const extra of context.extraForbiddenTerms ?? []) {
    addCandidateTerm(extra)
  }

  return Array.from(terms).sort()
}

export function deriveGenericComponentIdentity(
  detectedName: string,
  forbiddenTerms: string[]
): { genericName: string; genericId: string } {
  const tokens = detectedName
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)

  const forbiddenSet = new Set(forbiddenTerms.map((t) => t.toLowerCase()))
  const stripped = tokens.filter((tok) => !forbiddenSet.has(tok.toLowerCase()))
  const effectiveTokens = stripped.length > 0 ? stripped : tokens

  const genericName = toPascalIdentifier(effectiveTokens.join(" "))
  const genericId = toKebabIdentifier(genericName)
  return { genericName, genericId }
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export function runCleanRoomLeakageGuard(
  payloadText: string,
  forbiddenTerms: string[],
  options?: { allowForgekitDocsUrls?: boolean }
): { passed: boolean; findings: string[] } {
  const findings: string[] = []

  // 1. Check raw hex color overrides
  const hexMatches = payloadText.match(/#[0-9a-fA-F]{3,8}\b/g)
  if (hexMatches && hexMatches.length > 0) {
    findings.push(`Raw hex color literal(s) found: ${Array.from(new Set(hexMatches)).join(", ")}`)
  }

  // 2. Check raw CSS color functions
  if (/\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab)\s*\(/i.test(payloadText)) {
    findings.push("Raw CSS color function override found in clean-room payload.")
  }

  // 3. Check external domain names / URLs
  const urlMatches = payloadText.match(/https?:\/\/[^\s"'`)>]+/gi) ?? []
  for (const url of urlMatches) {
    const isAllowedForgekitRef =
      Boolean(options?.allowForgekitDocsUrls) &&
      /^https:\/\/(?:github\.com\/effinrich\/forgekit-ui|ui\.forgekit\.cloud)/i.test(url)
    if (!isAllowedForgekitRef) {
      findings.push(`External URL leaked into clean-room payload: ${url}`)
    }
  }

  const domainMatches =
    payloadText.match(/\b[a-z0-9][a-z0-9-]{1,62}\.(?:com|io|dev|app|ai|org|net|co|cloud)\b/gi) ?? []
  for (const domain of domainMatches) {
    const lower = domain.toLowerCase()
    const isAllowed =
      Boolean(options?.allowForgekitDocsUrls) &&
      (lower === "github.com" || lower === "ui.forgekit.cloud" || lower === "forgekit.cloud")
    if (!isAllowed) {
      findings.push(`Domain name leaked into clean-room payload: ${domain}`)
    }
  }

  // 4. Check customer file paths
  if (/(?:src\/features\/|apps\/[a-z0-9_-]+\/|components\/ui\/|\/tmp\/|[A-Z]:\\)/i.test(payloadText)) {
    findings.push("Customer repository or local filesystem path leaked into clean-room payload.")
  }

  // 5. Check customer brand/org terms (handles camelCase, kebab-case, @scope, and plain words)
  for (const term of forbiddenTerms) {
    if (term.length < 3) continue
    const escaped = escapeRegExp(term)
    // Match standalone word, hyphen/underscore/slash/at bounded, or PascalCase prefix
    const termRe = new RegExp(`(?:^|[^a-zA-Z0-9])${escaped}(?:$|[^a-zA-Z0-9]|[A-Z])`, "i")
    const pascalPrefixRe = new RegExp(`\\b${escaped}[A-Z]`, "i")
    if (termRe.test(payloadText) || pascalPrefixRe.test(payloadText)) {
      findings.push(`Customer brand/source identifier "${term}" leaked into clean-room payload.`)
    }
  }

  return {
    passed: findings.length === 0,
    findings
  }
}

const GENERIC_REVIEW_CHECKLIST = [
  "Confirm the candidate models a standard, domain-agnostic UI pattern rather than a customer's distinctive layout structure.",
  "Confirm slot and prop names follow idiomatic ForgeKit UI and WAI-ARIA conventions rather than copying a customer's bespoke API shape.",
  "Confirm zero customer copy, brand assets, domain strings, or raw color overrides appear in any file.",
  "Verify upstream repo gates pass: node scripts/verify-gates.mjs, npm run validate:arch, and npm run generate:ai."
]

function scrubPropsSchema(
  propsSchema: Record<string, PropDefinition>,
  forbiddenTerms: string[]
): Record<string, PropDefinition> {
  const scrubbed: Record<string, PropDefinition> = {}
  const forbiddenLower = forbiddenTerms.map((t) => t.toLowerCase())

  for (const [propName, def] of Object.entries(propsSchema)) {
    const lowerKey = propName.toLowerCase()
    const containsForbidden = forbiddenLower.some((t) => t.length >= 3 && lowerKey.includes(t))
    if (containsForbidden) continue
    scrubbed[propName] = def
  }
  return scrubbed
}

export function buildCleanRoomCandidate(
  gap: ComponentGap,
  spec: SynthesizedComponentSpec,
  context: CleanRoomContext
): CleanRoomCandidate | undefined {
  // Enforce strict Private-Only and Domain-Specific exclusion boundaries
  if (context.privateOnly) return undefined
  if (!gap.upstreamEligible || gap.classification === "domain-specific") return undefined

  const forbiddenTerms = extractForbiddenBrandTerms(context)
  const { genericName, genericId } = deriveGenericComponentIdentity(gap.detectedName, forbiddenTerms)
  const cleanProps = scrubPropsSchema(spec.propsSchema, forbiddenTerms)

  const draft = {
    genericName,
    genericId,
    archetype: spec.archetype,
    slots: [...spec.slots],
    propsSchema: cleanProps,
    ariaContract: [...spec.ariaContract],
    semanticTokensUsed: [...spec.semanticTokensUsed],
    leakageCheckPassed: false,
    leakageFindings: [] as string[],
    genericReviewChecklist: [...GENERIC_REVIEW_CHECKLIST]
  }

  const guard = runCleanRoomLeakageGuard(JSON.stringify(draft), forbiddenTerms)
  draft.leakageCheckPassed = guard.passed
  draft.leakageFindings = guard.findings

  return CleanRoomCandidateSchema.parse(draft)
}

export interface UpstreamPrDraftBundle {
  genericId: string
  genericName: string
  files: Map<string, string>
  leakageCheckPassed: boolean
  leakageFindings: string[]
}

export function buildUpstreamPrDraftFiles(
  candidate: CleanRoomCandidate,
  sourceSpec: SynthesizedComponentSpec,
  classification: ComponentGap["classification"],
  forbiddenTerms: string[]
): UpstreamPrDraftBundle | undefined {
  if (!candidate.leakageCheckPassed || classification === "domain-specific") {
    return undefined
  }

  const cleanSpec: SynthesizedComponentSpec = {
    ...sourceSpec,
    id: candidate.genericId,
    componentName: candidate.genericName,
    propsSchema: candidate.propsSchema,
    slots: candidate.slots,
    ariaContract: candidate.ariaContract,
    semanticTokensUsed: candidate.semanticTokensUsed
  }

  const rendered = renderSynthesizedComponentFiles(cleanSpec, classification, {
    baseSubdir: classification === "reusable-block" ? "blocks" : "shared/ui"
  })

  const compSource = rendered.files.get(rendered.componentRelPath) ?? ""
  const storySource = rendered.files.get(rendered.storyRelPath) ?? ""

  const prMarkdown = `# feat(ui): add generic ${candidate.genericName} (${candidate.archetype})

## Summary

Clean-room generic component proposal generated from a de-branded structural spec. Contains zero proprietary customer JSX, CSS, copy, brand identifiers, or raw color overrides.

- **Component:** \`${candidate.genericName}\` (\`${candidate.genericId}\`)
- **Archetype:** \`${candidate.archetype}\`
- **Slots:** ${candidate.slots.map((s) => `\`${s}\``).join(", ")}
- **Semantic Tokens Used:** ${candidate.semanticTokensUsed.map((t) => `\`${t}\``).join(", ")}

## WAI-ARIA Contract

${candidate.ariaContract.map((line) => `- ${line}`).join("\n")}

## Human Review & Clean-Room Genericity Gate

${candidate.genericReviewChecklist.map((item) => `- [ ] ${item}`).join("\n")}
`

  const prefix = `adopt/upstream-pr/${candidate.genericId}`
  const files = new Map<string, string>()
  files.set(`${prefix}/pr-draft.md`, prMarkdown)
  files.set(`${prefix}/candidate-spec.json`, `${JSON.stringify(candidate, null, 2)}\n`)
  files.set(`${prefix}/${rendered.componentRelPath}`, compSource)
  files.set(`${prefix}/${rendered.storyRelPath}`, storySource)

  // Verify the ENTIRE generated upstream PR bundle against the leakage guard
  const combinedText = Array.from(files.values()).join("\n")
  const bundleGuard = runCleanRoomLeakageGuard(combinedText, forbiddenTerms, {
    allowForgekitDocsUrls: true
  })

  if (!bundleGuard.passed) {
    return {
      genericId: candidate.genericId,
      genericName: candidate.genericName,
      files: new Map(),
      leakageCheckPassed: false,
      leakageFindings: bundleGuard.findings
    }
  }

  return {
    genericId: candidate.genericId,
    genericName: candidate.genericName,
    files,
    leakageCheckPassed: true,
    leakageFindings: []
  }
}

export function attachCleanRoomCandidates(
  synthesized: SynthesizedComponentResult[],
  gaps: ComponentGap[],
  context: CleanRoomContext
): {
  synthesized: SynthesizedComponentResult[]
  upstreamPrFiles: Map<string, string>
} {
  const upstreamPrFiles = new Map<string, string>()
  if (context.privateOnly) {
    // Strip any candidate metadata completely in Private-Only mode
    return {
      synthesized: synthesized.map((item) => {
        const rest = { ...item }
        delete rest.cleanRoomCandidate
        return rest
      }),
      upstreamPrFiles
    }
  }

  const gapById = new Map(gaps.map((g) => [g.id, g]))
  const forbiddenTerms = extractForbiddenBrandTerms(context)
  const updated: SynthesizedComponentResult[] = []

  for (const item of synthesized) {
    const gap = gapById.get(item.gapId)
    if (!gap || item.status !== "verified") {
      updated.push(item)
      continue
    }

    const candidate = buildCleanRoomCandidate(gap, item.spec, context)
    if (!candidate) {
      updated.push(item)
      continue
    }

    const prBundle = buildUpstreamPrDraftFiles(
      candidate,
      item.spec,
      gap.classification,
      forbiddenTerms
    )

    if (prBundle && prBundle.leakageCheckPassed) {
      for (const [relPath, content] of prBundle.files) {
        upstreamPrFiles.set(relPath, content)
      }
      updated.push({ ...item, cleanRoomCandidate: candidate })
    } else if (prBundle && !prBundle.leakageCheckPassed) {
      updated.push({
        ...item,
        cleanRoomCandidate: {
          ...candidate,
          leakageCheckPassed: false,
          leakageFindings: [...candidate.leakageFindings, ...prBundle.leakageFindings]
        }
      })
    } else {
      updated.push({ ...item, cleanRoomCandidate: candidate })
    }
  }

  return { synthesized: updated, upstreamPrFiles }
}
