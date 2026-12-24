# Brand Adoption, Migration & Missing-Component Flywheel Specification (SDD)

## Goal

Enable teams migrating from an existing UI stack to point ForgeKit UI at a **live site URL** or a **source repository** (via web UI, CLI, or GitHub App) and receive:

1. Their existing brand's visual system (surfaces, borders, text hierarchy, accents, radii, shadows, typography, dark/light modes) extracted into a typed `createForgekitPreset()` config and W3C DTCG tokens.
2. A fully branded, open-code **ForgeKit UI component kit** (ZIP archive or generated GitHub repository) pre-wired for React frameworks first (Vite, Next.js, React Router, Nx, Turborepo), graduating to **Vue 3** and **Svelte 5** via the cross-framework component compiler (`specs/component-compiler-roadmap.md`).
3. Matching branded **Paper (`paper.design`)** and **Figma** design-system deliverables generated from the same tokens and rendered components.
4. **On-demand custom component synthesis:** when the analyzer encounters a reusable UI component not yet in ForgeKit UI's 85-component catalog, it generates, tests, and includes that component for the customer immediately, while routing a de-branded, clean-room generic spec into a gated upstream PR pipeline to permanently expand `forgekit-ui`.

---

## Core Architectural Split (What Works vs What to Avoid)

- **URL input -> Branded Design System & Kit (Supported):** A live URL exposes computed styles, DOM surface roles, contrast pairs, radii, shadows, and typography. It is sufficient to generate an accurate branded ForgeKit UI kit, Storybook, Paper artboards, and Figma tokens. It is **not** sufficient to rewrite application state, routing, or backend logic; URL mode intentionally never attempts a full-site rewrite.
- **Repository input -> Branded Kit + Incremental Migration PRs (Supported):** A React/Next.js/Vite repository exposes theme configs, CSS variables, Tailwind configs, third-party UI imports (`@mui/*`, `@chakra-ui/*`, `@radix-ui/*`, shadcn, Mantine, Ant), and local custom components. Migration runs incrementally (token extraction + branded workspace library first, then scoped PRs per component/route) rather than an unreviewable one-shot rewrite.

---

## Pipeline Architecture (5 Stages)

### Stage 1: Brand & Component Inventory Extraction (`npx forgekit-ui adopt`)

- **URL Extractor (`--url <https://...>`):**
  - Renders the target URL in headless Chromium (Playwright) across desktop (`1440px`) and mobile (`390px`) viewports, plus `prefers-color-scheme: dark` and `light` where supported.
  - Uses a **two-layer CDP + DOM inspection pipeline** (`page.context().newCDPSession(page)`):
    1. **Matched-rule & token-name inspection (`CSS.getMatchedStylesForNode` + `:root` / `[data-theme]` custom property scan):** Inspects winning CSS declarations on key UI elements directly via Chromium DevTools Protocol (which also reads cross-origin stylesheets where `sheet.cssRules` throws `SecurityError`). When a declaration references a CSS custom property (e.g. `var(--brand-primary)`, `var(--surface-panel)`, `var(--border-subtle)`, `var(--radius-md)`), the extractor records **both** the exact resolved color/value and the original variable name, matching naming patterns (`primary`/`accent`/`brand`, `bg`/`surface`/`canvas`/`panel`, `fg`/`text`/`muted`, `border`/`divider`, `danger`/`error`/`success`/`warning`) to ForgeKit semantic slots with high confidence and preserving the customer's original token aliases in export metadata.
    2. **Element-level true computed-style & pseudo-state inspection (`getComputedStyle` + `CSS.forcePseudoState`):** For sites using compiled atomic classes or CSS-in-JS without semantic custom properties, samples the true rendered values (skipping transparent `rgba(0,0,0,0)` wrappers, `<img>`, and decorative `<svg>` fills) across semantic DOM roles:
       - `bg.canvas` (`html`/`body` effective painted background), `bg.panel` (cards, modals, headers, nav surfaces), `bg.subtle` (inputs, chips, muted containers).
       - `fg.strong` (`h1`–`h3`), `fg.default` (`p`, body copy), `fg.muted` (captions, secondary labels, placeholders).
       - `border.default` / `border.strong` (inputs, cards, dividers).
       - `accent.default` / `accent.fg` (primary `<button>`, CTA links) plus `accent.hover` and focus-ring styles captured via `CSS.forcePseudoState(["hover"])` and `CSS.forcePseudoState(["focus-visible"])`.
       - `radii` (modal/card/button/input `borderRadius` distribution), `shadows`, and `fonts` (`display`, `heading`, `sans`, `mono`).
    3. **CSS Color 4 normalization:** Converts resolved `rgb()`, `hsl()`, `oklch()`, `lab()`, and `color(display-p3 ...)` values into canonical sRGB hex + OKLCH before contrast calculation and ramp synthesis.
  - **Hosted security guardrails (SSRF & abuse prevention):** When invoked from a hosted web endpoint, resolve DNS prior to navigation and block loopback (`127.0.0.0/8`, `::1`), private networks (RFC1918, `fc00::/7`), link-local / cloud metadata (`169.254.0.0/16`, `fe80::/10`), and non-`http(s)` schemes. Enforce a 15-second navigation timeout, max response size, and per-IP rate limits.
