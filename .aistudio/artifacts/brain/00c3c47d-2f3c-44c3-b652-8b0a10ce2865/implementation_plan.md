# ForgeKit UI — Documentation Site, Theme Builder & AI Tooling

Evolve the existing 84-component Ark UI v5 + Panda CSS v2 Studio into **ForgeKit UI**, a full documentation platform modeled on Chakra UI and shadcn/ui, complete with individual interactive docs for all 84 components, a live Theme Builder with multi-format code export, and an AI/MCP hub pairing upstream Ark UI & Panda CSS tooling with our own ForgeKit `SKILL.md`, `llms.txt`, and local MCP server.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All core architectural choices and brand naming are locked in below. Review the **ForgeKit UI** identity, visual layout, live preview strategy, and AI/MCP distribution details before approving execution.

- **Confirmed Decision 1 — Brand Identity (`ForgeKit UI`)**: Brand the documentation portal, exported Panda preset (`forgekitPreset`), `SKILL.md`, `llms.txt`, and local MCP server (`forgekit-ui`) as **ForgeKit UI**, keeping **Obsidian** (dark) and **Alabaster** (high-contrast light) as the signature built-in theme pair.
- **Confirmed Decision 2 — Full Docs Site Evolution**: Evolve the current Studio shell in-place into a three-column documentation site while keeping the category overview and token/architecture references accessible as first-class documentation sections.
- **Confirmed Decision 3 — Hybrid Upstream + Kit AI Tooling**: Provide copy-ready setup guides for official `@ark-ui/mcp`, `@pandacss/mcp`, and `chakra-ui/panda` skills alongside our own downloadable `SKILL.md`, static `llms.txt` / `llms-full.txt`, and a real local stdio MCP server built with the official `@modelcontextprotocol/sdk`.
- **Confirmed Decision 4 — Theme Builder & Exporter Scope**: Support live customization of neutral palette, accent hue, border-radius scale, and typography pairing, exporting directly to a drop-in Panda CSS v2 `definePreset()` TypeScript module, plain CSS custom properties, and W3C DTCG JSON.
- **Confirmed Decision 5 — Component Doc Depth (All 84)**: Every component page delivers a live interactive preview, copyable usage snippet, the exact Panda recipe source code loaded directly from the live component module, and a structured parts/anatomy table.
- **Recommended Default — URL Routing**: Use hash-based client routing (`#/docs/components/accordion`, `#/themes`, `#/ai-mcp`) so deep links work cleanly inside static hosts, Storybook previews, and embedded iframes without server rewrite rules.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the standalone 84-component kit into a self-dogfooded developer documentation portal built exclusively with its own Ark UI v5 + Panda CSS v2 components. Developers can browse or `⌘K`-jump to any of the 84 components, inspect live behavior and recipe source code, customize and export a custom theme preset in real time, and wire both upstream and kit-specific MCP servers and agent skills into Claude Code, Cursor, Windsurf, or Zed.
- **Target Audience / Persona**: Frontend engineers, design-system maintainers, and AI-assisted product teams adopting a zero-runtime, zero-inline-style Ark UI + Panda CSS v2 component library.
- **Key Value**: Eliminates the gap between reading static docs, inspecting real source recipes, theming a token preset, and giving coding agents accurate context about the exact 84 primitives in the kit.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Documentation Discovery & `⌘K` Navigation**:
   - Landing on the Docs Home (`/`) presents a concise orientation header, quick-start install snippet, live architecture metrics, and direct entry points into Components, Theme Builder, and AI & MCP Setup.
   - Pressing `⌘K` (or clicking the top bar search trigger) opens the dogfooded `CommandPalette` to fuzzy-search all 84 components, guides, tokens, and theme presets, jumping straight to the target page with keyboard focus preserved.
