import type {
  AdoptTierDefinition,
  BrandCssSample,
  InventorySamplePreset,
  SemanticSlot,
  TargetFrameworkId
} from "./types"

export const SEMANTIC_SLOT_ORDER: SemanticSlot[] = [
  "bg.canvas",
  "bg.panel",
  "bg.subtle",
  "bg.muted",
  "fg.strong",
  "fg.default",
  "fg.muted",
  "fg.subtle",
  "border.subtle",
  "border.default",
  "border.strong",
  "accent.default",
  "accent.hover",
  "accent.subtle",
  "accent.fg"
]

export const FRAMEWORK_OPTIONS: Array<{ value: TargetFrameworkId; label: string }> = [
  { value: "react", label: "React" },
  { value: "vite", label: "Vite" },
  { value: "next", label: "Next.js" },
  { value: "nx", label: "Nx Monorepo" },
  { value: "turbo", label: "Turborepo" }
]

export const BRAND_CSS_SAMPLES: BrandCssSample[] = [
  {
    id: "fintech-cobalt",
    label: "Fintech Slate & Cobalt",
    packageName: "@ledger/ui",
    description: "Cool slate surfaces with high-contrast cobalt interactive tokens and 6px radii.",
    css: `:root {
  --bg-canvas: #0B1120;
  --bg-panel: #0F172A;
  --bg-subtle: #1E293B;
  --bg-muted: #273549;
  --fg-strong: #F8FAFC;
  --fg-default: #E2E8F0;
  --fg-muted: #94A3B8;
  --border-default: #334155;
  --brand-primary: #3B82F6;
  --brand-hover: #60A5FA;
  --radius-md: 6px;
  --font-display: 'Manrope', ui-sans-serif, system-ui, sans-serif;
  --font-sans: 'Public Sans', ui-sans-serif, system-ui, sans-serif;
}`
  },
  {
    id: "editorial-rose",
    label: "Editorial Stone & Rose",
    packageName: "@meridian/ui",
    description: "Warm mineral neutral surfaces paired with crimson accents and softer 10px radii.",
    css: `:root {
  --background: #0C0A09;
  --surface: #161311;
  --surface-subtle: #1C1917;
  --foreground: #FAFAF9;
  --text-muted: #A8A29E;
  --border: #292524;
  --accent: #F43F5E;
  --accent-hover: #FB7185;
  --radius-md: 10px;
  --font-display: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
  --font-sans: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
}`
  },
  {
    id: "infra-amber",
    label: "Infrastructure Zinc & Amber",
    packageName: "@foundry/ui",
    description: "Achromatic zinc dark mode with sharp 0px geometry and amber signal highlights.",
    css: `:root {
  --bg-canvas: #09090B;
  --bg-panel: #121215;
  --bg-subtle: #18181B;
  --fg-strong: #FAFAFA;
  --fg-default: #E4E4E7;
  --fg-muted: #A1A1AA;
  --border-default: #27272A;
  --primary: #F59E0B;
  --radius-md: 0px;
  --font-display: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;
  --font-sans: 'Public Sans', ui-sans-serif, system-ui, sans-serif;
}`
  }
]