- **Repository Extractor (`--repo <path | owner/repo>`):**
  - Uses `oxc-parser` (matching `scripts/generate-ai-artifacts.ts`) plus CSS/JSON parsers to extract:
    - Design tokens from `tailwind.config.*`, CSS `:root` / `[data-theme]` custom properties, Panda/Chakra/MUI/Mantine theme files, or existing DTCG JSON.
    - **Component Usage Inventory:** every imported external UI primitive and local reusable component under `components/` or `ui/`, mapped against `public/registry.json` (85 components + 10 blocks) into:
      - `matched`: direct ForgeKit UI equivalents (with prop-mapping notes).
      - `gaps`: reusable UI patterns present in the customer repo that ForgeKit UI does not yet ship.

### Stage 2: Normalized `BrandSpec` & Contrast-Safe Preset Generation

- Validates extracted tokens through a strict Zod v4 `BrandSpec` schema with per-token confidence scores, provenance (DOM selector, matched CSS custom property name, or source file), and optional customer alias mappings (e.g. mapping ForgeKit `accent.default` back to `--brand-primary`).
- Runs **WCAG 2.1 AA contrast verification and automatic repair** (`>= 4.5:1` for body text, `>= 3.0:1` for large text, borders, and interactive controls), deriving a clean companion dark or light mode when the source site only implements one theme.
- Compiles `BrandSpec` into:
  - `panda.config.ts` snippet using `createForgekitPreset(...)` (plus exact semantic token overrides when custom brand ramps go beyond built-in presets).
  - `tokens.dtcg.json` (W3C DTCG) and `tokens.css`.
  - Live Theme Builder preview link (`#/docs/themes?...`) so users inspect all 85 ForgeKit components in their brand immediately.

### Stage 3: Missing-Component Gap Synthesizer & Upstream Kit Flywheel

When Stage 1 detects a component ForgeKit UI does not yet have:

1. **Reusability Classification:**
   - Classifies each gap as `reusable-primitive`, `reusable-block`, or `domain-specific` (business-specific views like `AcmeBillingHeader` stay local to the customer and are never candidates for upstreaming).
2. **Spec-Driven Synthesis (Customer Perk):**
   - Infers a declarative component spec (compatible with `specs/component-compiler-roadmap.md`): archetype, slots, typed `*Props` + defaults, controlled/uncontrolled bindings, keyboard/ARIA contract, and Ark UI v5 / Zag.js primitive mapping if available.
   - Generates the component following all ForgeKit UI invariants:
     - Directly callable with typed `*Props` + `Object.assign` compound sub-parts (`Component.Root`, etc.).
     - Static Panda CSS v2 `cva`/`sva` recipe with `NoInlineStyle<P>` (zero inline styles).
     - Co-located Storybook story with interactive `play` test and `addon-a11y` check.
   - Runs a strict local/sandbox verification gate (`panda cssgen`, `oxlint --deny-warnings`, `tsc --noEmit`, Vitest Browser Chromium + a11y) before including the synthesized component in the customer's deliverable. If synthesis fails verification after bounded retries, emit an explicit partial-report note instead of shipping broken code.
