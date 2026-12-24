# ForgeKit UI — Brand Adoption & Migration Technical Specification

**Status:** Implemented (Phases A, B, C, and D shipped and verified)  
**Product Roadmap Reference:** `specs/brand-adoption-and-migration.md`  
**Cross-Framework Compiler Roadmap (Phase E, future):** `specs/component-compiler-roadmap.md`

---

## 1. Architecture Overview

The Brand Adoption pipeline turns an existing product URL or frontend repository into a branded, zero-inline-style ForgeKit UI design system (85 Ark UI v5 + Panda CSS v2 components, 10 Page Blocks, Figma & Paper deliverables, verified synthesized gap components, and an incremental migration PR plan).

```text
  Public URL / Local Repo / Pasted CSS
                 |
     +-----------+-----------+
     |                       |
     v                       v
  URL Guard              Repo Scanner
  (SSRF / DNS /          (Tailwind, shadcn,
   Scheme check)          MUI, Chakra AST)
     |                       |
     v                       |
  Playwright + CDP           |
  (CSS.getMatchedStyles,     |
   forcePseudoState :hover,  |
   computed Dark/Light)      |
     |                       |
     +-----------+-----------+
                 |
                 v
     BrandSpec (Zod v4) + OKLCH + WCAG 2.1 AA Repair
                 |
     +-----------+-------------------+-------------------+
     |                               |                   |
     v                               v                   v
  Token Serializers          Gap Synthesizer        Migration Planner
  (brand.preset.ts,          (Archetype -> Panda    (4 dependency-ordered
   brand-tokens.css,          sva + Ark UI ->        PR waves + GitHub
   tokens.dtcg.json,          Chromium sandbox ->    Actions CI gate YAML)
   Theme Builder URL)         Clean-room guard)
     |                               |                   |
     +---------------+---------------+                   |
                     |                                   |
                     v                                   v
          Deterministic ZIP Packager          Hosted Worker API (server.ts)
          (Branded kit + Storybook +          (/api/adopt/{status,extract,
           Figma Variables + Paper +           package,checkout,migration-plan})
           Verified synthesized gaps)                    |
                                                         v
                                              Docs Web Wedge (#/docs/adopt)
                                              -> Live Theme Builder (#/docs/themes)
```

---

## 2. Module Map

### 2.1 Core Pipeline (`scripts/adopt/`)