export const INVENTORY_SAMPLE_PRESETS: InventorySamplePreset[] = [
  {
    id: "shadcn-saas",
    label: "shadcn/ui + Radix SaaS App",
    packageName: "@acme/ui",
    summary: "10 matched components across 24 files, plus 1 synthesized gap.",
    inventory: {
      detectedLibraries: ["@radix-ui/react-dialog", "class-variance-authority", "tailwindcss"],
      filesScanned: 24,
      matched: [
        {
          sourceName: "Button",
          sourcePackage: "@/components/ui/button",
          forgekitId: "button",
          forgekitKind: "component",
          occurrences: 38,
          files: ["src/app/header.tsx", "src/features/billing/checkout-card.tsx", "src/features/auth/login-form.tsx"],
          migrationNotes: "Map variant='default' to solid and variant='destructive' to danger."
        },
        {
          sourceName: "Badge",
          sourcePackage: "@/components/ui/badge",
          forgekitId: "badge",
          forgekitKind: "component",
          occurrences: 14,
          files: ["src/features/billing/invoice-table.tsx", "src/features/projects/status-row.tsx"],
          migrationNotes: "Replace Tailwind variant utility classes with ForgeKit Badge tone props."
        },
        {
          sourceName: "Card",
          sourcePackage: "@/components/ui/card",
          forgekitId: "card",
          forgekitKind: "component",
          occurrences: 19,
          files: ["src/features/dashboard/kpi-grid.tsx", "src/features/billing/plan-grid.tsx"],
          migrationNotes: "Swap CardHeader/CardContent/CardFooter to Card.Header, Card.Body, and Card.Footer."
        },
        {
          sourceName: "Input",
          sourcePackage: "@/components/ui/input",
          forgekitId: "input",
          forgekitKind: "component",
          occurrences: 22,
          files: ["src/features/auth/login-form.tsx", "src/features/settings/profile-form.tsx"],
          migrationNotes: "Pair with ForgeKit Field for accessible label and error bindings."
        },
        {
          sourceName: "Select",
          sourcePackage: "@/components/ui/select",
          forgekitId: "select",
          forgekitKind: "component",
          occurrences: 9,
          files: ["src/features/settings/workspace-form.tsx", "src/features/billing/region-picker.tsx"],
          migrationNotes: "Pass typed options array to ForgeKit Select or use createSelectCollection."
        },
        {
          sourceName: "Switch",
          sourcePackage: "@/components/ui/switch",
          forgekitId: "switch",
          forgekitKind: "component",
          occurrences: 7,
          files: ["src/features/settings/notification-form.tsx"],
          migrationNotes: "Change onCheckedChange callback signature to boolean value."
        },
        {
          sourceName: "Dialog",
          sourcePackage: "@radix-ui/react-dialog",
          forgekitId: "dialog",
          forgekitKind: "component",
          occurrences: 8,
          files: ["src/features/projects/create-project-modal.tsx", "src/features/billing/cancel-modal.tsx"],
          migrationNotes: "Migrate Radix Dialog parts to ForgeKit Dialog.Root, Backdrop, Positioner, and Content."
        },
        {
          sourceName: "Tabs",
          sourcePackage: "@radix-ui/react-tabs",
          forgekitId: "tabs",
          forgekitKind: "component",
          occurrences: 6,
          files: ["src/features/settings/settings-shell.tsx"],
          migrationNotes: "Move Triggers and Contents to Tabs items prop or compound subparts."
        },
        {
          sourceName: "AppShell",
          sourcePackage: "@/layouts/app-shell",
          forgekitId: "app-shell",
          forgekitKind: "block",
          occurrences: 2,
          files: ["src/app/authenticated-layout.tsx"],
          migrationNotes: "Adopt ForgeKit AppShell page block with responsive drawer sidebar."
        }
      ],
      gaps: [
        {
          id: "sparkline-kpi-strip",
          detectedName: "SparklineKpiStrip",
          classification: "reusable-block",
          evidence: {
            filePaths: ["src/features/dashboard/sparkline-kpi-strip.tsx"],
            propsObserved: ["metric", "delta", "series", "period"]
          },
          upstreamEligible: true
        }
      ]
    }
  },
  {
    id: "mui-enterprise",
    label: "MUI v5 Enterprise Portal",
    packageName: "@northwind/ui",
    summary: "6 matched MUI primitives and overlays across 18 files.",
    inventory: {
      detectedLibraries: ["@mui/material", "@emotion/react"],
      filesScanned: 18,
      matched: [
        {
          sourceName: "Button",
          sourcePackage: "@mui/material",
          forgekitId: "button",
          forgekitKind: "component",
          occurrences: 45,
          files: ["src/pages/orders.tsx", "src/pages/customers.tsx", "src/components/toolbar.tsx"],
          migrationNotes: "Replace sx prop overrides with Panda CSS semantic token classes."
        },
        {
          sourceName: "TextField",
          sourcePackage: "@mui/material",
          forgekitId: "field",
          forgekitKind: "component",
          occurrences: 31,
          files: ["src/pages/customers.tsx", "src/pages/order-editor.tsx"],
          migrationNotes: "Compose Field.Root + Input with helperText and invalid error slots."
        },
        {
          sourceName: "Checkbox",
          sourcePackage: "@mui/material",
          forgekitId: "checkbox",
          forgekitKind: "component",
          occurrences: 12,
          files: ["src/pages/orders.tsx"],
          migrationNotes: "Replace FormControlLabel wrapper with ForgeKit Checkbox label prop."
        },
        {
          sourceName: "Drawer",
          sourcePackage: "@mui/material",
          forgekitId: "drawer",
          forgekitKind: "component",
          occurrences: 5,
          files: ["src/components/order-detail-drawer.tsx"],
          migrationNotes: "Migrate MUI anchor prop to ForgeKit Drawer placement and backdrop slots."
        },
        {
          sourceName: "Menu",
          sourcePackage: "@mui/material",
          forgekitId: "menu",
          forgekitKind: "component",
          occurrences: 10,
          files: ["src/components/row-actions.tsx"],
          migrationNotes: "Replace anchorEl state management with Ark UI Menu trigger positioning."
        }
      ],
      gaps: []
    }
  }
]

export const ADOPT_TIERS: AdoptTierDefinition[] = [
  {
    id: "free",
    name: "Free Extraction & Preview",
    priceLabel: "$0",
    cadence: "Unlimited local CLI + web preview",
    summary: "Inspect any public URL or local repo, audit WCAG AA contrast, and export Panda presets or DTCG JSON.",
    deliverables: [
      "Live URL extraction and CSS custom property inspection",
      "Dual-mode Dark and Light semantic token synthesis",
      "WCAG 2.1 AA contrast audit and auto-repair",
      "One-click Theme Builder hydration, tokens.css, and tokens.dtcg.json"
    ],
    ctaLabel: "Open in Theme Builder",
    highlighted: false
  },
  {
    id: "pro-export",
    name: "Branded Kit Export",
    priceLabel: "$149",
    cadence: "One-time per branded kit ZIP",
    summary: "Download a compile-ready branded ForgeKit package with Storybook, Figma tokens, Paper artboards, and synthesized gap components.",
    deliverables: [
      "Drop-in branded kit ZIP (React, Vite, Next.js, Nx, or Turborepo)",
      "All 85 Ark UI + Panda CSS components + 10 Page Blocks pre-branded",
      "Figma Variables JSON + Paper.design artboards in both modes",
      "Verified synthesized gap components with zero inline styles"
    ],
    ctaLabel: "Unlock Pro Kit Checkout",
    highlighted: true
  },
  {
    id: "team-migration",
    name: "Migration & Enterprise",
    priceLabel: "$499",
    cadence: "Per workspace / month",
    summary: "Automate wave-by-wave migration PRs across your monorepo with private-only gap synthesis and visual diff gates.",
    deliverables: [
      "GitHub App dependency-ordered migration PRs (Wave 1 through Wave 4)",
      "Private-only gap synthesis (--private-only) with zero upstream PRs",
      "Automated CI workflow with Panda cssgen, oxlint, tsc, and Playwright diffs",
      "Dedicated design-system architecture review and MCP codemod recipes"
    ],
    ctaLabel: "Configure Team Migration",
    highlighted: false
  }
]
