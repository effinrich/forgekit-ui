<p align="center">
  <img src="./public/forgekit-logo.jpg" alt="ForgeKit UI logo" width="96" />
</p>

# ForgeKit UI

**ForgeKit UI** (`@forgekit/ui`, `effinrich/forgekit-ui`) is a pure **Ark UI v5 + Panda CSS v2** React component kit and open-code Page Blocks library with dual **Obsidian Dark** & **Alabaster High-Contrast Light** semantic tokens, a live Theme Builder & Exporter, and built-in AI/MCP tooling.

## Highlights

- **84 Components** — Headless `@ark-ui/react` state machines paired with statically extracted Panda CSS v2 `cva` / `sva` recipes (`src/shared/ui/`).
- **10 Open-Code Page Blocks** — Full-section React layouts (`DashboardShell`, `MasterDetailWorkspace`, `AuthSignIn`, `TwoFactorVerify`, `OnboardingWizard`, `SettingsPageSection`, `PricingSection`, `DataTableInspector`, `AiChatWorkspace`, `AiAgentRunInspector`) with interactive Desktop/Tablet/Mobile viewport previews and raw `.tsx` source export (`src/shared/blocks/`).
- **Zero Inline Styles Enforced** — Type-level `NoInlineStyle<P>` plus Oxlint `react/forbid-dom-props` (`style` forbidden across the entire codebase).
- **Dual-Theme Semantic Tokens** — Switch instantaneously between Obsidian Dark (`data-theme="obsidian"`) and Alabaster High-Contrast Light (`data-theme="light"`) via `forgekitPreset` (`src/preset/index.ts`).
- **Live Theme Builder & Exporter** — Customize brand accent, typography, radius, and surface contrast in real time and export CSS custom properties, Panda preset overrides, or JSON tokens (`#/themes`).
- **AI, Agent Skills, CLI & MCP Native** — Ships machine-readable `public/registry.json` (extracted recipe variant unions & anatomy), root `SKILL.md` (`npx skills add effinrich/forgekit-ui`), `public/llms.txt`, `public/llms-full.txt`, a publishable scaffolding CLI (`bin/forgekit.mjs`), and a local stdio MCP server (`scripts/mcp-server.ts`) with 7 tools (`list_components`, `get_component`, `search_components`, `get_tokens`, `list_blocks`, `get_block`, `validate_snippet`) and 4 resources (`forgekit://registry`, `forgekit://skill`, `forgekit://llms`, `forgekit://tokens`).
- **Real Chromium Browser Verification** — Every Storybook 11 story and `play` interaction test runs in headless Chromium via Vitest Browser Mode (`@storybook/addon-vitest` + `@vitest/browser-playwright`).

## Quick Start

```bash
npm install
npm run panda:css
npm run dev
```

Open `http://localhost:3000` to browse the ForgeKit UI docs, interactive component playground, Page Blocks gallery, Theme Builder, and AI & MCP Hub.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Production docs build (`vite build` -> `dist/`) |
| `npm run build:lib` | Build publishable `@forgekit/ui` ESM bundle, `.d.ts` declarations, and `styles.css` (`dist-lib/`) |
| `npm run pack:check` | Run `build:lib` and preview exact npm tarball contents (`npm pack --dry-run`) |
| `npm run panda:codegen` | Regenerate Panda CSS `styled-system/` helpers |
| `npm run panda:css` | Extract atomic CSS into `src/styles/panda.css` |
| `npm run lint` | Run `oxlint --deny-warnings` and `tsc --noEmit` |
| `npm run format` | Format `src/` and `.storybook/` with `oxfmt` |
| `npm run format:check` | Verify formatting without mutating files |
| `npm run validate:arch` | Enforce feature-module architecture boundaries |
| `npm run storybook` | Launch Storybook 11 on port 6006 |
| `npm run build-storybook` | Build static Storybook bundle |
| `npm run test:browser` | Execute all Storybook `play` tests in headless Chromium |
| `npm run generate:ai` | Regenerate `public/registry.json`, `public/block-sources.json`, `public/llms.txt`, `public/llms-full.txt`, root `SKILL.md`, and TS bindings |
| `npm run mcp` | Start the local ForgeKit UI stdio MCP server (7 tools + 4 resources) |

## Package Exports & CLI (`@forgekit/ui`)

```tsx
import '@forgekit/ui/styles.css';
import { Button, Dialog, SearchSelect } from '@forgekit/ui';
import { AiChatWorkspace, AiAgentRunInspector, DashboardShell } from '@forgekit/ui/blocks';
```

Scaffold open-code blocks or install the agent skill directly:

```bash
npx skills add effinrich/forgekit-ui
npx @forgekit/ui list
npx @forgekit/ui add ai-chat-workspace --dir src/components/blocks
npx @forgekit/ui init-skill
```

Optional Panda CSS v2 preset integration (`panda.config.ts`):

```ts
import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { forgekitPreset } from '@forgekit/ui/preset';

export default defineConfig({
  presets: [presetBase, forgekitPreset],
});
```

Machine-readable AI exports are also bundled in the package: `@forgekit/ui/registry.json`, `@forgekit/ui/SKILL.md`, `@forgekit/ui/llms.txt`, and `@forgekit/ui/llms-full.txt`.

## Project Structure

```text
src/
├── app/               # 3-column docs shell, hash routing, global theme & builder state
├── features/          # Feature modules (docs, catalog, blocks, tokens, architecture, themes, ai-mcp)
├── preset/            # Panda CSS v2 preset (forgekitPreset / obsidianPreset) & token metadata
├── shared/
│   ├── ai/            # Generated registry.json, SKILL.md & llms.txt bindings
│   ├── blocks/        # 10 composable Page Blocks (incl. AI Interfaces) + block registry
│   ├── catalog/       # 84-component registry & metadata
│   ├── types/         # Shared TypeScript contracts (NoInlineStyle, DocsRoute, theme types)
│   └── ui/            # 84 Ark UI v5 + Panda CSS v2 components + colocated Chromium stories
└── styles/            # Global stylesheet & Panda CSS v2 extraction output
bin/
└── forgekit.mjs               # Publishable CLI (list, add, init-skill, mcp)
scripts/
├── generate-ai-artifacts.ts   # Generates registry.json, block-sources.json, SKILL.md, llms.txt
├── mcp-server.ts              # Local stdio MCP server (7 tools + 4 resources)
└── validate-architecture.mjs  # Feature-boundary architecture checker
```

## MCP Configuration

Pair the local ForgeKit UI MCP server with upstream Ark UI and Panda CSS MCP servers:

```json
{
  "mcpServers": {
    "forgekit-ui": {
      "command": "npx",
      "args": ["tsx", "scripts/mcp-server.ts"]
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
