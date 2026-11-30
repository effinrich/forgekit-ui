---
name: "forgekit-ui"
description: >-
  Guides AI coding agents building React UIs with ForgeKit UI — an 84-component
  pure Ark UI v5 + Panda CSS v2 design system with Obsidian Dark and Alabaster
  High-Contrast Light semantic tokens and a strict zero-inline-style contract.
---

# ForgeKit UI Agent Skill

Use this skill alongside upstream `@ark-ui/mcp`, `@pandacss/mcp`, and `npx skills add chakra-ui/panda`.

## Non-Negotiable Rules

1. **Zero Inline Styles**: Never emit `style={...}` in JSX. Every component wraps its props in `NoInlineStyle<P>` and Oxlint rejects inline `style` props with `--deny-warnings`.
2. **Semantic Tokens Only**: Use semantic tokens (`bg.canvas`, `bg.panel`, `bg.subtle`, `bg.muted`, `fg.strong`, `fg.default`, `fg.muted`, `fg.subtle`, `border.subtle`, `border.default`, `border.strong`, `accent.default`, `accent.hover`, `accent.subtle`, `accent.fg`, `status.emerald.*`, `status.amber.*`, `status.crimson.*`) instead of hardcoded hex values so Obsidian Dark and Alabaster Light stay contrast-compliant.
3. **Forward Conflicting Ark Props**: When wrapping an Ark UI primitive whose prop collides with a CSS property (e.g. `ImageCropper.Handle` `position`), pass `{ forwardProps: ['position'] }` to `withContext`.
4. **Extract Static CSS**: After adding or modifying recipes, run `npm run panda:css` and verify `diagnostics: 0`.
5. **Verify Before Finishing**: Run `npm run format:check && npm run validate:arch && npm run lint && npm run test:browser`.

## Component Inventory (84 Components)

- **Primitives (16)**: Button, IconButton, Badge, Text, Heading, Icon, Link, Code, Kbd, Clipboard, Separator, Toggle, QrCode, DownloadTrigger, Swap, Status
- **Form Controls (26)**: Input, Textarea, Field, Checkbox, Switch, RadioGroup, Select, Combobox, Slider, NumberInput, PinInput, DatePicker, SearchSelect, TagsInput, PasswordInput, FileUpload, ToggleGroup, Fieldset, Editable, Listbox, ColorPicker, RatingGroup, AngleSlider, DateInput, SignaturePad, ImageCropper
- **Overlays & Floating (15)**: Dialog, Drawer, Popover, Tooltip, HoverCard, Menu, Toast, Alert, AlertDialog, CommandPalette, ContextMenu, FloatingPanel, Banner, Tour, Sheet
- **Navigation (12)**: Tabs, Accordion, Pagination, SegmentGroup, Steps, TreeView, Collapsible, NavigationMenu, Breadcrumb, Toc, ActionBar, SidebarNav
- **Data Display (15)**: Card, Table, Avatar, Progress, Skeleton, Spinner, Splitter, ScrollArea, Stat, EmptyState, Carousel, JsonTreeView, Timer, Marquee, Timeline

## Quick Usage Pattern

```tsx
import { Button, Card, Status } from '@/src/shared/ui';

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
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">Export Preset</Button>
      </Card.Footer>
    </Card.Root>
  );
}
```

## Page Blocks (8 Ready-Made Sections)

- **DashboardShell** (`dashboard-shell`): Full application shell with SidebarNav, top bar Avatar menu, mobile Drawer, KPI Stat cards, and interactive activity table.
- **MasterDetailWorkspace** (`master-detail-workspace`): Resizable Splitter inbox/review queue with live search filtering, Listbox selection, detail pane, and floating ActionBar.
- **AuthSignIn** (`auth-sign-in`): Sign-in and account registration card with Tabs, validated Field inputs, PasswordInput reveal toggle, Checkbox, and SSO Separator.
- **TwoFactorVerify** (`two-factor-verify`): Six-digit MFA verification card composing PinInput, live resend countdown Timer, backup-code toggle, and status Alert.
- **OnboardingWizard** (`onboarding-wizard`): Interactive 3-step workspace onboarding flow using Steps, Field, Select, TagsInput team invites, and review confirmation.
- **SettingsPageSection** (`settings-page-section`): Account and workspace settings layout with Fieldset, Avatar FileUpload, notification Switch rows, and AlertDialog danger zone.
- **PricingSection** (`pricing-section`): Three-tier SaaS pricing matrix with Monthly/Annual SegmentGroup toggle, tabular-num pricing, Badges, and plan selection feedback.
- **DataTableInspector** (`data-table-inspector`): Searchable and status-filterable audit log table with Pagination and an animated slide-over Drawer inspecting each record.

## Local MCP Server Tools

Run `npm run mcp` (stdio) to query live repository state:
- `list_components`: Filter all 84 components by category or recipe type.
- `get_component`: Retrieve anatomy parts, usage snippet, and full TypeScript recipe source.
- `search_components`: Fuzzy search components by name, engine, part, or summary.
- `get_tokens`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- `list_blocks`: Filter all 8 free open-code page blocks by category.
- `get_block`: Retrieve composed primitives and full TypeScript source for a page block.
