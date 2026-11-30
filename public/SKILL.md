---
name: "forgekit-ui"
description: >-
  Guides AI coding agents building React UIs with ForgeKit UI — an 84-component,
  10-block pure Ark UI v5 + Panda CSS v2 design system with Obsidian Dark and Alabaster
  High-Contrast Light semantic tokens, machine-readable registry.json, and a strict zero-inline-style contract.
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
3. **Compound Anatomy**: All `sva` components must use their compound slots (e.g. `<Separator.Root><Separator.Line /></Separator.Root>`, `<Card.Root><Card.Header>...</Card.Header></Card.Root>`, `<Dialog.Root>...`). Check `/registry.json` or `get_component` before composing.
4. **Forward Conflicting Ark Props**: When wrapping an Ark UI primitive whose prop collides with a CSS property (e.g. `ImageCropper.Handle` `position`), pass `{ forwardProps: ['position'] }` to `withContext`.
5. **Validate Generated Snippets**: Call the MCP `validate_snippet` tool on every generated TSX snippet to catch inline styles, invalid imports, or broken compound anatomy before finishing.
6. **Extract Static CSS & Verify**: After modifying recipes, run `npm run panda:css` (`diagnostics: 0`) and verify with `npm run format:check && npm run validate:arch && npm run lint && npm run test:browser`.

## CLI Scaffolding

```bash
npx @forgekit/ui list
npx @forgekit/ui add ai-chat-workspace --dir src/components/blocks
npx @forgekit/ui init-skill
```

## Component Inventory (84 Components)

- **Primitives (16)**: Button, IconButton, Badge, Text, Heading, Icon, Link, Code, Kbd, Clipboard, Separator, Toggle, QrCode, DownloadTrigger, Swap, Status
- **Form Controls (26)**: Input, Textarea, Field, Checkbox, Switch, RadioGroup, Select, Combobox, Slider, NumberInput, PinInput, DatePicker, SearchSelect, TagsInput, PasswordInput, FileUpload, ToggleGroup, Fieldset, Editable, Listbox, ColorPicker, RatingGroup, AngleSlider, DateInput, SignaturePad, ImageCropper
- **Overlays & Floating (15)**: Dialog, Drawer, Popover, Tooltip, HoverCard, Menu, Toast, Alert, AlertDialog, CommandPalette, ContextMenu, FloatingPanel, Banner, Tour, Sheet
- **Navigation (12)**: Tabs, Accordion, Pagination, SegmentGroup, Steps, TreeView, Collapsible, NavigationMenu, Breadcrumb, Toc, ActionBar, SidebarNav
- **Data Display (15)**: Card, Table, Avatar, Progress, Skeleton, Spinner, Splitter, ScrollArea, Stat, EmptyState, Carousel, JsonTreeView, Timer, Marquee, Timeline

## Quick Usage Pattern

```tsx
import { Button, Card, Separator, Status } from '@forgekit/ui';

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

## Page Blocks (10 Ready-Made Open-Code Sections)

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
- `list_components`: Filter all 84 components by category or recipe type.
- `get_component`: Retrieve anatomy parts, exact variant unions, usage snippet, and full TypeScript recipe source.
- `search_components`: Fuzzy search components by name, engine, part, or summary.
- `get_tokens`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- `list_blocks`: Filter all 10 free open-code page blocks by category (`shells`, `auth`, `forms`, `saas`, `ai`).
- `get_block`: Retrieve composed primitives and full TypeScript source for a page block.
- `validate_snippet`: Lint generated TSX for zero-inline-styles, semantic tokens, valid `@forgekit/ui` imports, and compound anatomy rules.

MCP Resources: `forgekit://registry`, `forgekit://skill`, `forgekit://llms`, `forgekit://tokens`.
