<p align="center">
  <img src="https://raw.githubusercontent.com/effinrich/forgekit-ui/main/public/forgekit-logo.jpg" alt="ForgeKit UI logo" width="96" />
</p>

<h1 align="center">ForgeKit UI</h1>

<p align="center">
  Pure <strong>Ark UI v5 + Panda CSS v2</strong> React 19 component kit (84 components + 10 open-code Page Blocks) with dual <strong>Obsidian Dark</strong> &amp; <strong>Alabaster High-Contrast Light</strong> semantic tokens, zero inline styles, CLI scaffolding, and native AI/MCP tooling.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/forgekit-ui"><img src="https://img.shields.io/npm/v/forgekit-ui.svg?style=flat-square" alt="npm version" /></a>
  <a href="https://github.com/effinrich/forgekit-ui/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-10B981.svg?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/React-19-11161D?style=flat-square" alt="React 19" />
  <img src="https://img.shields.io/badge/Ark%20UI-v5-11161D?style=flat-square" alt="Ark UI v5" />
  <img src="https://img.shields.io/badge/Panda%20CSS-v2-11161D?style=flat-square" alt="Panda CSS v2" />
</p>

## Install

```bash
npm install forgekit-ui @ark-ui/react lucide-react
```

> Peer dependencies: `react >= 19`, `react-dom >= 19`, `@ark-ui/react >= 5.40.0`, `lucide-react >= 0.546.0` (optional: `@pandacss/dev >= 2.0.0` if extending the Panda preset).

## Quick Start

Import the prebuilt stylesheet once in your app entry, set `data-theme="obsidian"` (or `"light"`) on `<html>`, and compose components or full Page Blocks:

```tsx
import 'forgekit-ui/styles.css';
import { Button, Card, Separator, Status } from 'forgekit-ui';
import { AiChatWorkspace } from 'forgekit-ui/blocks';

export function App() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>ForgeKit UI</Card.Title>
        <Card.Description>Zero-runtime Panda CSS v2 + Ark UI v5</Card.Description>
      </Card.Header>
      <Card.Body>
        <Status.Root tone="emerald">
          <Status.Dot>
            <Status.Pulse />
          </Status.Dot>
          <Status.Label>Operational</Status.Label>
        </Status.Root>
        <Separator.Root>
          <Separator.Line />
        </Separator.Root>
        <AiChatWorkspace />
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">
          Deploy
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}
```

### Dual Theme Switching

Toggle between **Obsidian Dark** and **Alabaster High-Contrast Light** with zero CSS reloads:

```ts
document.documentElement.dataset.theme = 'obsidian'; // or 'light'
```

### Optional Panda CSS v2 Preset

If your app also uses Panda CSS v2, extend `forgekitPreset` in `panda.config.ts` to share all semantic tokens (`bg.canvas`, `bg.panel`, `fg.strong`, `border.default`, `accent.default`, etc.):

```ts
import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { forgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  presets: [presetBase, forgekitPreset],
});
```

## CLI & Open-Code Page Blocks

Scaffold any of the **10 open-code Page Blocks** directly into your codebase (with `forgekit-ui` imports pre-wired) or install the ForgeKit Agent Skill:

```bash
# List all 10 Page Blocks (add --components to list all 84 components)
npx forgekit-ui list

# Copy an open-code Page Block into your project
npx forgekit-ui add ai-chat-workspace --dir src/components/blocks
npx forgekit-ui add ai-agent-run-inspector --dir src/components/blocks

# Install ForgeKit Agent Skill for Claude Code, Cursor, Windsurf, Codex
npx skills add effinrich/forgekit-ui
# or via CLI:
npx forgekit-ui init-skill --dir .agents/skills/forgekit-ui
```

### Included Page Blocks (10)

| Category | Blocks |
| --- | --- |
| **App Shells** | `DashboardShell` (`dashboard-shell`), `MasterDetailWorkspace` (`master-detail-workspace`) |
| **Authentication** | `AuthSignIn` (`auth-sign-in`), `TwoFactorVerify` (`two-factor-verify`) |
| **Flows & Settings** | `OnboardingWizard` (`onboarding-wizard`), `SettingsPageSection` (`settings-page-section`) |
| **SaaS & Data** | `PricingSection` (`pricing-section`), `DataTableInspector` (`data-table-inspector`) |
| **AI Interfaces** | `AiChatWorkspace` (`ai-chat-workspace`), `AiAgentRunInspector` (`ai-agent-run-inspector`) |