3. **Clean-Room Upstream Pipeline (Permanent Kit Growth):**
   - **IP & Confidentiality Boundary:** Never copy proprietary customer JSX, CSS, copy, icons, brand names, or business logic into `forgekit-ui`. Only the **de-branded, generic structural spec** (slots, prop types, ARIA behavior, generic placeholder copy, canonical semantic token names like `bg.panel` and `accent.default`) is eligible for upstreaming. Here **generic** means a standard, domain-agnostic UI pattern expressed in idiomatic ForgeKit slot/prop and WAI-ARIA conventions, rather than reproducing a customer's distinctive layout structure, proprietary composition, or bespoke API shape (v1 automated checks catch brand strings, domains, hex overrides, and copied identifiers; structural/API genericity is enforced at the human review gate).
   - **Consent & Tier Controls:** Standard/Pro tiers include clear, explicit opt-in terms allowing de-branded generic component patterns to be contributed to MIT `forgekit-ui`. Enterprise/Agency tiers provide a **Private-Only** toggle that disables upstream submission completely.
   - **Gated Human Review:** Eligible clean-room specs open a draft PR (or candidate queue item) against `effinrich/forgekit-ui` that must pass full repo gates (`node scripts/verify-gates.mjs`, `npm run validate:arch`, `npm run generate:ai`, and owner merge approval) before becoming a permanent ForgeKit UI component.

### Stage 4: Branded Deliverable Packager (ZIP / Repo / Paper / Figma)

Produces a deterministic, versioned bundle from `BrandSpec` + ForgeKit catalog + any verified synthesized components:

- **Branded Open-Code UI Kit (ZIP or new GitHub repo):**
  - Reuses the clean workspace layout from `bin/monorepo-installer.mjs` (`src/components/`, `src/blocks/`, colocated `*.stories.tsx`, 3-line `package.json#exports`, `panda.config.ts`, Storybook config, and `README.md`).
  - Supports standalone React, Next.js, Vite, Nx (`nx-forgekit-ui`), and Turborepo (`@turbo/gen`) layouts.
  - Passes `npm run panda:css`, `npm run lint`, `tsc --noEmit`, `npm run build`, and a real consuming-app production build verifying emitted ForgeKit utility and brand-token CSS out of the box.
- **Paper (`paper.design`) Design System Deliverable:**
  - Runs the `serializeElementForPaper()` / `scripts/export-paper.ts` pipeline against the customer's branded theme, producing their branded 14+ Obsidian/Light (or Brand Dark/Light) artboards, `paper-tokens.json`, clipboard-pasteable HTML, and a ready-to-run `paper:sync` MCP manifest.
- **Figma Design System Deliverable:**
  - Because `.fig` is a proprietary binary format, ships three real, importable Figma assets:
    1. Branded W3C DTCG JSON (`tokens.dtcg.json`) + Figma Variables import payload (compatible with `forgekit-figma-mcp` and Tokens Studio).
    2. Prebuilt static Storybook configured for `story.to.design` one-click Figma component import.
    3. Generated Figma Code Connect stubs and `@effinrich/figma-drift` baseline config.

### Stage 5: Incremental Repo Migration & Multi-Framework Graduation

- **GitHub App / CLI Migration Mode:**
  - Generates `migration-manifest.json` ordering components by dependency depth and blast radius (leaf primitives -> form controls -> overlays -> page blocks).
  - Opens small, isolated PRs (1 component family or 1 route per PR), each verified with `tsc`, `oxlint`, ForgeKit MCP `validate_snippet`, and Playwright before/after visual diff screenshots.