2. **Individual Component Documentation (All 84 Primitives)**:
   - Selecting any component in the categorized left `SidebarNav` opens its dedicated page with a breadcrumb trail (`Components / Category / Name`), title, one-line summary, and clean unboxed metadata (`Ark UI v5 · sva · 7 parts`).
   - Below the header sits a tabbed **Preview / Usage / Recipe Source** stage:
     - **Preview**: Live interactive component demo rendered in the active Obsidian/Alabaster theme (plus any active Theme Builder overrides).
     - **Usage**: Clean, copyable JSX integration example with one-click `Clipboard` feedback.
     - **Recipe Source**: Read-only live TypeScript source of the component's actual Panda `cva`/`sva` definition, with copy and `DownloadTrigger` export.
   - Below the stage sit the **Anatomy & Parts Table** (compact high-density rows listing slot name, underlying primitive, and styling contract), **Accessibility & Keyboard Notes**, and Previous/Next component pagination.
   - A sticky right-hand `Toc` ("On This Page") tracks the page sections (`Preview`, `Installation & Usage`, `Recipe Source`, `Anatomy & Parts`, `Accessibility`).
3. **Live Theme Builder & Exporter**:
   - Split-workspace layout: a sticky left/top **Token Controls** rail (`Neutral Ramp`, `Accent Preset` + custom `ColorPicker`, `Radius Scale` via `SegmentGroup`, `Typography Pairing`, and `Preview Mode` Obsidian/Light toggle) beside a **Live Composite Preview** showcasing realistic SaaS UI patterns (account settings card, interactive form controls, data table, alert, buttons, badges, and status indicators) updating immediately with zero layout shift.
   - Clicking **Export Theme** opens/reveals tabbed export artifacts (`Panda Preset .ts`, `CSS Variables .css`, `W3C DTCG .json`) with instant `Clipboard` copy and `DownloadTrigger` file download, plus a one-click "Apply to Docs Site" / "Reset to Obsidian Default" toggle.
4. **AI, Skills & MCP Integration Hub**:
   - Structured into two clear tracks:
     - **Upstream Ecosystem**: Verified one-click CLI/JSON setup snippets for `@ark-ui/mcp`, `@pandacss/mcp`, `npx skills add chakra-ui/panda`, and official `llms.txt` URLs across Claude Code, Cursor, Windsurf, and Zed.
     - **ForgeKit Layer**: Interactive preview, copy, and download for our generated `SKILL.md`, `llms.txt` (concise index), `llms-full.txt` (complete 84-component API & token manual), and setup instructions for running our local stdio MCP server (`forgekit-ui` exposing `list_components`, `get_component`, `get_tokens`, `search_components`).

### Visual Identity & Theme

- **Aesthetic Direction**: Technical editorial documentation workspace—calm, high-density, sharp 1px hairline structure modeled after Chakra UI v3 and shadcn/ui, built strictly on the existing Obsidian (dark) and Alabaster (high-contrast light) semantic token system.
- **Color Palette & 60-30-10 Budget**:
  - *60% Neutral Canvas*: `bg.canvas` (`#090C10` Obsidian / `#F8FAFC` Alabaster) for primary reading field.
  - *30% Structural Surfaces*: `bg.panel` (`#11161D` / `#FFFFFF`) and `bg.subtle` (`#161D26` / `#F1F5F9`) bounded by crisp 1px hairline borders (`border.default`, `border.subtle`) with single-level depth—no nested card sandwiches and no thick left accent stripes.
  - *10% Accent Budget*: `accent.default` (`#10B981` Emerald / `#047857` light) concentrated strictly on active sidebar rail indicators, primary action buttons, focus-visible rings, and interactive sliders.
- **Typography & Hierarchy**:
  - Retain the established 2+1 font pairing: `Plus Jakarta Sans` for headings and display anchors (`text-wrap: balance`), `Public Sans` for readable documentation prose (`14px–16px`, 65–72ch measure), and `JetBrains Mono` with `font-variant-numeric: tabular-nums` for code blocks, token names, counts, and anatomy tables.