| Module | Responsibility |
| --- | --- |
| `scripts/adopt/schema.ts` | Zod v4 contracts for `BrandSpec`, `ModeTokens` (15 semantic slots), `InventoryReport`, `ContrastAuditEntry`, `SynthesizedComponentSpec`, `CleanRoomCandidate`, `SynthesizedVerification`, `SynthesizedComponentResult`, and `AdoptResult`. |
| `scripts/adopt/color.ts` | CSS color parsing (`hex`, `rgb/a`, `hsl/a`, `oklch`), sRGB/OKLCH conversion, WCAG 2.1 AA contrast computation, automated foreground lightness repair (>= 4.5:1 body/accent, >= 7.0:1 strong heading), and missing-mode synthesis. |
| `scripts/adopt/url-guard.ts` | SSRF and scheme guard blocking non-`http(s)` protocols, loopback (`127.0.0.0/8`, `::1`), RFC1918 private ranges, link-local / cloud metadata (`169.254.169.254`, `metadata.google.internal`), and DNS resolutions to private IPs. |
| `scripts/adopt/url-extractor.ts` | Playwright Chromium + CDP (`CSS.enable`, `CSS.getMatchedStylesForNode`, `CSS.forcePseudoState`) extractor capturing true rendered colors, originating CSS custom property names (`sourceVar`), `:hover` / `:focus-visible` states, typography, radii, and dual-mode palettes. |
| `scripts/adopt/repo-extractor.ts` | Static scanner for Tailwind CSS (`tailwind.config.*`), shadcn CSS variables, MUI `createTheme`, Chakra themes, and JSX imports; maps known components to ForgeKit IDs and classifies unrecognized UI into `reusable-primitive`, `reusable-block`, or `domain-specific`. |
| `scripts/adopt/serializers.ts` | Emits `src/brand/brand.preset.ts`, `src/styles/brand-tokens.css`, W3C DTCG `tokens.dtcg.json`, `adopt/report.md`, nearest ForgeKit preset match, and `#/docs/themes?...` hydration URLs. |
| `scripts/adopt/zip.ts` | Zero-dependency deterministic PKZIP writer (`createDeterministicZip`) and CRC-32-verified reader (`readZipEntries`) using fixed DOS timestamps (`1980-01-01`), UTF-8 flags, sorted entry paths, and traversal/null-byte rejection. |
| `scripts/adopt/figma-deliverable.ts` | Generates `design/figma/tokens.dtcg.json`, `design/figma/figma-variables.json` (Obsidian Dark + Alabaster Light RGBA modes), Figma Code Connect stubs, and drift config. |
| `scripts/adopt/paper-deliverable.ts` | Generates branded Paper.design token manifests and optional headless Chromium artboard snapshots in customer colors. |
| `scripts/adopt/packager.ts` | Assembles complete branded kit file maps and ZIP/repo outputs (`react`, `vite`, `next`, `nx`, `turbo`) with all 85 components, 10 blocks, Storybook 11 config, adopted brand tokens, Figma/Paper deliverables, and verified synthesized components. |
| `scripts/adopt/synthesizer.ts` | Infers `SynthesizedComponentSpec` archetypes (`input-control`, `overlay`, `navigation`, `interactive-control`, `layout-block`, `data-display`), generates Panda `sva` + `createSlotRecipeContext(recipe)` + `NoInlineStyle<P>` + callable `Object.assign` compound components + Storybook `play` tests, and gates every component in an isolated sandbox (`panda codegen`, `panda cssgen`, `oxlint --deny-warnings`, `tsc --noEmit`, Playwright Chromium interactive + a11y audit). |
| `scripts/adopt/clean-room.ts` | Extracts customer brand terms, scrubs brand prefixes to generic identifiers, runs a static leakage guard (hex literals, CSS color functions, URLs, domains, file paths, customer identifiers), enforces `--private-only` and `domain-specific` boundaries, and stages draft upstream PR bundles under `adopt/upstream-pr/<genericId>/`. |
| `scripts/adopt/migration-planner.ts` | Groups matched components and verified synthesized gaps into 4 dependency-ordered PR waves (`Leaf Primitives`, `Form Controls`, `Navigation & Overlays`, `Page Blocks & Synthesized Gaps`) and emits `.github/workflows/forgekit-migration.yml`. |
| `scripts/adopt/worker-server.ts` | HTTP handler (`createAdoptApiHandler`) and `SlidingWindowRateLimiter` powering `/api/adopt/*`. |
| `scripts/adopt/cli.ts` | CLI entry invoked by `bin/forgekit.mjs adopt` and `npm run adopt`. |

### 2.2 Server & Web Feature

| Module | Responsibility |
| --- | --- |
| `server.ts` | Node HTTP server on port 3000 mounting `createAdoptApiHandler` alongside Vite middleware in development (`npm run dev`) or static `dist/` in production (`npm start`). |
| `src/features/adopt/types.ts` | Browser-safe DTO interfaces mirroring the worker JSON contracts. |
| `src/features/adopt/consts.ts` | Sample CSS brand presets, sample shadcn/MUI repository inventories, framework choices, and tier definitions. |
| `src/features/adopt/api.ts` | Strict type-guarded `fetch` wrappers for all `/api/adopt/*` endpoints (supports optional `VITE_ADOPT_API_BASE`). |
| `src/features/adopt/utils.ts` | Browser-safe CSS variable parser, WCAG contrast audit/repair, `ThemeBuilderConfig` converter, CLI command builder, and client-side migration wave fallback. |
| `src/features/adopt/hooks.ts` | `useAdoptWorkspace()` state manager and initial `/api/adopt/status` capability probe. |
| `src/features/adopt/adopt-view/adopt-view.tsx` | Main page at `#/docs/adopt` (and `/adopt`) feeding straight into `#/docs/themes`. |
| `src/features/adopt/adopt-view/partials/*.tsx` | `token-audit-panel.tsx`, `kit-export-panel.tsx`, `migration-planner-panel.tsx`, and `tier-comparison-panel.tsx` (zero inline `style` props; SVG color chips). |

---

## 3. Core Data Contracts

### 3.1 Semantic Token Slots (15 per Mode)

Both `brandSpec.modes.dark` and `brandSpec.modes.light` resolve all 15 ForgeKit semantic slots:

