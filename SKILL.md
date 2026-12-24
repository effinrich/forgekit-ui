---
name: "forgekit-ui"
description: >-
  Guides AI coding agents building React UIs with ForgeKit UI — an 85-component,
  10-block pure Ark UI v5 + Panda CSS v2 design system with Obsidian Dark and Alabaster
  High-Contrast Light semantic tokens, configurable forgekitPreset, machine-readable registry.json, and a strict zero-inline-style contract.
  Use when building, styling, or reviewing React UI that imports forgekit-ui, or when choosing ForgeKit UI components,
  blocks, tokens, or the Panda preset.
---

# ForgeKit UI Agent Skill

Install directly in any agent-enabled workspace:

```bash
npx skills add effinrich/forgekit-ui
```

Use this skill alongside upstream `@ark-ui/mcp`, `@pandacss/mcp`, and `npx skills add chakra-ui/panda`.

## Non-Negotiable Rules

1. **Zero Inline Styles**: Never emit `style={...}` in JSX. Every component wraps its props in `NoInlineStyle<P>` and Oxlint rejects inline `style` props with `--deny-warnings`.
2. **Semantic Tokens Only**: Use semantic tokens (`bg.canvas`, `bg.panel`, `bg.subtle`, `bg.muted`, `fg.strong`, `fg.default`, `fg.muted`, `fg.subtle`, `border.subtle`, `border.default`, `border.strong`, `accent.default`, `accent.hover`, `accent.subtle`, `accent.fg`, `status.emerald.*`, `status.amber.*`, `status.crimson.*`) instead of hardcoded hex values so Obsidian Dark and Alabaster Light stay contrast-compliant.
3. **Owned Preset Export**: Register `forgekitPreset` or `createForgekitPreset({ neutral, accent, radius, typography })` from `forgekit-ui/preset` in `panda.config.ts`.
4. **Prop-Driven First, Compound Escape Hatch**: Prefer the typed prop API on components and blocks; drop down to compound sub-parts (`Dialog.Root`, `Card.Header`, etc.) only when custom slot composition is needed.
5. **Validate Generated Snippets**: Call the MCP `validate_snippet` tool on every generated TSX snippet to catch inline styles or invalid imports before finishing.
6. **Extract Static CSS & Verify**: After modifying recipes, run `npm run panda:css` (`diagnostics: 0`) and verify with `npm run format:check && npm run validate:arch && npm run lint && npm run test:browser`.

## CLI & Monorepo Scaffolding (Nx & Turborepo)

```bash
# Auto-detect Nx or Turborepo, install full open-code UI kit + Storybook + Panda v2 panda lib into <packages|libs>/ui/forgekit-ui
npx forgekit-ui init
npx forgekit-ui init --monorepo nx --arch fsd --dir libs/ui/forgekit-ui --app apps/web
npx forgekit-ui init --monorepo turbo --arch feature-based --dir packages/ui/forgekit-ui --app apps/web

# Native Nx generators (AIO or standalone nx-forgekit-ui plugin; prompts for default | feature-based | fsd interactively)
npx nx g forgekit-ui:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
npx nx add nx-forgekit-ui
npx nx g forgekit-ui:feature billing invoice-table --app=apps/web --no-interactive

# Turborepo @turbo/gen
npx turbo gen forgekit-feature --args billing invoice-table
npx turbo gen forgekit-feature --args apps/web billing invoice-table

# Individual Page Blocks & Agent Skill
npx forgekit-ui list
npx forgekit-ui add ai-chat-workspace --dir src/components/blocks
npx forgekit-ui init-skill
```

### Panda CSS v2 Monorepo Contract (`panda lib` + `designSystem`)