- **Top Bar & Three-Column Spatial Rhythm**:
  - Sticky `56px` top bar following a clean three-zone contract: `[ForgeKit UI wordmark]` — `[Docs · Components · Themes · AI & MCP]` — `[⌘K Search + Theme Toggle]`.
  - Desktop (`>= 1280px`): `260px` scrollable left `SidebarNav` + `minmax(0, 1fr)` centered docs column (`max-w: 840px` prose / `1120px` Theme Builder) + `220px` sticky right `Toc`. Collapses smoothly into an animated `Drawer` on mobile/tablet while staying under the 15% mobile sticky height cap.
- **Zero-Pill & Anti-Slop Discipline**:
  - Static metadata (engine type, recipe kind, part counts) renders as quiet inline monospace text separated by `·`—never pill badge clusters.
  - No decorative pulsing dots, no fake telemetry bars, no mechanical `//` prefix headers.
- **Interactive Feedback & Motion**:
  - Compositor-only transitions (`<= 200ms`, `cubic-bezier(0.16, 1, 0.3, 1)`), animated mobile navigation `Drawer`, instant `Clipboard` copied indicator swap, and clear `EmptyState` feedback when search filters match zero components.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Single-Source Recipe Code Display via Vite Raw Imports**
  - *Chosen Approach*: Load the actual TypeScript source of all 84 components dynamically via Vite's build-time raw module glob rather than duplicating source strings inside the registry.
  - *Why*: Guarantees the "Recipe Source" tab is 100% accurate and automatically stays in sync whenever a component recipe changes, with zero manual maintenance overhead and lazy per-component chunk loading so initial bundle size stays small.
  - *Alternatives Considered*: Hand-maintaining code strings in metadata (prone to drift across 84 files) or shipping a separate build preprocessor (unnecessary complexity when Vite natively supports `?raw` globs).

- **Decision 2 — Zero-Inline-Style Live Theme Preview via Managed `<style>` Token Override Sheet**
  - *Chosen Approach*: Generate a deterministic CSS string overriding Panda CSS v2's semantic CSS custom properties (`--colors-bg-*`, `--colors-fg-*`, `--colors-accent-*`, `--radii-*`, `--fonts-*`) and mount it into a managed `<style>` tag inside a feature hook, scoped either to a `[data-theme-preview]` container or `:root`.
  - *Why*: Preserves our strict zero-inline-style architectural contract (`NoInlineStyle<P>` + Oxlint `react/forbid-dom-props` with 0 warnings) while delivering instantaneous, zero-re-render visual updates across all real Ark UI + Panda CSS components.
  - *Alternatives Considered*: Passing inline CSS variables via `style={{ '--colors-accent-default': ... }}` (violates our core kit lint/type contract) or regenerating Panda CSS on the fly in the browser (heavy runtime cost and breaks zero-runtime philosophy).

- **Decision 3 — Composing Official Upstream MCPs/Skills + Our Thin Kit Layer**
  - *Chosen Approach*: Document and provide one-click install configs for `@ark-ui/mcp`, `@pandacss/mcp`, and `npx skills add chakra-ui/panda`, and ship our own generated `SKILL.md`, `llms.txt`, `llms-full.txt`, and a runnable local stdio MCP server built on `@modelcontextprotocol/sdk` reading our live component registry and source recipes.
  - *Why*: Avoids duplicating generic Ark UI / Panda CSS docs maintained upstream while giving coding agents authoritative access to *our* 84 styled recipes, semantic token names, `NoInlineStyle<P>` rules, and composite APIs.
  - *Alternatives Considered*: Hand-rolling a raw JSON-RPC stdio loop (reinventing what `@modelcontextprotocol/sdk` maintains cleanly) or shipping static docs only without an MCP server (misses live tool querying for agents).