## AI, Agent Skills & MCP Native

ForgeKit UI ships machine-readable schemas and agent tooling right inside the npm package:

| Export | Description |
| --- | --- |
| `forgekit-ui` | 84 Ark UI v5 + Panda CSS v2 components (`NoInlineStyle<P>` enforced) |
| `forgekit-ui/blocks` | 10 container-query-responsive open-code Page Blocks + `BLOCK_REGISTRY` |
| `forgekit-ui/preset` | `forgekitPreset` (`obsidianPreset`) Panda CSS v2 preset & token metadata |
| `forgekit-ui/styles.css` | Standalone statically extracted CSS bundle (Obsidian Dark + Alabaster Light) |
| `forgekit-ui/registry.json` | Machine-readable JSON manifest with extracted recipe variant unions, slots & rules |
| `forgekit-ui/SKILL.md` | Agent Skill instructions (also at repo root for `npx skills add effinrich/forgekit-ui`) |
| `forgekit-ui/llms.txt` | Concise LLM documentation index |
| `forgekit-ui/llms-full.txt` | Full 84-component API, variants & semantic token reference |

### Local MCP Server (7 Tools + 4 Resources)

Pair the ForgeKit UI stdio MCP server (`list_components`, `get_component`, `search_components`, `get_tokens`, `list_blocks`, `get_block`, `validate_snippet` + `forgekit://registry`, `forgekit://skill`, `forgekit://llms`, `forgekit://tokens`) with upstream Ark UI and Panda CSS MCP servers:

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

## Architecture Highlights

- **84 Components** — 16 Primitives, 26 Form Controls, 15 Overlays & Floating, 12 Navigation, 15 Data Display.
- **Zero Inline Styles Enforced** — Type-level `NoInlineStyle<P>` + Oxlint `react/forbid-dom-props` forbid `style={...}` across the entire codebase.
- **Real Chromium Browser Verification** — Every Storybook 11 story and `play` test executes in headless Chromium via Vitest Browser Mode (`@storybook/addon-vitest` + `@vitest/browser-playwright`).

## Local Development (Contributors)

```bash
git clone https://github.com/effinrich/forgekit-ui.git
cd forgekit-ui
npm install
npm run panda:css
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite docs & playground server on port 3000 |
| `npm run build` | Production docs build (`dist/`) |
| `npm run build:vercel` | Build docs (`dist/`) + static Storybook 11 (`dist/storybook/`) for Vercel & `story.to.design` |
| `npm run build:lib` | Build publishable `forgekit-ui` ESM bundle, `.d.ts` declarations, and `styles.css` (`dist-lib/`) |
| `npm run pack:check` | Run `build:lib` and preview exact npm tarball contents (`npm pack --dry-run`) |
| `npm run panda:css` | Extract atomic CSS into `src/styles/panda.css` |
| `npm run lint` | Run `oxlint --deny-warnings` and `tsc --noEmit` |
| `npm run format:check` | Verify `oxfmt` formatting |
| `npm run validate:arch` | Enforce feature-module architecture boundaries |
| `npm run stories:sync` | Scaffold missing starter `.stories.tsx` files & sync auto-generated variant companions |
| `npm run stories:watch` | Watch `src/shared/ui/` for new components and recipe variant changes |
| `npm run test:browser` | Execute all Storybook `play` tests in headless Chromium |
| `npm run generate:ai` | Regenerate `public/registry.json`, `public/block-sources.json`, `public/llms*.txt`, and `SKILL.md` |
| `npm run mcp` | Start the local stdio MCP server |

### Figma Sync (`story.to.design`)

Vercel deploys static Storybook automatically to `<your-vercel-url>/storybook/` (with Obsidian Dark & Alabaster Light toolbar themes in `.storybook/preview.ts`). Point the `story.to.design` Figma plugin at that URL to generate Auto Layout ComponentSets and pull 1-click updates on every push.

## License

MIT © [Rich Tillman](https://github.com/effinrich/forgekit-ui)
