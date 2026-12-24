<p align="center">
  <img src="https://raw.githubusercontent.com/effinrich/forgekit-ui/main/public/forgekit-logo.jpg" alt="ForgeKit UI logo" width="96" />
</p>

<h1 align="center">ForgeKit UI</h1>

<p align="center">
  Pure <strong>Ark UI v5 + Panda CSS v2</strong> React 19 component kit (85 prop-driven components + 10 Page Blocks) with dual <strong>Obsidian Dark</strong> &amp; <strong>Alabaster High-Contrast Light</strong> semantic tokens, an owned Panda preset API, zero inline styles, CLI scaffolding, and native AI/MCP tooling.
</p>

<p align="center">
  <a href="https://ui.forgekit.cloud"><strong>Live Docs &amp; Theme Builder</strong></a> ·
  <a href="https://ui.forgekit.cloud/#/docs/adopt"><strong>Adopt Your Brand</strong></a> ·
  <a href="https://ui.forgekit.cloud/storybook/"><strong>Storybook</strong></a> ·
  <a href="https://ui.forgekit.cloud/#/community"><strong>Suggestion Board</strong></a> ·
  <a href="https://github.com/effinrich/forgekit-ui/blob/main/CHANGELOG.md"><strong>Changelog</strong></a> ·
  <a href="https://github.com/effinrich/forgekit-ui/issues"><strong>Issues</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/forgekit-ui"><img src="https://img.shields.io/npm/v/forgekit-ui.svg?style=flat-square" alt="npm version" /></a>
  <a href="https://github.com/effinrich/forgekit-ui/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-10B981.svg?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/React-19-11161D?style=flat-square" alt="React 19" />
  <img src="https://img.shields.io/badge/Ark%20UI-v5-11161D?style=flat-square" alt="Ark UI v5" />
  <img src="https://img.shields.io/badge/Panda%20CSS-v2-11161D?style=flat-square" alt="Panda CSS v2" />
</p>