- **Decision 4 — Complete 84-Component Live Previews via Modular Demo Registry**
  - *Chosen Approach*: Organize dedicated, self-contained interactive preview renderers for all 84 components grouped by category so every single component page renders a genuine interactive demo—never a generic placeholder—while also preserving the All-Components Overview / Category Showcase view.
  - *Why*: Every one of the 84 components is already built and verified in Chromium; giving each its own focused interactive stage makes the docs genuinely useful at shadcn/Chakra quality.
  - *Alternatives Considered*: Rendering full multi-component showcase grids on single-component pages (noisy and breaks the 1:1 component doc experience).

- **Decision 5 — Hash Routing + Preservation of Feature-Based Architecture & Verification Gates**
  - *Chosen Approach*: Keep all side effects (`hashchange`, `keydown` `⌘K`, `<style>` theme injection, `localStorage` persistence) strictly inside feature `hooks.ts` modules to satisfy `validate:arch`, and expand our Storybook + headless Chromium Playwright suite to test the new Docs shell, component pages, Theme Builder exports, and AI/MCP hub alongside all existing 84 component stories.
  - *Why*: Keeps every quality gate (`panda:css` 0 diagnostics, `oxfmt`, `validate:arch`, `oxlint --deny-warnings && tsc --noEmit`, `test:browser`, `build-storybook`) green without regressions.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                        Static / CLI AI Artifacts                             │
│  [Generator Script] ──► public/llms.txt · public/llms-full.txt · SKILL.md    │
│  [Local MCP Server (@modelcontextprotocol/sdk)]                              │
│     Tools: list_components · get_component · search_components · get_tokens  │
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │ reads single source of truth
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                       Shared Design System Core                              │
│  [ForgeKit Panda Preset]   [84 Ark UI + Panda Recipes]   [Component Registry]│
│  (Obsidian & Alabaster)    (Lazy ?raw source glob map)   (Anatomy, Usage,    │
│                                                           A11y, Category)    │
└──────────────┬────────────────────────┬──────────────────────────┬───────────┘
               │                        │                          │
               ▼                        ▼                          ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                  ForgeKit Docs Shell (Hash Router + Theme + ⌘K)              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ Top Bar: ForgeKit UI │ Docs · Components · Themes · AI & MCP │ ⌘K · ◐ │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│  ┌─────────────────┐  ┌──────────────────────────────┐  ┌─────────────────┐  │
│  │ Left SidebarNav │  │      Active Route View       │  │   Right Toc     │  │
│  │ (Guides +       │  │  • Docs Home / Quick Start   │  │ (On This Page)  │  │
│  │  84 Components  │  │  • Component Doc Page (x84)  │  └─────────────────┘  │
│  │  by Category)   │  │  • Category Overview Grid    │                       │
│  │                 │  │  • Theme Builder & Exporter  │                       │
│  │ Mobile: Drawer  │  │  • Tokens & Architecture     │                       │
│  └─────────────────┘  │  • AI, Skills & MCP Hub      │                       │
│                       └──────────────────────────────┘                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Navigation Route State**: Parsed from `window.location.hash` into a typed discriminated union (`home`, `getting-started`, `overview`, `component` with `componentId`, `tokens`, `architecture`, `themes`, `ai-mcp`). Defaults to `home` and updates cleanly on browser back/forward.
- **Component Documentation Record (84 entries)**: Extends the existing registry metadata with structured anatomy rows (part name + role/description), curated copyable usage code, accessibility/keyboard notes, lazy raw recipe source loader, and a mapped live interactive preview component.
- **Theme Builder State**:
  - `neutral`: `'obsidian' | 'slate' | 'zinc' | 'stone'` (curated dark/light ramp pairs with guaranteed AA contrast).
  - `accent`: `'emerald' | 'cobalt' | 'amber' | 'rose' | 'violet' | 'custom'` + custom hex value from `ColorPicker`.
  - `radius`: `'none' | 'sm' | 'md' | 'lg'` (scales `xs`/`sm`/`md`/`lg` radii consistently).
  - `typography`: `'obsidian' | 'editorial' | 'technical'` (curated 2+1 font pairings: `Plus Jakarta Sans` + `Public Sans`, `Bricolage Grotesque` + `DM Sans`, `Manrope` + `Public Sans`, all paired with `JetBrains Mono`).
  - `applyGlobally`: boolean controlling whether overrides target only the Theme Builder preview surface or the entire docs shell.