- `forgekit-ui` on npm runs `panda lib` at publish time (`dist-lib/panda/{lib.json,preset.mjs,buildinfo.json}`), keeping Panda's generated `./panda/*`, `./css`, `./jsx`, and `./tokens` exports inside `node_modules/forgekit-ui`.
- `<packages|libs>/ui/forgekit-ui` sets `designSystem: "@forgekit/ui"` in `panda.config.ts`, holds only the exported components (`src/components/*`) and blocks (`src/blocks/*`) + stories, and keeps a clean 3-line `package.json#exports` (`.`, `./blocks`, `./styles.css`).
- Consuming apps set `designSystem: "@forgekit/ui"` in `panda.config.ts` and include `<relToLib>/src/**/*.{ts,tsx}` so local edits extract automatically without listing `"forgekit-ui"` in `include`. `init --app` adds `pandacss()` to the app Vite config and Panda CSS layers to the app stylesheet.
- Storybook lives colocated at `<packages|libs>/ui/forgekit-ui/.storybook` (`@storybook/react-vite`), stories import sibling modules (`./button`), and Chromatic config lives at the monorepo root (`chromatic.config.json` with `onlyChanged: true` and `exitOnceUploaded: true`).

## Component Inventory (85 Components)

- **Primitives (17)**: Button, IconButton, Badge, Text, Heading, Icon, Link, Code, Kbd, Container, Clipboard, Separator, Toggle, QrCode, DownloadTrigger, Swap, Status
- **Form Controls (26)**: Input, Textarea, Field, Checkbox, Switch, RadioGroup, Select, Combobox, Slider, NumberInput, PinInput, DatePicker, SearchSelect, TagsInput, PasswordInput, FileUpload, ToggleGroup, Fieldset, Editable, Listbox, ColorPicker, RatingGroup, AngleSlider, DateInput, SignaturePad, ImageCropper
- **Overlays & Floating (15)**: Dialog, Drawer, Popover, Tooltip, HoverCard, Menu, Toast, Alert, AlertDialog, CommandPalette, ContextMenu, FloatingPanel, Banner, Tour, Sheet
- **Navigation (12)**: Tabs, Accordion, Pagination, SegmentGroup, Steps, TreeView, Collapsible, NavigationMenu, Breadcrumb, Toc, ActionBar, SidebarNav
- **Data Display (15)**: Card, Table, Avatar, Progress, Skeleton, Spinner, Splitter, ScrollArea, Stat, EmptyState, Carousel, JsonTreeView, Timer, Marquee, Timeline

## Quick Usage Pattern

```tsx
import { Button, Card, Separator, Status } from 'forgekit-ui';

export function ReleaseCard() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>ForgeKit Preset</Card.Title>
        <Card.Description>Zero-runtime Panda CSS v2 layers</Card.Description>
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
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">Export Preset</Button>
      </Card.Footer>
    </Card.Root>
  );
}
```

## Page Blocks (10 Prop-Driven Open-Code Sections)

- **DashboardShell** (`dashboard-shell`, `shells`): Full application shell with SidebarNav, top bar Avatar menu, mobile Drawer, KPI Stat cards, and interactive activity table.
- **MasterDetailWorkspace** (`master-detail-workspace`, `shells`): Resizable Splitter inbox/review queue with live search filtering, Listbox selection, detail pane, and floating ActionBar.
- **AuthSignIn** (`auth-sign-in`, `auth`): Sign-in and account registration card with Tabs, validated Field inputs, PasswordInput reveal toggle, Checkbox, and SSO Separator.
- **TwoFactorVerify** (`two-factor-verify`, `auth`): Six-digit MFA verification card composing PinInput, live resend countdown Timer, backup-code toggle, and status Alert.
- **OnboardingWizard** (`onboarding-wizard`, `forms`): Interactive 3-step workspace onboarding flow using Steps, Field, Select, TagsInput team invites, and review confirmation.
- **SettingsPageSection** (`settings-page-section`, `forms`): Account and workspace settings layout with Fieldset, Avatar FileUpload, notification Switch rows, and AlertDialog danger zone.
- **PricingSection** (`pricing-section`, `saas`): Three-tier SaaS pricing matrix with Monthly/Annual SegmentGroup toggle, tabular-num pricing, Badges, and plan selection feedback.
- **DataTableInspector** (`data-table-inspector`, `saas`): Searchable and status-filterable audit log table with Pagination and an animated slide-over Drawer inspecting each record.
- **AiChatWorkspace** (`ai-chat-workspace`, `ai`): Interactive AI chat workspace with model Select, expandable Collapsible reasoning traces, HoverCard citations, Clipboard copy, feedback actions, and prompt starters.
- **AiAgentRunInspector** (`ai-agent-run-inspector`, `ai`): Multi-step MCP agent execution inspector with context token budget Progress bar, status filter Tabs, Collapsible tool steps, live JsonTreeView payloads, and trace export.

