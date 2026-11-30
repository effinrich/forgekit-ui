import type { BlockCatalogItem, BlockCategory } from "../types/design-system";

export interface BlockCategoryMeta {
  id: BlockCategory;
  label: string;
  count: number;
  summary: string;
}

export const BLOCK_CATEGORIES: BlockCategoryMeta[] = [
  {
    id: "shells",
    label: "App Shells",
    count: 2,
    summary:
      "Production workspace frames with sidebar navigation, account menus, KPI rows, and resizable master-detail panes.",
  },
  {
    id: "auth",
    label: "Authentication",
    count: 2,
    summary:
      "Accessible sign-in/sign-up forms, password visibility toggles, and 6-digit MFA verification flows with resend timers.",
  },
  {
    id: "forms",
    label: "Flows & Settings",
    count: 2,
    summary:
      "Multi-step onboarding wizards and structured account settings pages with file uploads and destructive confirmation dialogs.",
  },
  {
    id: "saas",
    label: "SaaS & Data",
    count: 2,
    summary:
      "Billing tier selectors with period switching and filterable data tables paired with slide-over detail drawers.",
  },
  {
    id: "ai",
    label: "AI Interfaces",
    count: 2,
    summary:
      "Conversational AI workspaces with reasoning traces and citations, plus multi-step MCP agent run and tool-call inspectors.",
  },
];

export const BLOCK_REGISTRY: BlockCatalogItem[] = [
  {
    id: "dashboard-shell",
    name: "DashboardShell",
    category: "shells",
    summary:
      "Full application shell with SidebarNav, top bar Avatar menu, mobile Drawer, KPI Stat cards, and interactive activity table.",
    primitives: ["SidebarNav", "Drawer", "Avatar", "Menu", "Stat", "Table", "Badge", "Button"],
  },
  {
    id: "master-detail-workspace",
    name: "MasterDetailWorkspace",
    category: "shells",
    summary:
      "Resizable Splitter inbox/review queue with live search filtering, Listbox selection, detail pane, and floating ActionBar.",
    primitives: ["Splitter", "Input", "Listbox", "Card", "Badge", "Status", "ActionBar", "Button"],
  },
  {
    id: "auth-sign-in",
    name: "AuthSignIn",
    category: "auth",
    summary:
      "Sign-in and account registration card with Tabs, validated Field inputs, PasswordInput reveal toggle, Checkbox, and SSO Separator.",
    primitives: [
      "Card",
      "Tabs",
      "Field",
      "PasswordInput",
      "Checkbox",
      "Separator",
      "Alert",
      "Button",
    ],
  },
  {
    id: "two-factor-verify",
    name: "TwoFactorVerify",
    category: "auth",
    summary:
      "Six-digit MFA verification card composing PinInput, live resend countdown Timer, backup-code toggle, and status Alert.",
    primitives: ["Card", "PinInput", "Timer", "Alert", "Button", "Separator"],
  },
  {
    id: "onboarding-wizard",
    name: "OnboardingWizard",
    category: "forms",
    summary:
      "Interactive 3-step workspace onboarding flow using Steps, Field, Select, TagsInput team invites, and review confirmation.",
    primitives: ["Steps", "Field", "Select", "TagsInput", "Card", "Badge", "Alert", "Button"],
  },
  {
    id: "settings-page-section",
    name: "SettingsPageSection",
    category: "forms",
    summary:
      "Account and workspace settings layout with Fieldset, Avatar FileUpload, notification Switch rows, and AlertDialog danger zone.",
    primitives: [
      "Fieldset",
      "Field",
      "FileUpload",
      "Switch",
      "AlertDialog",
      "Card",
      "Alert",
      "Button",
    ],
  },
  {
    id: "pricing-section",
    name: "PricingSection",
    category: "saas",
    summary:
      "Three-tier SaaS pricing matrix with Monthly/Annual SegmentGroup toggle, tabular-num pricing, Badges, and plan selection feedback.",
    primitives: ["SegmentGroup", "Card", "Badge", "Separator", "Alert", "Button"],
  },
  {
    id: "data-table-inspector",
    name: "DataTableInspector",
    category: "saas",
    summary:
      "Searchable and status-filterable audit log table with Pagination and an animated slide-over Drawer inspecting each record.",
    primitives: ["Input", "Select", "Table", "Pagination", "Drawer", "Badge", "Status", "Button"],
  },
  {
    id: "ai-chat-workspace",
    name: "AiChatWorkspace",
    category: "ai",
    summary:
      "Interactive AI chat workspace with model Select, expandable Collapsible reasoning traces, HoverCard citations, Clipboard copy, feedback actions, and prompt starters.",
    primitives: [
      "Card",
      "Avatar",
      "Select",
      "Collapsible",
      "HoverCard",
      "Clipboard",
      "Textarea",
      "Separator",
      "Status",
      "Badge",
      "Button",
    ],
  },
  {
    id: "ai-agent-run-inspector",
    name: "AiAgentRunInspector",
    category: "ai",
    summary:
      "Multi-step MCP agent execution inspector with context token budget Progress bar, status filter Tabs, Collapsible tool steps, live JsonTreeView payloads, and trace export.",
    primitives: [
      "Card",
      "Progress",
      "Tabs",
      "Collapsible",
      "JsonTreeView",
      "Status",
      "Clipboard",
      "Separator",
      "Badge",
      "Button",
    ],
  },
];