- **Surfaces:** `bg.canvas`, `bg.panel`, `bg.subtle`, `bg.muted`
- **Foregrounds:** `fg.strong`, `fg.default`, `fg.muted`, `fg.subtle`
- **Borders:** `border.subtle`, `border.default`, `border.strong`
- **Accents:** `accent.default`, `accent.hover`, `accent.subtle`, `accent.fg`

Each slot stores `{ slot, resolvedHex, cssValue?, oklch: [L, C, H], sourceVar?, selector?, pseudoState?, confidence, wcagRepaired }`.

### 3.2 Branded Kit ZIP Layout

Every ZIP streamed by `POST /api/adopt/package` or written by `npx forgekit-ui adopt --format zip` contains:

```text
<slug>-forgekit-ui/
├── package.json                       # Branded package name, exports (., ./blocks, ./styles.css)
├── panda.config.ts                    # Pre-wired Panda CSS v2 config (designSystem: "forgekit-ui")
├── panda.storybook.config.ts          # Storybook CSS extraction config
├── tsconfig.json                      # Strict TypeScript config
├── .oxlintrc.json                     # Zero inline styles (react/forbid-dom-props: ["style"])
├── README.md                          # Branded quickstart + adoption summary
├── src/
│   ├── brand/brand.preset.ts          # Adopted createForgekitPreset(...) + adoptedBrandPreset
│   ├── styles/
│   │   ├── styles.css                 # Imports ./panda.css + ./brand-tokens.css
│   │   └── brand-tokens.css           # Dark/Light semantic vars + preserved customer aliases
│   ├── components/                    # 85 components + verified synthesized gap components
│   └── blocks/                        # 10 Page Blocks + verified synthesized block gaps
├── .storybook/                        # Storybook 11 configuration
├── adopt/
│   ├── brand-spec.json                # Full Zod-validated BrandSpec
│   ├── inventory.json                 # Matched components + classified gaps
│   ├── tokens.dtcg.json               # W3C DTCG token export
│   ├── tokens.css                     # Standalone CSS custom properties
│   ├── report.md                      # Human-readable adoption & contrast report
│   ├── synthesized-report.json        # Sandbox verification results (when --synthesize-gaps used)
│   └── upstream-pr/<genericId>/       # Clean-room upstream drafts (omitted when --private-only)
└── design/
    ├── figma/                         # figma-variables.json, tokens.dtcg.json, code-connect stubs
    └── paper/                         # Branded Paper.design tokens & artboard exports
```

---

## 4. Phase C Synthesis & Clean-Room Boundary

1. **Invariant Enforcement:** Every synthesized component must compile with `NoInlineStyle<P>`, zero inline `style` props, Panda `sva` + `createSlotRecipeContext(recipe)`, callable `Object.assign` compound exports, and a Storybook `play` verification test.
2. **Sandbox Gate:** Each candidate is verified in an isolated temp workspace running `panda codegen`, `panda cssgen`, `oxlint --deny-warnings`, `tsc --noEmit`, and headless Chromium interactive + accessibility checks. Failures are recorded as `status: "failed-partial"` with diagnostic `failureReasons` and excluded from `src/components/index.ts`.
3. **Clean-Room & Privacy Controls:**
   - `--private-only` disables all upstream candidate staging (`adopt/upstream-pr/` is never emitted).
   - `domain-specific` components are never eligible for upstreaming.
   - Eligible `reusable-primitive` and `reusable-block` candidates pass through `scrubToGenericCandidate` and a static leakage guard checking for customer brand names, domain names, URLs, file paths, hardcoded hex literals, and CSS color functions.
   - Human maintainer review is required before merging any upstream PR to confirm that component structure and prop APIs are genuinely generic and not proprietary customer workflows.

---

## 5. Phase D Hosted Worker HTTP API