- **Generated Export Payloads (Pure Derivations)**: Deterministic formatters transforming the Theme Builder state into:
  1. **Panda Preset (`.ts`)**: Complete `definePreset(...)` module ready to import into `panda.config.ts`.
  2. **CSS Custom Properties (`.css`)**: Root Obsidian dark tokens + `[data-theme="light"]` light overrides.
  3. **W3C DTCG Tokens (`.json`)**: Standards-compliant `$value` / `$type` token tree.

### Interactive Component & State Mapping

| Surface / Flow | User Interaction | State Mutation & Behavior |
| :--- | :--- | :--- |
| **Global `⌘K` CommandPalette** | Press `⌘K` / `Ctrl+K` or click search button; type query; select result | Opens modal listbox filtered across 84 components + guides; selecting navigates hash route and closes modal with focus restored |
| **Left `SidebarNav` / Mobile `Drawer`** | Click guide or component item; filter sidebar input | Updates hash route, highlights active item (`aria-current="page"`), closes mobile `Drawer`, scrolls content to top |
| **Component Doc Stage** | Switch `Preview` / `Usage` / `Recipe Source` tabs; click Copy or Download | Lazily resolves raw `.tsx` source on tab open; triggers `Clipboard` feedback or `DownloadTrigger` file save; shows loading skeleton while resolving |
| **Theme Builder Controls** | Select neutral/accent/radius/font or pick custom hex; toggle Apply Globally or Reset | Recomputes CSS variable override sheet via hook (`<style>` element); updates preview widgets and export code panels instantaneously |
| **Theme Exporter** | Switch format tab (`Panda TS` / `CSS` / `JSON`); Copy or Download | Copies formatted artifact via `Clipboard` or exports named file via `DownloadTrigger` |
| **AI & MCP Hub** | Switch IDE client tab (`Claude Code` / `Cursor` / `Windsurf` / `Zed`); switch artifact (`SKILL.md` / `llms.txt` / `llms-full.txt`) | Renders client-specific MCP JSON/CLI commands (upstream + local kit MCP) and enables one-click copy/download of generated AI artifacts |

### Key Sequences & Integrations

1. **AI Artifact Generation Pipeline**: A deterministic Node build script reads the single-source component registry, preset semantic tokens, and architecture rules to emit `public/llms.txt`, `public/llms-full.txt`, and `public/SKILL.md` (so they are served directly at `/llms.txt`, `/llms-full.txt`, and `/SKILL.md` in both dev and production builds, and imported cleanly by the AI & MCP docs page).
2. **Local ForgeKit MCP Server**: A standalone TypeScript CLI entrypoint (`npm run mcp`) powered by `@modelcontextprotocol/sdk` over stdio transport exposing four typed tools (`list_components`, `get_component`, `search_components`, `get_tokens`) and MCP resources (`forgekit://skill`, `forgekit://llms`, `forgekit://tokens`) directly from the repository—designed to run side-by-side with `@ark-ui/mcp` and `@pandacss/mcp`.
3. **Verification Plan**: After implementation, run the full quality gate: AI artifact generation, `panda:css` (`diagnostics: 0`), `oxfmt --check`, `validate:arch`, `oxlint --deny-warnings && tsc --noEmit`, all Storybook headless Chromium browser tests (84 component suites + updated docs/theme-builder/AI-hub/app suites), MCP server smoke test (`tools/list` + `tools/call`), `build-storybook`, and production Vite build.