- **Multi-Framework Graduation (Vue 3 & Svelte 5):**
  - Once `specs/component-compiler-roadmap.md` ships deterministic React, Vue 3, and Svelte 5 emitters, Stages 2–4 accept `--target react | vue | svelte` and compile both the base catalog and synthesized custom components to the customer's target framework from one IR.

---

## Packaging & Monetization Tiers

| Tier | Surface | What the User Gets | Pricing Model |
| --- | --- | --- | --- |
| **Free** | Web (`ui.forgekit.cloud`) + CLI (`npx forgekit-ui adopt`) | URL/repo brand extraction, live 85-component Theme Builder preview in their brand, `createForgekitPreset()` snippet, `tokens.css`, `tokens.dtcg.json`, and component migration inventory report. | Free (MIT core, acquisition funnel) |
| **Branded Kit Export (Pro)** | Web download / CLI / GitHub repo push | Complete branded open-code UI kit (ZIP or new GitHub repo, Storybook + Panda preset + Nx/Turbo ready), branded **Paper** artboards/tokens + **Figma** Variables/Storybook-to-Figma pack, plus up to N synthesized custom missing components (clean-room generic pattern opt-in for upstream kit). | One-time per brand export (e.g. $49–$149) or monthly Pro |
| **Migration & Team / Enterprise** | GitHub App + CLI | Incremental component-migration PRs with visual regression diffs, unlimited custom component synthesis, **Private-Only** toggle (zero upstream contribution), and multi-framework output (React, Vue 3, Svelte 5). | Team / Agency subscription |

## Data Contracts & CLI Surface

### CLI Entrypoints (`npx forgekit-ui adopt`)

```bash
# Free local extraction + Theme Builder preview + gap inventory
npx forgekit-ui adopt --url https://example.com
npx forgekit-ui adopt --repo ./path/to/app

# Branded kit + Paper/Figma export + custom component synthesis
npx forgekit-ui adopt --repo ./path/to/app \
  --out ./out/acme-ui \
  --format zip|repo \
  --framework react|next|vite|nx|turbo \
  --target react|vue|svelte \
  --design paper,figma \
  --synthesize-gaps \
  [--private-only]
```

### Core Schemas (Zod v4)

- **`ExtractedToken`**: `{ slot: SemanticSlot; resolvedHex: string; oklch: [number, number, number]; sourceVar?: string; selector?: string; pseudoState?: "default" | "hover" | "focus-visible"; confidence: number; wcagRepaired: boolean }`
- **`BrandSpec`**: `{ version: 1; source: { kind: "url" | "repo"; value: string; capturedAt: string }; modes: { dark: Record<SemanticSlot, ExtractedToken>; light: Record<SemanticSlot, ExtractedToken> }; typography: { display: string; heading: string; sans: string; mono: string }; radii: Record<string, string>; shadows: Record<string, string>; customerAliases: Record<string, SemanticSlot> }`
- **`ComponentGap`**: `{ id: string; detectedName: string; classification: "reusable-primitive" | "reusable-block" | "domain-specific"; evidence: { selectors?: string[]; filePaths?: string[]; propsObserved: string[] }; arkPrimitiveCandidate?: string; upstreamEligible: boolean }`
- **`SynthesizedComponentResult`**: `{ gapId: string; componentName: string; status: "verified" | "failed-partial"; files: string[]; verification: { pandaCssgen: boolean; oxlint: boolean; tsc: boolean; storybookPlay: boolean; a11yViolations: number }; cleanRoomCandidate?: CleanRoomCandidate }`
- **`CleanRoomCandidate`** *(omitted completely when `--private-only` is set or `classification === "domain-specific"`)*: `{ genericName: string; archetype: string; slots: string[]; propsSchema: Record<string, unknown>; ariaContract: string[]; semanticTokensUsed: SemanticSlot[]; leakageCheckPassed: boolean }`

---

## Acceptance Criteria