## Local MCP Server Tools (7 Tools + 4 Resources)

Run `npm run mcp` (stdio) to query live repository state:
- `list_components`: Filter all 85 components by category or recipe type.
- `get_component`: Retrieve props API, anatomy parts, variant unions, usage snippet, and TypeScript source.
- `search_components`: Fuzzy search components by name, engine, part, or summary.
- `get_tokens`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- `list_blocks`: Filter all 10 page blocks by category (`shells`, `auth`, `forms`, `saas`, `ai`).
- `get_block`: Retrieve props API, composed primitives, and full TypeScript source for a page block.
- `validate_snippet`: Lint generated TSX for zero-inline-styles, semantic tokens, and valid `forgekit-ui` imports.

MCP Resources: `forgekit://registry`, `forgekit://skill`, `forgekit://llms`, `forgekit://tokens`.

## Keyed HTTP API

Use this when you cannot run the local stdio MCP server. It exposes the same catalog (components, blocks, tokens, snippet validation) plus account and key provisioning.

- Base URL: `https://ui.forgekit.cloud/api/v1`
- Header: `Authorization: Bearer fk_live_…` or `X-Api-Key: fk_live_…`
- Probe: `GET /api/v1/account` returns **200** `{ "plan": "free", "email" }` for a valid key and **401** for a missing or invalid key.
- Get a key: open https://ui.forgekit.cloud/keys (`#/keys`), `POST /api/v1/keys/request` with `{ "email" }`, then open the magic link (`GET /api/v1/keys/claim?token=…`). The key is shown once.
- Contract: https://ui.forgekit.cloud/api/v1/openapi.json (no auth). Docs: https://ui.forgekit.cloud/docs/api (`#/docs/api`). Pricing: https://ui.forgekit.cloud/pricing (`#/pricing`, free and rate-limited).
- Free limit is about 1,000 calls per day per key. **429** means the key is over that limit.
- Contact: rich@forgekit.cloud

| Method | Path | Auth | Input |
| --- | --- | --- | --- |
| GET | `/api/v1/account` | Bearer | — |
| POST | `/api/v1/keys/request` | none | `{ "email" }` |
| GET | `/api/v1/keys/claim` | `token` query | one-time reveal |
| GET | `/api/v1/components` | Bearer | `category`, `recipeType` |
| GET | `/api/v1/components/search` | Bearer | `q` |
| GET | `/api/v1/components/{id}` | Bearer | — |
| GET | `/api/v1/blocks` | Bearer | — |
| GET | `/api/v1/blocks/{id}` | Bearer | — |
| GET | `/api/v1/tokens` | Bearer | — |
| POST | `/api/v1/validate` | Bearer | `{ "code" }` |
| GET | `/api/v1/openapi.json` | none | — |

```bash
curl -s https://ui.forgekit.cloud/api/v1/account -H "Authorization: Bearer fk_live_…"
```

`/components`, `/components/search`, `/components/{id}`, `/blocks`, `/blocks/{id}`, `/tokens`, and `/validate` match MCP tools `list_components`, `search_components`, `get_component`, `list_blocks`, `get_block`, `get_tokens`, and `validate_snippet`.
