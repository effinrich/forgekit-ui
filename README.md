<p align="center">
  <img src="https://raw.githubusercontent.com/effinrich/forgekit-ui/main/public/forgekit-logo.jpg" alt="ForgeKit UI logo" width="96" />
</p>

<h1 align="center">ForgeKit UI</h1>

<p align="center">
  Pure <strong>Ark UI v5 + Panda CSS v2</strong> React 19 component kit (85 components + 10 open-code Page Blocks) with dual <strong>Obsidian Dark</strong> &amp; <strong>Alabaster High-Contrast Light</strong> semantic tokens, zero inline styles, CLI scaffolding, and native AI/MCP tooling.
</p>

<p align="center">
  <a href="https://ui.forgekit.cloud"><strong>Live Docs &amp; Theme Builder</strong></a> ·
  <a href="https://ui.forgekit.cloud/storybook/"><strong>Storybook</strong></a> ·
  <a href="https://ui.forgekit.cloud/#/community"><strong>Suggestion Board</strong></a> ·
  <a href="https://github.com/effinrich/forgekit-ui/issues"><strong>Issues</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/forgekit-ui"><img src="https://img.shields.io/npm/v/forgekit-ui.svg?style=flat-square" alt="npm version" /></a>
  <a href="https://github.com/effinrich/forgekit-ui/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-10B981.svg?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/React-19-11161D?style=flat-square" alt="React 19" />
  <img src="https://img.shields.io/badge/Ark%20UI-v5-11161D?style=flat-square" alt="Ark UI v5" />
  <img src="https://img.shields.io/badge/Panda%20CSS-v2-11161D?style=flat-square" alt="Panda CSS v2" />
</p>

ForgeKit UI is a React 19 component kit for developers who want Ark UI v5 primitives styled with Panda CSS v2. You get 85 accessible components, 10 open-code Page Blocks, a CLI that copies those blocks into your repo, and two themes (Obsidian Dark and Alabaster High-Contrast Light). Browse the live kit at **[ui.forgekit.cloud](https://ui.forgekit.cloud/)**.

## Why this exists

Park UI never upgraded to Panda CSS v2. I wanted an Ark UI v5 kit that actually ran on Panda v2, so I built one. That's ForgeKit UI.

## Beta

This is beta. It's usable now. Try it, then [open a GitHub issue](https://github.com/effinrich/forgekit-ui/issues) or use the [public suggestion board](https://ui.forgekit.cloud/#/community) with what worked and what didn't.

## Quick start

### In your own app

```bash
npm install forgekit-ui
```

> Peer dependencies: `react >= 19`, `react-dom >= 19` (optional: `@pandacss/dev >= 2.0.0` if extending `forgekitPreset`). `@ark-ui/react` and `lucide-react` are installed automatically as direct dependencies and remain external in the ESM bundle for tree-shaking.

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

#### Dual Theme Switching

Toggle between **Obsidian Dark** and **Alabaster High-Contrast Light** with zero CSS reloads:

```ts
document.documentElement.dataset.theme = 'obsidian'; // or 'light'
```

#### Optional Panda CSS v2 Preset

If your app also uses Panda CSS v2, extend `forgekitPreset` in `panda.config.ts` to share all semantic tokens (`bg.canvas`, `bg.panel`, `fg.strong`, `border.default`, `accent.default`, etc.):

```ts
import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { forgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  presets: [presetBase, forgekitPreset],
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

Open [http://localhost:3000](http://localhost:3000). That's the Vite docs playground (port 3000). Click a component or a Page Block and you're looking at the real kit.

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
| `forgekit-ui` | 85 Ark UI v5 + Panda CSS v2 components (`NoInlineStyle<P>` enforced) |
| `forgekit-ui/blocks` | 10 container-query-responsive open-code Page Blocks + `BLOCK_REGISTRY` |
| `forgekit-ui/preset` | `forgekitPreset` (`obsidianPreset`) Panda CSS v2 preset & token metadata |
| `forgekit-ui/styles.css` | Standalone statically extracted CSS bundle (Obsidian Dark + Alabaster Light) |
| `forgekit-ui/registry.json` | Machine-readable JSON manifest with extracted recipe variant unions, slots & rules |
| `forgekit-ui/SKILL.md` | Agent Skill instructions (also at repo root for `npx skills add effinrich/forgekit-ui`) |
| `forgekit-ui/llms.txt` | Concise LLM documentation index |
| `forgekit-ui/llms-full.txt` | Full 85-component API, variants & semantic token reference |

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

- **85 Components** — 17 Primitives, 26 Form Controls, 15 Overlays & Floating, 12 Navigation, 15 Data Display.
- **Zero Inline Styles Enforced** — Type-level `NoInlineStyle<P>` + Oxlint `react/forbid-dom-props` forbid `style={...}` across the entire codebase.
- **Real Chromium Browser Verification** — Every Storybook story and `play` test executes in headless Chromium via Vitest Browser Mode (`@storybook/addon-vitest` + `@vitest/browser-playwright`).

## Scripts & Workflows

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
| `npm run devrel:context` | Print verified git/registry release context for DevRel drafting |
| `npm run mcp` | Start the local stdio MCP server |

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
Yes. Import `forgekit-ui/styles.css` and the components. `@pandacss/dev` is an optional peer. Reach for `forgekitPreset` only if your app also uses Panda CSS v2.

## License

MIT © [Rich Tillman](https://github.com/effinrich/forgekit-ui)

<!-- atlas:begin -->
**84 components. 10 open-code page blocks. 7 MCP tools, 4 resources. 327 downloads since 30 Nov.**
<!-- atlas:end -->