1. **Brand Extraction Accuracy & Contrast Safety:** Running `adopt --url` against a golden benchmark of 10 diverse production sites extracts valid `BrandSpec` outputs with 100% WCAG AA contrast compliance after normalization and zero crashes on dark-only, light-only, or CSS-in-JS sites.
2. **SSRF & Sandbox Hardening:** Hosted extractor rejects loopback, RFC1918, cloud metadata (`169.254.169.254`), `file://`, and redirect-to-private-IP test fixtures with explicit error codes before launching or navigating Chromium.
3. **Zero-Defect Branded Kit & Consuming-App CSS Output:** Every generated ZIP/repo builds against the packed `forgekit-ui` tarball and passes `panda codegen`, `panda cssgen`, `oxlint --deny-warnings`, `tsc --noEmit`, Storybook smoke checks, and a real consuming-app production build (Vite bundle + Panda CSS consumer check) asserting that actual ForgeKit component utility rules and adopted brand tokens are emitted in the consuming app's built CSS with zero manual edits.
4. **Verified Missing-Component Synthesis:** Synthesized components pass `NoInlineStyle<P>`, static `cva`/`sva` extraction, callable `*Props` + compound sub-parts, and Chromium `play` + `addon-a11y` checks before bundling.
5. **Clean-Room Upstream Leakage Guard:** Automated static check confirms upstream candidate specs contain zero customer domain names, brand strings, raw hex overrides, or copied source identifiers, Private-Only runs produce zero upstream artifacts, and human review verifies the candidate models a standard generic UI pattern rather than a customer's distinctive layout structure or bespoke API shape.
6. **Design-System Deliverable Parity:** Generated Paper artboards import cleanly via `write_html` / clipboard paste with customer brand styles applied, and `tokens.dtcg.json` validates against W3C DTCG schema with zero drift.

---

## Phased Execution Plan

### Phase A: Local CLI Brand & Inventory Extractor (`npx forgekit-ui adopt`)
- Build Playwright semantic role extractor (`--url`) and `oxc-parser` theme/import inventory scanner (`--repo`).
- Implement `BrandSpec` Zod v4 schema, WCAG AA contrast repair, `createForgekitPreset()` serializer, and Theme Builder URL deep-link.
- Validate on 10 real production sites and 3 real React repos (Tailwind, MUI, shadcn).

### Phase B: Branded Kit & Paper/Figma Deliverable Packager
- Build deterministic branded workspace packager (ZIP + optional GitHub repo export) reusing `bin/monorepo-installer.mjs` conventions.
- Wire branded `export-paper.ts` + `export-tokens.ts` + Figma Variables / Code Connect stub generation.
- Add packed-tarball end-to-end packaging test verifying the generated ZIP installs, extracts Panda CSS, lints, typechecks, and builds a real consuming app whose production CSS bundle actually contains ForgeKit component utilities and adopted brand tokens.

### Phase C: Missing-Component Gap Detector, Synthesizer & Upstream Flywheel
- Build gap classifier (`reusable-primitive` / `reusable-block` / `domain-specific`) on top of `public/registry.json`.
- Build spec-driven component synthesizer emitting compiler-compatible specs + React/Panda `cva`/`sva` components + Storybook `play` tests, gated by sandbox verification.
- Build clean-room scrubber, leakage test suite, Private-Only flag, and draft upstream PR generator.

### Phase D: Hosted Web Wedge, Billing & GitHub App Migration
- Add "Adopt your brand" flow on `ui.forgekit.cloud` (with SSRF-hardened worker + rate limits) feeding the live Theme Builder preview.
- Gate full branded ZIP/repo + Paper/Figma + custom-component bundle behind Stripe checkout / Pro auth.
- Ship GitHub App for incremental component-swap PRs with Playwright before/after visual diffs.

### Phase E: Multi-Framework Output (Vue 3 & Svelte 5)
- Connect Stage 2–4 output generation to the cross-framework component compiler (`specs/component-compiler-roadmap.md`) so the same brand adoption + missing-component flywheel delivers branded React, Vue 3, and Svelte 5 kits.