All routes live under `/api/adopt/*` and return `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.

| Method & Path | Purpose | Auth / Gate | Responses |
| --- | --- | --- | --- |
| `GET /api/adopt/status` | Safe capability probe (`worker`, `stripeConfigured`, `exportGateEnabled`, `endpoints`). Never exposes secrets. | Public | `200 OK` |
| `POST /api/adopt/extract` | Runs URL guard + Playwright CDP extraction (15s timeout) and returns `{ result, nearestPreset, artifacts }`. | Per-IP rate limit | `200 OK`, `400` (SSRF/invalid URL), `413` (>256 KB), `429` (rate limit), `502` (target failure) |
| `POST /api/adopt/package` | Builds and streams a deterministic branded kit ZIP (`application/zip`). | Per-IP rate limit + optional `x-forgekit-export-token` / `Bearer` token when `ADOPT_PRO_EXPORT_TOKEN` is set | `200 OK` (binary ZIP), `400`, `402` (missing token), `429`, `500` |
| `POST /api/adopt/checkout` | Creates a server-side Stripe Checkout session (`payment` for `pro-export`, `subscription` for `team-migration`) or returns `{ mode: "unconfigured" }` when Stripe env vars are unset. | Per-IP rate limit | `200 OK`, `400`, `429`, `502` |
| `POST /api/adopt/migration-plan` | Accepts `{ packageName, inventory }` and returns a 4-wave `MigrationManifest` plus `.github/workflows/forgekit-migration.yml`. | Per-IP rate limit | `200 OK`, `400`, `429` |

### 5.1 Security Controls

- **SSRF Defense:** `extractBrandFromUrl` is invoked with `allowLocal: false` and a 15-second navigation timeout. Loopback, RFC1918, IPv6 ULA/link-local, metadata hostnames, and non-`http(s)` schemes fail with HTTP 400 before Chromium launches.
- **Rate Limiting & Payload Bounds:** `SlidingWindowRateLimiter` defaults to 10 requests per 60 seconds per `(pathname, clientIp)` (configurable via `ADOPT_API_RATE_LIMIT_MAX`), returning HTTP 429 + `Retry-After`. Request bodies over 256 KB return HTTP 413.
- **Zero Client Secrets:** Stripe API keys, export tokens, and GitHub App credentials exist strictly in server environment variables (documented in `.env.example`).

### 5.2 Environment Variables (`.env.example`)

| Variable | Scope | Purpose |
| --- | --- | --- |
| `ADOPT_API_RATE_LIMIT_MAX` | Server | Max requests per IP per 60s window (default `10`). |
| `ADOPT_PRO_EXPORT_TOKEN` | Server | Optional shared token to gate `POST /api/adopt/package` with HTTP 402. |
| `STRIPE_SECRET_KEY` | Server | Enables live Stripe Checkout sessions in `POST /api/adopt/checkout`. |
| `STRIPE_PRICE_ID_BRANDED_KIT` | Server | Stripe Price ID for Pro Branded Kit Export / Team Migration checkout. |
| `GITHUB_APP_ID` / `GITHUB_APP_WEBHOOK_SECRET` | Server | Optional GitHub App credentials for automated migration PR execution. |
| `VITE_ADOPT_API_BASE` | Client (optional) | External worker origin when the docs frontend is deployed statically (e.g., Vercel) separately from the Node worker. |

---

## 6. CLI Reference

```bash
# Extract from a public URL and preview tokens + Theme Builder deep-link
npx forgekit-ui adopt --url https://your-product.com --package @acme/ui

# Extract from an existing repo (Tailwind/shadcn, MUI, Chakra) and build a branded ZIP
npx forgekit-ui adopt --repo ./my-app --package @acme/ui --format zip --framework vite --design figma,paper

# Synthesize missing custom components and keep them strictly private
npx forgekit-ui adopt --repo ./my-app --package @acme/ui --format zip --synthesize-gaps --private-only --max-gaps 3
```

---

## 7. Verification Matrix

All checks run locally and in CI with zero mocks on the build/packaging path:

| Gate | Command | What It Verifies |
| --- | --- | --- |
| Full Adopt Suite (37 tests / 13 suites) | `npm run test:adopt` | Color/WCAG math, SSRF/DNS guard, Playwright CDP extractor, repo scanner, serializers, PKZIP determinism, Figma & Paper deliverables, packed `forgekit-ui` `.tgz` consumer Vite + Panda CSS extraction, Phase C synthesizer + Chromium sandbox + clean-room leakage guard, and Phase D HTTP worker + rate limiter + migration planner. |
| Feature Architecture | `npm run validate:arch` | Enforces feature boundaries across all 14 features including `src/features/adopt` (`fetch` only in `api.ts`, `useEffect` only in `hooks.ts`, strict `partials/` rules). |
| Lint & Typecheck | `npm run lint` | `oxlint --deny-warnings` (216 rules including zero inline `style` and strict type-aware assertions) + `tsc --noEmit`. |
| Production Build | `npm run panda:css && npm run build` | Panda CSS v2 extraction + Vite production bundle. |