ForgeKit UI is a React 19 component kit built on Ark UI v5 and Panda CSS v2. Every one of the 85 components and 10 Page Blocks is directly callable with typed `*Props` interfaces (while preserving compound sub-parts like `Card.Root` and `Dialog.Content` when you need custom slot composition). You also get an owned Panda CSS v2 preset (`forgekitPreset` and `createForgekitPreset`), a CLI to scaffold Page Blocks into your repo, and two built-in themes (Obsidian Dark and Alabaster High-Contrast Light). Browse the live kit at **[ui.forgekit.cloud](https://ui.forgekit.cloud/)**.

## Why this exists

Park UI never upgraded to Panda CSS v2. I wanted an Ark UI v5 kit that actually ran on Panda v2, so I built one. That's ForgeKit UI.

## Beta

This is beta. It's usable now. Try it, then [open a GitHub issue](https://github.com/effinrich/forgekit-ui/issues) or use the [public suggestion board](https://ui.forgekit.cloud/#/community) with what worked and what didn't.

## Quick start

### In your own app

```bash
npm install forgekit-ui
```

> Peer dependencies: `react >= 19`, `react-dom >= 19` (and optional `@pandacss/dev >= 2.0.0` only if your app extends `forgekitPreset` or `createForgekitPreset`). `@ark-ui/react` and `lucide-react` are installed automatically as direct dependencies and remain external in the ESM bundle for tree-shaking.

Import the prebuilt stylesheet once in your app entry, set `data-theme="obsidian"` (or `"light"`) on `<html>`, and use prop-driven components and Page Blocks directly:

```tsx
import 'forgekit-ui/styles.css';
import { Button, Card, Separator, Status } from 'forgekit-ui';
import { AiChatWorkspace } from 'forgekit-ui/blocks';

export function App() {
  return (
    <Card
      variant="outline"
      title="ForgeKit UI"
      description="Zero-runtime Panda CSS v2 + Ark UI v5"
      footer={
        <Button variant="solid" size="sm">
          Deploy
        </Button>
      }
    >
      <Status tone="emerald" pulse label="Operational" />
      <Separator />
      <AiChatWorkspace
        title="Release Assistant"
        onSendMessage={async (prompt, model) => {
          // Return a ChatMessage from your backend
        }}
      />
    </Card>
  );
}
```

Need low-level slot layout control? Every multi-part component also exposes its compound sub-parts (`Card.Root`, `Card.Header`, `Card.Body`, `Card.Footer`, `Status.Root`, `Dialog.Content`, etc.) on the same export.

#### Dual Theme Switching

Toggle between **Obsidian Dark** and **Alabaster High-Contrast Light** with zero CSS reloads:

```ts
document.documentElement.dataset.theme = 'obsidian'; // or 'light'
```

#### Optional Panda CSS v2 Preset (`forgekit-ui/preset`)

If your app also uses Panda CSS v2, import `forgekitPreset` directly in `panda.config.ts`—no raw `definePreset(...)` boilerplate to copy and maintain:

```ts
import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { forgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  presets: [presetBase, forgekitPreset],
});
```

Or customize the neutral ramp, accent palette, radius scale, typography pairing, and light-theme output with `createForgekitPreset`:

```ts
import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { createForgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  presets: [
    presetBase,
    createForgekitPreset({
      neutral: 'stone', // 'obsidian' | 'slate' | 'zinc' | 'stone'
      accent: 'emerald', // 'emerald' | 'cobalt' | 'amber' | 'rose' | 'violet' | 'custom'
      radius: 'md', // 'none' | 'sm' | 'md' | 'lg'
      typography: 'editorial', // 'obsidian' | 'editorial' | 'technical'
      includeLightTheme: true,
    }),
  ],
});
```

### From this repo

npm is the package manager. After a clone, this is the fastest path to a running component:

```bash
git clone https://github.com/effinrich/forgekit-ui.git
cd forgekit-ui
npm install
npm run panda:css
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). That starts `server.ts` on port 3000 (Vite docs playground + `/api/adopt/*` worker). Click a component, open **Adopt Your Brand** (`#/docs/adopt`), or preview a Page Block to inspect the live kit.

## Adopt Your Brand & Incremental Migration

Turn any existing product URL, CSS token sheet, or frontend repository (Tailwind/shadcn, MUI, Chakra) into a branded, zero-inline-style ForgeKit UI kit in minutes. Try it live at **[ui.forgekit.cloud/#/docs/adopt](https://ui.forgekit.cloud/#/docs/adopt)** or run the CLI locally:

```bash
# Inspect a public URL, audit WCAG 2.1 AA contrast, and emit Theme Builder + token artifacts
npx forgekit-ui adopt --url https://your-product.com --package @acme/ui

# Scan an existing repo and package a deterministic branded kit ZIP (Vite/Next/Nx/Turbo + Figma + Paper)
npx forgekit-ui adopt --repo ./my-app --package @acme/ui --format zip --framework vite --design figma,paper

# Synthesize missing custom components in an isolated Chromium sandbox (--private-only keeps them local)
npx forgekit-ui adopt --repo ./my-app --package @acme/ui --format zip --synthesize-gaps --private-only
```

What the pipeline produces (see [`specs/brand-adoption-tech-spec.md`](specs/brand-adoption-tech-spec.md) for the full technical specification):

- **True Computed Brand Extraction (CDP + OKLCH):** Captures rendered colors, originating CSS custom property names, forced `:hover`/`:focus-visible` states, typography, and radii across Dark and Light modes, automatically repairing any WCAG 2.1 AA contrast failures (< 4.5:1).
- **Branded Kit ZIP & Design Deliverables:** Packages all 85 components, 10 Page Blocks, `src/brand/brand.preset.ts`, `src/styles/brand-tokens.css`, Storybook 11, Figma Variables JSON, and Paper.design artboards—verified against a real consuming Vite + Panda CSS build.
- **Custom Gap Component Synthesis:** Detects UI patterns missing from ForgeKit, synthesizes Panda `sva` + Ark UI components verified in an isolated Chromium sandbox (`oxlint`, `tsc`, `panda cssgen`, interactive `play` + a11y checks), and enforces clean-room / `--private-only` boundaries.
- **Four-Wave Migration PR Planner:** Groups matched components into dependency-ordered PR waves (Leaf Primitives -> Form Controls -> Navigation & Overlays -> Page Blocks & Synthesized Gaps) with a ready-to-commit `.github/workflows/forgekit-migration.yml` verification gate.

## Nx & Turborepo Monorepo Plugins

Install ForgeKit UI as an owned **open-code workspace design system** (`packages/ui/forgekit-ui` or `libs/ui/forgekit-ui`) containing only the exported 85 components (`src/components/`) and 10 Page Blocks (`src/blocks/`) + their colocated stories, a clean 3-line `package.json#exports` map (`.`, `./blocks`, `./styles.css`), colocated Storybook (`@storybook/react-vite`), and root Chromatic TurboSnap config:

```bash
# All-In-One CLI (auto-detects nx.json or turbo.json; --arch selects default | feature-based | fsd)
npx forgekit-ui init
npx forgekit-ui init --monorepo nx --arch fsd --dir libs/ui/forgekit-ui --app apps/web
npx forgekit-ui init --monorepo turbo --arch feature-based --dir packages/ui/forgekit-ui --all-apps

# Reset or sync any individual component or block (+ story) back to upstream ForgeKit UI
npx forgekit-ui eject button
npx nx g forgekit-ui:eject button --no-interactive
npx turbo gen forgekit-eject

# Native Nx Generator (prompts for architecture interactively, or pass --architecture)
npx nx g forgekit-ui:init --architecture=feature-based --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
npx nx add nx-forgekit-ui
npx nx g forgekit-ui:feature billing invoice-table --app=apps/web --no-interactive

# Turborepo @turbo/gen (registered automatically at turbo/generators/config.ts)
npx turbo gen forgekit-init
npx turbo gen forgekit-eject
npx turbo gen forgekit-block
npx turbo gen forgekit-feature --args billing invoice-table
npx turbo gen forgekit-feature --args apps/web billing invoice-table
npx turbo gen forgekit-app
```

### Architecture Presets (`--architecture default | feature-based | fsd`)

- **`default`**: Leaves app folder structure untouched; installs `<packages|libs>/ui/forgekit-ui`, Storybook, Chromatic, and Panda `designSystem`.
- **`feature-based`** ([effinrich/feature-based-skill](https://github.com/effinrich/feature-based-skill)): Vendors `.agents/skills/feature-based-architecture`, agent rules (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*`, `.windsurf/rules/*`), `validate:arch` (`validate.mjs`), and scaffolds `<app>/src/features/<feature>/<component>/`.
- **`fsd`** ([feature-sliced-design-skill](https://www.npmjs.com/package/feature-sliced-design-skill)): Installs `feature-sliced-design-skill` and runs `fsd-adopt`. On **Nx** (`feature-sliced-nx`), tags the UI library `fsd:layer:shared` + `fsd:domain:shared`, tags wired apps `fsd:layer:app`, and adds `<libDir>` to `fsd.nx.json#ignore`. On **Turborepo** (`feature-sliced-design`), wires `fsd.gate.json` and per-app `gate` tasks.

How the Panda CSS v2 monorepo setup works:
- `forgekit-ui` on npm runs `panda lib` at publish time (`dist-lib/panda/{lib.json,preset.mjs,buildinfo.json}`), keeping Panda's 35 generated `./panda/*`, `./css`, `./jsx`, and `./tokens` exports inside `node_modules/forgekit-ui`.
- `<packages|libs>/ui/forgekit-ui` keeps a clean 3-line `package.json#exports` (`.`, `./blocks`, `./styles.css`), sets `designSystem: "@forgekit/ui"` in `panda.config.ts`, and holds only the exported components (`src/components/*`) and blocks (`src/blocks/*`)—no internal preset or studio files.
- Consuming apps set `designSystem: "@forgekit/ui"` in `panda.config.ts` and include `<relToLib>/src/{components,blocks}/**/*.{ts,tsx}` so local edits to open-code components extract automatically. `init --app` also adds `pandacss()` to the app Vite config and Panda CSS layers to the app stylesheet.

## CLI & Open-Code Page Blocks

Scaffold any of the **10 open-code Page Blocks** directly into your codebase (with `forgekit-ui` imports pre-wired) or install the ForgeKit Agent Skill:

```bash
# List all 10 Page Blocks (add --components to list all 85 components)
npx forgekit-ui list

# Copy an open-code Page Block into your project
npx forgekit-ui add ai-chat-workspace --dir src/components/blocks
npx forgekit-ui add ai-agent-run-inspector --dir src/components/blocks

# Install ForgeKit Agent Skill for Claude Code, Cursor, Windsurf, Codex
npx skills add effinrich/forgekit-ui
# or via CLI:
npx forgekit-ui init-skill --dir .agents/skills/forgekit-ui
```

> **Note for `pnpm` users:** Importing blocks from `forgekit-ui/blocks` works with just `pnpm add forgekit-ui`. If you copy raw block source into your repo with `npx forgekit-ui add`, strict `pnpm` hoisting requires `lucide-react` (and `@ark-ui/react` for blocks that call `createListCollection`) to be listed in your app's own `package.json`.

### Included Page Blocks (10)

| Category | Blocks |
| --- | --- |
| **App Shells** | `DashboardShell` (`dashboard-shell`), `MasterDetailWorkspace` (`master-detail-workspace`) |
| **Authentication** | `AuthSignIn` (`auth-sign-in`), `TwoFactorVerify` (`two-factor-verify`) |
| **Flows & Settings** | `OnboardingWizard` (`onboarding-wizard`), `SettingsPageSection` (`settings-page-section`) |
| **SaaS & Data** | `PricingSection` (`pricing-section`), `DataTableInspector` (`data-table-inspector`) |
| **AI Interfaces** | `AiChatWorkspace` (`ai-chat-workspace`), `AiAgentRunInspector` (`ai-agent-run-inspector`) |

## AI, Agent Skills & MCP Native

ForgeKit UI ships machine-readable schemas (including AST-extracted `*Props` signatures, defaults, and JSDoc) and agent tooling right inside the npm package:

| Export | Description |
| --- | --- |
| `forgekit-ui` | 85 callable Ark UI v5 + Panda CSS v2 components with exported `*Props` types and compound sub-parts (`NoInlineStyle<P>` enforced) |
| `forgekit-ui/blocks` | 10 prop-driven, container-query-responsive Page Blocks + exported `*Props`, domain item types, and `BLOCK_REGISTRY` |
| `forgekit-ui/preset` | `forgekitPreset`, `createForgekitPreset(options?)`, `obsidianPreset`, and semantic token metadata |
| `forgekit-ui/styles.css` | Standalone statically extracted CSS bundle (Obsidian Dark + Alabaster Light) |
| `forgekit-ui/registry.json` | Machine-readable JSON manifest with AST-extracted component & block props, variant unions, slots & rules |
| `forgekit-ui/SKILL.md` | Agent Skill instructions (also at repo root for `npx skills add effinrich/forgekit-ui`) |
| `forgekit-ui/llms.txt` | Concise LLM documentation index |
| `forgekit-ui/llms-full.txt` | Full 85-component & 10-block Props API, variants & semantic token reference |

### Local MCP Server (7 Tools + 4 Resources)

Pair the ForgeKit UI stdio MCP server (`list_components`, `get_component`, `search_components`, `get_tokens`, `list_blocks`, `get_block`, `validate_snippet` + `forgekit://registry`, `forgekit://skill`, `forgekit://llms`, `forgekit://tokens`) with upstream Ark UI and Panda CSS MCP servers:

```json
{
  "mcpServers": {
    "forgekit-ui": {
      "command": "npx",
      "args": ["-y", "forgekit-ui", "mcp"]
    },
    "ark-ui": {
      "command": "npx",
      "args": ["-y", "@ark-ui/mcp"]
    },
    "panda-css": {
      "command": "npx",
      "args": ["-y", "@pandacss/mcp"]
    }
  }
}
```

## Architecture Highlights

- **85 Prop-Driven Components** — 17 Primitives, 26 Form Controls, 15 Overlays & Floating, 12 Navigation, 15 Data Display. Every component accepts typed `*Props` directly and keeps compound sub-parts attached via `Object.assign`.
- **10 Prop-Driven Page Blocks** — Import directly from `forgekit-ui/blocks` with typed data and callback props (zero-arg preview defaults included), or copy full source via `npx forgekit-ui add <block-id>`.
- **Zero Inline Styles Enforced** — Type-level `NoInlineStyle<P>` + Oxlint `react/forbid-dom-props` forbid `style={...}` across the entire codebase.
- **Real Chromium Browser Verification** — Every Storybook story and `play` test executes in headless Chromium via Vitest Browser Mode (`@storybook/addon-vitest` + `@vitest/browser-playwright`).

## Scripts & Workflows

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Node + Vite docs & `/api/adopt/*` worker server on port 3000 (`server.ts`) |
| `npm start` | Serve production `dist/` + `/api/adopt/*` worker on port 3000 (`server.ts`) |
| `npm run build` | Production docs build (`dist/`) |
| `npm run build:vercel` | Build docs (`dist/`) + static Storybook 11 (`dist/storybook/`) for Vercel & `story.to.design` |
| `npm run build:lib` | Build publishable `forgekit-ui` ESM bundle, `.d.ts` declarations, and `styles.css` (`dist-lib/`) |
| `npm run pack:check` | Run `build:lib` and preview exact npm tarball contents (`npm pack --dry-run`) |
| `npm run release:npm` | Publish `forgekit-ui` then `nx-forgekit-ui` at the same version (owner-only; add `-- --dry-run` to preview) |
| `npm run panda:css` | Extract atomic CSS into `src/styles/panda.css` |
| `npm run lint` | Run `oxlint --deny-warnings` and `tsc --noEmit` |
| `npm run format:check` | Verify `oxfmt` formatting |
| `npm run validate:arch` | Enforce feature-module architecture boundaries |
| `npm run adopt` | Run the Brand Adoption CLI (`scripts/adopt/cli.ts`) locally |
| `npm run test:adopt` | Run all 37 Brand Adoption tests (Phases A–D: extraction, ZIP packaging, synthesis, HTTP worker) |
| `npm run stories:sync` | Scaffold missing starter `.stories.tsx` files & sync auto-generated variant companions |
| `npm run stories:watch` | Watch `src/shared/ui/` for new components and recipe variant changes |
| `npm run test:browser` | Execute all Storybook `play` tests in headless Chromium |
| `npm run generate:ai` | AST-extract Props APIs and regenerate `public/registry.json`, `public/block-sources.json`, `public/llms*.txt`, and `SKILL.md` |
| `npm run paper:export` | Regenerate `public/paper-tokens.json`, `public/paper-artboards.json`, and inline-styled `public/paper-design-system.html` |
| `npm run paper:auth` | One-time OAuth 2.0 Device Code login for Paper Hosted MCP (saves gitignored `.env.paper.session`) |
| `npm run paper:push` | Push inline-styled artboards and tokens to a local Paper Desktop MCP server (`http://127.0.0.1:29979/mcp` or `paper mcp`) |
| `npm run paper:push:remote` | Push all 14 artboards and 141 Theme tokens to Paper Hosted MCP (`https://mcp.paper.design`) idempotently |
| `npm run paper:tokens` | Sync ForgeKit design tokens into the Paper Theme panel via `create_tokens` |
| `npm run paper:sync` | Run `paper:export` then `paper:push:remote` to refresh artifacts and update the Paper canvas in one step |
| `npm run mcp` | Start the local stdio MCP server from this repo |

### Paper Canvas Sync (`paper.design`)

ForgeKit UI serializes all 143 tokens, 85 components (including open overlay anatomy), and 10 Page Blocks into 14 inline-styled, `layer-name`-annotated artboards across Obsidian Dark and Alabaster Light (see [`design/PAPER.md`](design/PAPER.md) for the full guide).

- **Copy and paste into Paper:** Open `/paper` (`#/docs/paper`), click **Copy Visible Artboards** (or **Copy for Paper** on any individual artboard), and paste (`Ctrl+V` / `Cmd+V`) onto your Paper canvas.
- **Hosted Paper MCP sync:** Run `npm run paper:auth` once to authorize, then run `npm run paper:sync` whenever tokens, recipes, or blocks change. Existing populated artboards and tokens are skipped automatically, and all 14 artboards are arranged in a 7×2 Obsidian Dark / Alabaster Light matrix.
- **Local Paper Desktop MCP sync:** With Paper Desktop open locally, run `npm run paper:push` (supports `--theme obsidian|light`, `--artboard <key>`, `--file-id <id>`, `--force-recreate`, and `--dry-run`).

### Figma Sync (`story.to.design`)

Vercel deploys static Storybook automatically to [https://ui.forgekit.cloud/storybook/](https://ui.forgekit.cloud/storybook/) (with Obsidian Dark & Alabaster Light toolbar themes in `.storybook/preview.ts`). Point the `story.to.design` Figma plugin at that URL to generate Auto Layout ComponentSets and pull 1-click updates on every push.

### Public Suggestion Board & Discord

The docs app includes a live **Suggestions & Community** board at [https://ui.forgekit.cloud/#/community](https://ui.forgekit.cloud/#/community) backed by open GitHub Issues on `effinrich/forgekit-ui`, complete with upvote counts, category filters, and a pre-filled proposal composer. Set `VITE_DISCORD_INVITE_URL` in your deployment environment to enable the live Discord invite CTA.

## FAQ

**What is Panda CSS?**
Panda CSS is zero-runtime, build-time CSS-in-JS. You write styles in TypeScript. At build time Panda extracts static CSS. Nothing from Panda runs in the browser.

**What is Ark UI?**
Ark UI is a headless React library of accessible primitives (Zag.js state machines). ForgeKit wraps Ark UI v5 with Panda CSS v2 recipes, so you get the behavior and the look.

**How does the CLI work?**
`npx forgekit-ui list` prints the 10 Page Blocks. Add `--components` to list all 85 components. `npx forgekit-ui add <block-id> --dir src/components/blocks` copies that block's source into your project. `npx forgekit-ui init-skill --dir .agents/skills/forgekit-ui` writes `SKILL.md` for AI coding agents. `npx forgekit-ui mcp` starts the local stdio MCP server.

**How does theming work?**
Set `data-theme="obsidian"` or `data-theme="light"` on `<html>`. Semantic tokens (`bg.canvas`, `bg.panel`, `fg.strong`, `border.default`, `accent.default`, and the rest) swap through CSS custom properties. No stylesheet reload.

**Can I use it without Panda?**
Yes. Import `forgekit-ui/styles.css` and the components or blocks directly. `@pandacss/dev` is an optional peer—only install it if your app also uses Panda CSS v2 and imports `forgekitPreset` or `createForgekitPreset` from `forgekit-ui/preset`.

## License

MIT © [Rich Tillman](https://github.com/effinrich/forgekit-ui)

<!-- atlas:begin -->
**85 components. 10 open-code page blocks. 7 MCP tools, 4 resources. 1,291 downloads since 30 Nov.**
<!-- atlas:end -->
