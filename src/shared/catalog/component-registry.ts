import type { ComponentCatalogItem, ComponentCategory } from "../types/design-system"

export interface CategoryMeta {
  id: ComponentCategory
  label: string
  count: number
  summary: string
}

export const CATALOG_CATEGORIES: CategoryMeta[] = [
  {
    id: "primitives",
    label: "Primitives",
    count: 17,
    summary:
      "Panda CSS v2 cva/sva recipes with NoInlineStyle<P> guards, responsive page containers, download triggers, icon swaps, live statuses, separators, toggles, QR codes, and clipboard."
  },
  {
    id: "forms",
    label: "Form Controls",
    count: 26,
    summary:
      "Ark UI v5 Zag.js state machines for inputs, selects, search menus, listboxes, color pickers, ratings, angle sliders, segmented dates, signatures, and image croppers."
  },
  {
    id: "overlays",
    label: "Overlays & Floating",
    count: 15,
    summary:
      "Accessible dialogs, alert dialogs, animated drawers, bottom sheets, guided tours, floating panels, banners, command palettes, context menus, popovers, and toasts."
  },
  {
    id: "navigation",
    label: "Navigation",
    count: 12,
    summary:
      "Keyboard-navigable tabs, animated accordions, collapsibles, breadcrumbs, TOC, action bars, sidebar nav, navigation menus, pagination, steps, and tree views."
  },
  {
    id: "data-display",
    label: "Data Display",
    count: 15,
    summary:
      "Variant cards, semantic tables, KPI stats, empty states, carousels, JSON tree views, timers, marquees, timelines, avatars, scroll areas, skeletons, spinners, and split panes."
  }
]

export const COMPONENT_REGISTRY: ComponentCatalogItem[] = [
  {
    id: "button",
    name: "Button",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Button"],
    summary: "Primary, outline, ghost, and danger actions with focus-visible rings.",
    usage: `<Button variant="solid" size="md">Save Changes</Button>`
  },
  {
    id: "icon-button",
    name: "IconButton",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["IconButton"],
    summary: "Square icon-only trigger requiring an accessible aria-label.",
    usage: `<IconButton variant="outline" aria-label="Add item"><Plus /></IconButton>`
  },
  {
    id: "badge",
    name: "Badge",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Badge"],
    summary: "Compact status indicator with neutral, emerald, amber, and crimson tones.",
    usage: `<Badge tone="emerald">Verified</Badge>`
  },
  {
    id: "text",
    name: "Text",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Text"],
    summary: "Semantic body typography supporting size and tone variants.",
    usage: `<Text size="sm" tone="muted">Statically extracted via Panda CSS v2.</Text>`
  },
  {
    id: "heading",
    name: "Heading",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Heading"],
    summary: "Display headings rendered in Plus Jakarta Sans with balanced wrapping.",
    usage: `<Heading size="lg">Semantic Design Tokens</Heading>`
  },
  {
    id: "icon",
    name: "Icon",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Icon"],
    summary: "Consistent sizing and semantic color wrapper for SVG icons.",
    usage: `<Icon size="md" tone="accent"><Sparkles /></Icon>`
  },
  {
    id: "link",
    name: "Link",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Link"],
    summary: "Accessible inline navigation link with hover underline and accent tones.",
    usage: `<Link href="#tokens" tone="accent">Inspect tokens</Link>`
  },
  {
    id: "code",
    name: "Code",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Code"],
    summary: "Inline monospace code token rendered in JetBrains Mono.",
    usage: `<Code>createForgekitPreset({ accent: "emerald" })</Code>`
  },
  {
    id: "kbd",
    name: "Kbd",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Kbd"],
    summary: "Keyboard shortcut keycap with subtle border elevation.",
    usage: `<Kbd>⌘K</Kbd>`
  },
  {
    id: "container",
    name: "Container",
    category: "primitives",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Container"],
    summary:
      "Centered page layout container defaulting to 1200px (75rem) max-width with standard responsive top, bottom, left, and right padding and Ark asChild support.",
    usage: `<Container size="xl" padding="md">Page content</Container>`
  },
  {
    id: "input",
    name: "Input",
    category: "forms",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Input"],
    summary: "Single-line text input with size variants and semantic invalid state.",
    usage: `<Input size="md" placeholder="Search components..." />`
  },
  {
    id: "textarea",
    name: "Textarea",
    category: "forms",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Textarea"],
    summary: "Multi-line text area with focus-visible and resize constraints.",
    usage: `<Textarea rows={3} placeholder="Document token rationale..." />`
  },
  {
    id: "field",
    name: "Field",
    category: "forms",
    engine: "Ark UI Field",
    recipeType: "sva",
    parts: ["Root", "Label", "Input", "Textarea", "HelperText", "ErrorText"],
    summary: "Accessible form field linking label, helper text, and error message via ARIA.",
    usage: `<Field\n  label="Package Name"\n  defaultValue="forgekit-ui"\n  helperText="Published ESM + Panda preset."\n/>`
  },
  {
    id: "checkbox",
    name: "Checkbox",
    category: "forms",
    engine: "Ark UI Checkbox",
    recipeType: "sva",
    parts: ["Root", "Control", "Indicator", "Label", "HiddenInput"],
    summary: "Tri-state accessible checkbox with data-state checked styling.",
    usage: `<Checkbox label="Enforce zero inline styles" defaultChecked />`
  },
  {
    id: "switch",
    name: "Switch",
    category: "forms",
    engine: "Ark UI Switch",
    recipeType: "sva",
    parts: ["Root", "Control", "Thumb", "Label", "HiddenInput"],
    summary: "Binary toggle switch animated strictly via compositor transform.",
    usage: `<Switch label="Strict token mode" defaultChecked />`
  },
  {
    id: "radio-group",
    name: "RadioGroup",
    category: "forms",
    engine: "Ark UI RadioGroup",
    recipeType: "sva",
    parts: ["Root", "Label", "Item", "ItemControl", "ItemText", "ItemHiddenInput"],
    summary: "Arrow-key navigable radio group with roving focus.",
    usage: `<RadioGroup\n  label="Theme"\n  defaultValue="obsidian"\n  options={[\n    { label: "Obsidian Dark", value: "obsidian" },\n    { label: "Alabaster Light", value: "light" },\n  ]}\n/>`
  },
  {
    id: "select",
    name: "Select",
    category: "forms",
    engine: "Ark UI Select",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Trigger", "ValueText", "Positioner", "Content", "Item"],
    summary: "Type-safe generic listbox select powered by createListCollection.",
    usage: `<Select\n  label="Region"\n  placeholder="Select region"\n  options={[\n    { label: "US East", value: "us-east" },\n    { label: "EU West", value: "eu-west" },\n  ]}\n/>`
  },
  {
    id: "combobox",
    name: "Combobox",
    category: "forms",
    engine: "Ark UI Combobox",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "Trigger", "Positioner", "Content", "Item"],
    summary: "Searchable autocomplete combobox with live collection filtering.",
    usage: `<Combobox\n  label="Framework"\n  placeholder="Search frameworks..."\n  options={[\n    { label: "React 19", value: "react" },\n    { label: "Panda CSS v2", value: "panda" },\n  ]}\n/>`
  },
  {
    id: "slider",
    name: "Slider",
    category: "forms",
    engine: "Ark UI Slider",
    recipeType: "sva",
    parts: ["Root", "Label", "ValueText", "Control", "Track", "Range", "Thumb"],
    summary: "Keyboard-accessible range slider with live value readout.",
    usage: `<Slider label="Opacity" defaultValue={[65]} min={0} max={100} />`
  },
  {
    id: "number-input",
    name: "NumberInput",
    category: "forms",
    engine: "Ark UI NumberInput",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "IncrementTrigger", "DecrementTrigger"],
    summary: "Precision numeric stepper with min/max clamping and spin buttons.",
    usage: `<NumberInput label="Concurrency" defaultValue="42" min={1} max={100} />`
  },
  {
    id: "pin-input",
    name: "PinInput",
    category: "forms",
    engine: "Ark UI PinInput",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "HiddenInput"],
    summary: "Segmented OTP / verification code input with auto-advance and paste support.",
    usage: `<PinInput label="Verification Code" length={6} otp onValueComplete={handleVerify} />`
  },
  {
    id: "date-picker",
    name: "DatePicker",
    category: "forms",
    engine: "Ark UI DatePicker",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "Trigger", "Positioner", "Content", "Table"],
    summary: "Calendar date picker with keyboard grid navigation and month/year views.",
    usage: `<DatePicker label="Release Date" placeholder="Pick a date" />`
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "overlays",
    engine: "Ark UI Dialog",
    recipeType: "sva",
    parts: [
      "Root",
      "Trigger",
      "Backdrop",
      "Positioner",
      "Content",
      "Title",
      "Description",
      "CloseTrigger"
    ],
    summary: "Focus-trapped modal dialog with semantic backdrop token and Escape dismissal.",
    usage: `<Dialog\n  trigger="Open Dialog"\n  title="Publish Preset"\n  description="Ship your semantic tokens to npm."\n>\n  <p>Confirm package version and changelog.</p>\n</Dialog>`
  },
  {
    id: "drawer",
    name: "Drawer",
    category: "overlays",
    engine: "Ark UI Dialog",
    recipeType: "sva",
    parts: [
      "Root",
      "Trigger",
      "Backdrop",
      "Positioner",
      "Content",
      "Header",
      "Body",
      "CloseTrigger"
    ],
    summary: "Edge-docked slide-over sheet supporting left and right placements.",
    usage: `<Drawer trigger="Inspect Tokens" title="Token Inspector" placement="right">\n  <p>Review active semantic variables.</p>\n</Drawer>`
  },
  {
    id: "popover",
    name: "Popover",
    category: "overlays",
    engine: "Ark UI Popover",
    recipeType: "sva",
    parts: ["Root", "Trigger", "Positioner", "Content", "Title", "Description", "CloseTrigger"],
    summary: "Anchored floating panel with collision detection and outside-click dismissal.",
    usage: `<Popover trigger="Token Info" title="accent.default" description="Primary interactive accent">\n  <p>Adapts between Obsidian and Alabaster themes.</p>\n</Popover>`
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "overlays",
    engine: "Ark UI Tooltip",
    recipeType: "sva",
    parts: ["Root", "Trigger", "Positioner", "Content"],
    summary: "Hover and focus micro-hint with configurable open delay.",
    usage: `<Tooltip content="Statically extracted by Panda CSS v2">\n  <Button variant="outline">Hover me</Button>\n</Tooltip>`
  },
  {
    id: "hover-card",
    name: "HoverCard",
    category: "overlays",
    engine: "Ark UI HoverCard",
    recipeType: "sva",
    parts: ["Root", "Trigger", "Positioner", "Content"],
    summary: "Rich preview surface revealed on pointer hover or keyboard focus.",
    usage: `<HoverCard trigger={<Link href="#ark">@ark-ui/react</Link>}>\n  <p>Headless state machines powered by Zag.js.</p>\n</HoverCard>`
  },
  {
    id: "menu",
    name: "Menu",
    category: "overlays",
    engine: "Ark UI Menu",
    recipeType: "sva",
    parts: ["Root", "Trigger", "Positioner", "Content", "Item", "Separator"],
    summary: "Dropdown action menu with typeahead search and arrow-key navigation.",
    usage: `<Menu\n  trigger="Actions"\n  items={[\n    { value: "copy", label: "Copy token" },\n    { value: "export", label: "Export preset" },\n  ]}\n  onSelect={handleSelect}\n/>`
  },
  {
    id: "toast",
    name: "Toast",
    category: "overlays",
    engine: "Ark UI Toast",
    recipeType: "sva",
    parts: ["Toaster", "Root", "Title", "Description", "CloseTrigger", "createToaster"],
    summary: "Imperative toast queue with accessible live regions and auto-dismiss.",
    usage: `const toaster = createToaster({ placement: "bottom-end" })\n// Render once at app root:\n<Toast toaster={toaster} />\n// Trigger anywhere:\ntoaster.create({ title: "Copied", type: "success" })`
  },
  {
    id: "alert",
    name: "Alert",
    category: "overlays",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Icon", "Content", "Title", "Description"],
    summary: "Inline contextual callout supporting info, success, warning, and danger tones.",
    usage: `<Alert tone="success" title="Ready" description="Dual-theme contrast verified." />`
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "navigation",
    engine: "Ark UI Tabs",
    recipeType: "sva",
    parts: ["Root", "List", "Trigger", "Content"],
    summary: "Accessible tabbed panel switching with active indicator border.",
    usage: `<Tabs\n  defaultValue="tokens"\n  items={[\n    { value: "tokens", label: "Tokens", content: <p>Semantic palette</p> },\n    { value: "recipes", label: "Recipes", content: <p>Typed Panda recipes</p> },\n  ]}\n/>`
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "navigation",
    engine: "Ark UI Accordion",
    recipeType: "sva",
    parts: ["Root", "Item", "ItemTrigger", "ItemIndicator", "ItemContent"],
    summary: "Collapsible disclosure stack supporting single or multiple open panels.",
    usage: `<Accordion\n  collapsible\n  items={[\n    { value: "preset", title: "Preset Architecture", content: "Exported from forgekit-ui/preset." },\n  ]}\n/>`
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "navigation",
    engine: "Ark UI Pagination",
    recipeType: "sva",
    parts: ["Root", "PrevTrigger", "Item", "Ellipsis", "NextTrigger", "Context"],
    summary: "Page sequence navigation with automatic ellipsis truncation.",
    usage: `<Pagination count={120} pageSize={10} siblingCount={1} onPageChange={setPage} />`
  },
  {
    id: "segment-group",
    name: "SegmentGroup",
    category: "navigation",
    engine: "Ark UI SegmentGroup",
    recipeType: "sva",
    parts: ["Root", "Item", "ItemText", "ItemControl", "ItemHiddenInput"],
    summary: 'Compact segmented mode selector styled via data-state="checked".',
    usage: `<SegmentGroup\n  defaultValue="all"\n  options={[\n    { value: "all", label: "All" },\n    { value: "active", label: "Active" },\n  ]}\n/>`
  },
  {
    id: "steps",
    name: "Steps",
    category: "navigation",
    engine: "Ark UI Steps",
    recipeType: "sva",
    parts: [
      "Root",
      "List",
      "Item",
      "Trigger",
      "Indicator",
      "Separator",
      "Content",
      "PrevTrigger",
      "NextTrigger"
    ],
    summary: "Multi-step guided workflow indicator with completion states.",
    usage: `<Steps\n  steps={[\n    { title: "Install", content: "Add forgekit-ui" },\n    { title: "Configure", content: "Import forgekitPreset" },\n    { title: "Ship", content: "Build with typed tokens" },\n  ]}\n/>`
  },
  {
    id: "tree-view",
    name: "TreeView",
    category: "navigation",
    engine: "Ark UI TreeView",
    recipeType: "sva",
    parts: ["Root", "Tree", "Branch", "BranchControl", "BranchTrigger", "BranchContent", "Item"],
    summary: "Hierarchical keyboard-navigable tree view backed by createTreeCollection.",
    usage: `<TreeView\n  label="Design System"\n  nodes={[\n    { id: "src", name: "src", children: [{ id: "preset", name: "preset.ts" }] },\n  ]}\n/>`
  },
  {
    id: "card",
    name: "Card",
    category: "data-display",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Header", "Title", "Description", "Body", "Footer"],
    summary: "Structured single-elevation panel with semantic header, body, and footer slots.",
    usage: `<Card title="ForgeKit Preset" description="Dual-theme semantic tokens">\n  Adapts automatically to light and obsidian themes.\n</Card>`
  },
  {
    id: "table",
    name: "Table",
    category: "data-display",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Caption", "Head", "Body", "Row", "Header", "Cell"],
    summary: "High-density data table with tabular numerals and subtle row hover state.",
    usage: `<Table\n  columns={[\n    { key: "token", header: "Token" },\n    { key: "value", header: "Value" },\n  ]}\n  rows={[{ token: "bg.panel", value: "#11161D" }]}\n/>`
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "data-display",
    engine: "Ark UI Avatar",
    recipeType: "sva",
    parts: ["Root", "Fallback", "Image"],
    summary: "User avatar with graceful initials fallback across sm, md, and lg sizes.",
    usage: `<Avatar name="Design System" size="md" />`
  },
  {
    id: "progress",
    name: "Progress",
    category: "data-display",
    engine: "Ark UI Progress",
    recipeType: "sva",
    parts: ["Root", "Label", "ValueText", "Track", "Range"],
    summary: "Linear progress meter with ARIA valuenow/valuemin/valuemax semantics.",
    usage: `<Progress label="Token Coverage" value={80} max={100} />`
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "data-display",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Skeleton"],
    summary: "Loading shimmer placeholder with composable height and width variants.",
    usage: `<Skeleton height="sm" width="half" />`
  },
  {
    id: "spinner",
    name: "Spinner",
    category: "data-display",
    engine: "Panda cva",
    recipeType: "cva",
    parts: ["Spinner"],
    summary: "Accessible status spinner using Panda keyframe rotation.",
    usage: `<Spinner size="md" label="Loading tokens" />`
  },
  {
    id: "splitter",
    name: "Splitter",
    category: "data-display",
    engine: "Ark UI Splitter",
    recipeType: "sva",
    parts: ["Root", "Panel", "ResizeTrigger"],
    summary: "Pointer and keyboard resizable split-pane layout container.",
    usage: `<Splitter\n  defaultSize={[50, 50]}\n  panels={[\n    { id: "tokens", content: "Semantic Token Config" },\n    { id: "output", content: "Compiled CSS Output" },\n  ]}\n/>`
  },
  {
    id: "clipboard",
    name: "Clipboard",
    category: "primitives",
    engine: "Ark UI Clipboard",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "Trigger", "Indicator"],
    summary: "Copy-to-clipboard control with timed copied feedback indicator.",
    usage: `<Clipboard label="Install" value="npm i forgekit-ui @ark-ui/react" />`
  },
  {
    id: "search-select",
    name: "SearchSelect",
    category: "forms",
    engine: "Ark Popover + Listbox",
    recipeType: "sva",
    parts: ["SearchSelect"],
    summary:
      "Button-triggered popover menu with internal search box, match highlighting, and clear action.",
    usage: `<SearchSelect label="Stack Primitive" options={options} placeholder="Choose..." />`
  },
  {
    id: "tags-input",
    name: "TagsInput",
    category: "forms",
    engine: "Ark UI TagsInput",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Control",
      "Item",
      "ItemPreview",
      "ItemText",
      "ItemDeleteTrigger",
      "Input"
    ],
    summary: "Multi-tag chip input with keyboard creation, backspace removal, and inline edit.",
    usage: `<TagsInput label="Keywords" defaultValue={["ark-ui", "panda-v2"]} placeholder="Add tag..." />`
  },
  {
    id: "password-input",
    name: "PasswordInput",
    category: "forms",
    engine: "Ark UI PasswordInput",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Input", "VisibilityTrigger", "Indicator"],
    summary: "Accessible password field with show/hide visibility toggle.",
    usage: `<PasswordInput label="API Token" placeholder="Enter secret token" />`
  },
  {
    id: "file-upload",
    name: "FileUpload",
    category: "forms",
    engine: "Ark UI FileUpload",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Dropzone",
      "Trigger",
      "ItemGroup",
      "Item",
      "ItemName",
      "ItemSizeText",
      "ItemDeleteTrigger"
    ],
    summary: "Drag-and-drop file upload zone with accepted file list and delete actions.",
    usage: `<FileUpload label="Upload Theme JSON" maxFiles={3} accept={{ "application/json": [".json"] }} />`
  },
  {
    id: "toggle-group",
    name: "ToggleGroup",
    category: "forms",
    engine: "Ark UI ToggleGroup",
    recipeType: "sva",
    parts: ["Root", "Item"],
    summary: "Single or multi-select toolbar toggle buttons with pressed state styling.",
    usage: `<ToggleGroup\n  defaultValue={["left"]}\n  items={[\n    { value: "left", label: "Left" },\n    { value: "center", label: "Center" },\n    { value: "right", label: "Right" },\n  ]}\n/>`
  },
  {
    id: "fieldset",
    name: "Fieldset",
    category: "forms",
    engine: "Ark UI Fieldset",
    recipeType: "sva",
    parts: ["Root", "Legend", "HelperText", "ErrorText"],
    summary: "Semantic HTML fieldset and legend wrapper with shared helper and error messaging.",
    usage: `<Fieldset legend="Preset Metadata" helperText="Published with your npm package.">\n  <Field label="Package Name" defaultValue="forgekit-ui" />\n</Fieldset>`
  },
  {
    id: "editable",
    name: "Editable",
    category: "forms",
    engine: "Ark UI Editable",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Area",
      "Preview",
      "Input",
      "Control",
      "EditTrigger",
      "SubmitTrigger",
      "CancelTrigger"
    ],
    summary: "Inline click-to-edit text field with Save and Cancel triggers.",
    usage: `<Editable label="Project Title" defaultValue="ForgeKit UI" onValueCommit={handleSave} />`
  },
  {
    id: "alert-dialog",
    name: "AlertDialog",
    category: "overlays",
    engine: "Ark UI Dialog",
    recipeType: "sva",
    parts: [
      "Root",
      "Trigger",
      "Backdrop",
      "Positioner",
      "Content",
      "Title",
      "Description",
      "Footer",
      "CancelTrigger",
      "ActionTrigger"
    ],
    summary:
      'Destructive confirmation dialog enforcing role="alertdialog" and explicit user confirmation.',
    usage: `<AlertDialog\n  trigger="Delete Project"\n  title="Delete workspace?"\n  description="This action cannot be undone."\n  actionLabel="Delete"\n  onConfirm={handleDelete}\n/>`
  },
  {
    id: "command-palette",
    name: "CommandPalette",
    category: "overlays",
    engine: "Ark Dialog + Listbox",
    recipeType: "sva",
    parts: ["CommandPalette"],
    summary:
      "Searchable ⌘K command launcher with Highlight match indicators and keyboard navigation.",
    usage: `<CommandPalette actions={actions} onSelectAction={handleRun} />`
  },
  {
    id: "context-menu",
    name: "ContextMenu",
    category: "overlays",
    engine: "Ark UI Menu",
    recipeType: "sva",
    parts: [
      "Root",
      "ContextTrigger",
      "Positioner",
      "Content",
      "Item",
      "CheckboxItem",
      "RadioItemGroup",
      "RadioItem",
      "Separator"
    ],
    summary: "Right-click context menu supporting checkable and radio menu items.",
    usage: `<ContextMenu\n  items={[\n    { value: "inspect", label: "Inspect token" },\n    { value: "copy", label: "Copy value" },\n  ]}\n  onSelect={handleSelect}\n>\n  <div>Right-click this panel</div>\n</ContextMenu>`
  },
  {
    id: "collapsible",
    name: "Collapsible",
    category: "navigation",
    engine: "Ark UI Collapsible",
    recipeType: "sva",
    parts: ["Root", "Trigger", "Indicator", "Content"],
    summary: "Animated single-panel disclosure with smooth height transition and rotating chevron.",
    usage: `<Collapsible trigger="Show Advanced Options">\n  <p>Zero-runtime Panda CSS extraction enabled.</p>\n</Collapsible>`
  },
  {
    id: "navigation-menu",
    name: "NavigationMenu",
    category: "navigation",
    engine: "Ark UI NavigationMenu",
    recipeType: "sva",
    parts: ["Root", "List", "Item", "Trigger", "Content", "Link"],
    summary: "Accessible top-bar dropdown navigation menu with keyboard arrow traversal.",
    usage: `<NavigationMenu\n  items={[\n    { value: "docs", label: "Docs", href: "#docs" },\n    { value: "blocks", label: "Blocks", href: "#blocks" },\n  ]}\n/>`
  },
  {
    id: "scroll-area",
    name: "ScrollArea",
    category: "data-display",
    engine: "Ark UI ScrollArea",
    recipeType: "sva",
    parts: ["Root", "Viewport", "Content", "Scrollbar", "Thumb", "Corner"],
    summary: "Cross-browser custom styled scroll container backed by Ark UI ScrollArea.",
    usage: `<ScrollArea orientation="vertical">\n  <p>Scrollable token manifest...</p>\n</ScrollArea>`
  },
  {
    id: "separator",
    name: "Separator",
    category: "primitives",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Line", "Label"],
    summary:
      "Horizontal or vertical semantic divider with subtle, default, and strong tones plus optional label.",
    usage: `<Separator tone="strong" label="Section" />`
  },
  {
    id: "toggle",
    name: "Toggle",
    category: "primitives",
    engine: "Ark UI Toggle",
    recipeType: "sva",
    parts: ["Root", "Indicator", "Context"],
    summary:
      "Single stateful toggle button with outline, subtle, and ghost variants plus fallback indicator.",
    usage: `<Toggle variant="outline" defaultPressed>Pinned</Toggle>`
  },
  {
    id: "qr-code",
    name: "QrCode",
    category: "primitives",
    engine: "Ark UI QrCode",
    recipeType: "sva",
    parts: ["Root", "Frame", "Pattern", "Overlay", "DownloadTrigger"],
    summary: "Theme-adaptive SVG QR code generator with built-in SVG download trigger.",
    usage: `<QrCode value="https://ui.forgekit.cloud" size="md" downloadFileName="forgekit-qr.png" />`
  },
  {
    id: "listbox",
    name: "Listbox",
    category: "forms",
    engine: "Ark UI Listbox",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Input",
      "Content",
      "ItemGroup",
      "ItemGroupLabel",
      "Item",
      "ItemText",
      "ItemIndicator",
      "Empty"
    ],
    summary:
      "Standalone accessible scrollable option list with grouped items and multi-select support.",
    usage: `<Listbox\n  label="Environments"\n  selectionMode="multiple"\n  options={[\n    { label: "Production", value: "prod" },\n    { label: "Staging", value: "staging" },\n  ]}\n/>`
  },
  {
    id: "color-picker",
    name: "ColorPicker",
    category: "forms",
    engine: "Ark UI ColorPicker",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Control",
      "Trigger",
      "Positioner",
      "Content",
      "Area",
      "AreaBackground",
      "AreaThumb",
      "ChannelSlider",
      "ChannelInput",
      "SwatchGroup",
      "SwatchTrigger",
      "Swatch",
      "ValueSwatch",
      "ValueText"
    ],
    summary:
      "Accessible HSV/HEX color picker with saturation area, hue slider, hex input, and preset swatches.",
    usage: `<ColorPicker label="Accent Color" defaultValue="#10B981" onValueChange={setAccent} />`
  },
  {
    id: "rating-group",
    name: "RatingGroup",
    category: "forms",
    engine: "Ark UI RatingGroup",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Item", "Context", "ItemContext", "HiddenInput"],
    summary:
      "Keyboard-navigable star rating input with accessible radio semantics and highlight state.",
    usage: `<RatingGroup label="Component Quality" count={5} defaultValue={4} />`
  },
  {
    id: "floating-panel",
    name: "FloatingPanel",
    category: "overlays",
    engine: "Ark UI FloatingPanel",
    recipeType: "sva",
    parts: [
      "Root",
      "Trigger",
      "Positioner",
      "Content",
      "Header",
      "DragTrigger",
      "Title",
      "Control",
      "StageTrigger",
      "CloseTrigger",
      "Body",
      "ResizeTrigger"
    ],
    summary:
      "Draggable, resizable floating inspector window with minimize, maximize, and close stages.",
    usage: `<FloatingPanel trigger="Open Inspector" title="Token Inspector">\n  <p>Drag or resize this floating panel.</p>\n</FloatingPanel>`
  },
  {
    id: "banner",
    name: "Banner",
    category: "overlays",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Icon", "Content", "Title", "Description", "Actions", "CloseTrigger"],
    summary:
      "Full-width system announcement strip with five semantic tones and dismissible action slot.",
    usage: `<Banner tone="success" title="ForgeKit v1 Ready" description="Typed presets and prop-driven blocks." dismissible />`
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "navigation",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "List", "Item", "Link", "Separator", "CurrentPage"],
    summary: "Semantic navigation trail with aria-current page indicator and chevron separators.",
    usage: `<Breadcrumb\n  items={[\n    { label: "Docs", href: "#docs" },\n    { label: "Components", href: "#components" },\n    { label: "Breadcrumb" },\n  ]}\n/>`
  },
  {
    id: "toc",
    name: "Toc",
    category: "navigation",
    engine: "Ark UI Toc",
    recipeType: "sva",
    parts: ["Root", "Nav", "Title", "List", "Item", "Link", "Indicator"],
    summary:
      "Active-heading Table of Contents navigator with depth indentation and focus indicator.",
    usage: `<Toc\n  title="On This Page"\n  items={[\n    { value: "overview", label: "Overview", depth: 2 },\n    { value: "props", label: "Props API", depth: 2 },\n  ]}\n/>`
  },
  {
    id: "stat",
    name: "Stat",
    category: "data-display",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Label", "ValueRow", "ValueText", "Unit", "HelpText", "Trend"],
    summary:
      "KPI metric tile with tabular numerals, semantic up/down trend badges, and unit labels.",
    usage: `<Stat label="Components" value="85" trend="+12%" trendDirection="up" helpText="Ark UI v5 + Panda v2" />`
  },
  {
    id: "empty-state",
    name: "EmptyState",
    category: "data-display",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Icon", "Title", "Description", "Actions"],
    summary:
      "Structured empty-state container with dashed surface, icon frame, and primary/secondary actions.",
    usage: `<EmptyState\n  title="No presets yet"\n  description="Create a semantic token preset to get started."\n  actions={<Button size="sm">Create Preset</Button>}\n/>`
  },
  {
    id: "carousel",
    name: "Carousel",
    category: "data-display",
    engine: "Ark UI Carousel",
    recipeType: "sva",
    parts: [
      "Root",
      "Control",
      "PrevTrigger",
      "NextTrigger",
      "IndicatorGroup",
      "Indicator",
      "ItemGroup",
      "Item",
      "ProgressText"
    ],
    summary:
      "Accessible slide deck with prev/next controls, expanding indicator pills, and keyboard traversal.",
    usage: `<Carousel\n  slides={[\n    { id: "1", content: <div>Zero-Runtime Extraction</div> },\n    { id: "2", content: <div>Zag.js State Machines</div> },\n  ]}\n/>`
  },
  {
    id: "json-tree-view",
    name: "JsonTreeView",
    category: "data-display",
    engine: "Ark UI JsonTreeView",
    recipeType: "sva",
    parts: ["Root", "Tree"],
    summary:
      "Interactive collapsible JSON token inspector with semantic syntax coloring for primitives.",
    usage: `<JsonTreeView data={{ preset: "forgekit", strict: true }} defaultExpandedDepth={2} />`
  },
  {
    id: "download-trigger",
    name: "DownloadTrigger",
    category: "primitives",
    engine: "Ark UI DownloadTrigger",
    recipeType: "cva",
    parts: ["DownloadTrigger"],
    summary:
      "One-click client-side file export trigger supporting strings, Blobs, and lazy async generators.",
    usage: `<DownloadTrigger data={json} fileName="tokens.json" mimeType="application/json">Export JSON</DownloadTrigger>`
  },
  {
    id: "swap",
    name: "Swap",
    category: "primitives",
    engine: "Ark UI Swap",
    recipeType: "sva",
    parts: ["Root", "Indicator"],
    summary:
      "Animated binary state icon or content swapper with spring-in keyframes for theme and media toggles.",
    usage: `<Swap swap={isDark} onContent={<Moon size={16} />} offContent={<Sun size={16} />} />`
  },
  {
    id: "status",
    name: "Status",
    category: "primitives",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Dot", "Pulse", "Label"],
    summary:
      "Live presence and system health indicator dot with optional pulsing ring and semantic tones.",
    usage: `<Status tone="emerald" pulse label="All Systems Operational" />`
  },
  {
    id: "angle-slider",
    name: "AngleSlider",
    category: "forms",
    engine: "Ark UI AngleSlider",
    recipeType: "sva",
    parts: [
      "Root",
      "Label",
      "Control",
      "Thumb",
      "MarkerGroup",
      "Marker",
      "ValueText",
      "HiddenInput"
    ],
    summary:
      "Circular 0–360° rotational dial with degree markers and keyboard step control for gradient and transform tools.",
    usage: `<AngleSlider label="Gradient Angle" defaultValue={45} onValueChange={setAngle} />`
  },
  {
    id: "date-input",
    name: "DateInput",
    category: "forms",
    engine: "Ark UI DateInput",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "SegmentGroup", "Segment", "Context", "HiddenInput"],
    summary:
      "Accessible keyboard-segmented date input with individual month, day, and year spinbuttons.",
    usage: `<DateInput label="Release Freeze Date" locale="en-US" />`
  },
  {
    id: "signature-pad",
    name: "SignaturePad",
    category: "forms",
    engine: "Ark UI SignaturePad",
    recipeType: "sva",
    parts: ["Root", "Label", "Control", "Segment", "Guide", "ClearTrigger", "HiddenInput"],
    summary:
      "Pointer and touch freehand SVG signature canvas with baseline guide and one-click clear control.",
    usage: `<SignaturePad label="Design Sign-Off" onDrawEnd={setPaths} />`
  },
  {
    id: "image-cropper",
    name: "ImageCropper",
    category: "forms",
    engine: "Ark UI ImageCropper",
    recipeType: "sva",
    parts: ["Root", "Viewport", "Image", "Selection", "Grid", "Handle", "Context"],
    summary:
      "Interactive crop region editor with rule-of-thirds overlay and 8-direction resize handles.",
    usage: `<ImageCropper src="/cover.png" alt="Cover asset" aspectRatio={16 / 9} />`
  },
  {
    id: "tour",
    name: "Tour",
    category: "overlays",
    engine: "Ark UI Tour",
    recipeType: "sva",
    parts: [
      "Root",
      "Backdrop",
      "Spotlight",
      "Positioner",
      "Content",
      "Arrow",
      "ArrowTip",
      "Title",
      "Description",
      "ProgressText",
      "Control",
      "Actions",
      "ActionTrigger",
      "CloseTrigger"
    ],
    summary:
      "Guided multi-step product walkthrough with target spotlighting, progress counter, and step actions.",
    usage: `const tour = useTour({ steps })\n<Tour tour={tour} />`
  },
  {
    id: "sheet",
    name: "Sheet",
    category: "overlays",
    engine: "Ark UI Dialog",
    recipeType: "sva",
    parts: [
      "Root",
      "Trigger",
      "Backdrop",
      "Positioner",
      "Content",
      "Handle",
      "Header",
      "Title",
      "Description",
      "Body",
      "Footer",
      "CloseTrigger"
    ],
    summary:
      "Animated bottom action sheet with grab handle, focus trap, and slide-up entrance keyframes.",
    usage: `<Sheet trigger="Open Sheet" title="Quick Filters">\n  <p>Filter components by category or engine.</p>\n</Sheet>`
  },
  {
    id: "action-bar",
    name: "ActionBar",
    category: "navigation",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "SelectionBadge", "Separator", "Actions", "CloseTrigger"],
    summary:
      "Floating bulk-selection command toolbar displaying selected item counts and contextual batch actions.",
    usage: `<ActionBar\n  selectionText="3 selected"\n  actions={<Button size="sm" variant="danger">Delete</Button>}\n  onClose={clearSelection}\n/>`
  },
  {
    id: "sidebar-nav",
    name: "SidebarNav",
    category: "navigation",
    engine: "Panda sva",
    recipeType: "sva",
    parts: ["Root", "Group", "GroupLabel", "List", "Item", "Link", "Badge"],
    summary:
      "Grouped application navigation rail with uppercase section headings, active aria-current rail indicator, and count badges.",
    usage: `<SidebarNav\n  activeValue="overview"\n  groups={[\n    {\n      label: "Workspace",\n      items: [\n        { value: "overview", label: "Overview" },\n        { value: "tokens", label: "Tokens", badge: "48" },\n      ],\n    },\n  ]}\n/>`
  },
  {
    id: "timer",
    name: "Timer",
    category: "data-display",
    engine: "Ark UI Timer",
    recipeType: "sva",
    parts: ["Root", "Area", "Item", "Separator", "Control", "ActionTrigger", "Context"],
    summary:
      "Tabular-numeral stopwatch and countdown timer with start, pause, resume, and reset state actions.",
    usage: `<Timer countdown startMs={90_000} showControls />`
  },
  {
    id: "marquee",
    name: "Marquee",
    category: "data-display",
    engine: "Ark UI Marquee",
    recipeType: "sva",
    parts: ["Root", "Viewport", "Content", "Item", "Edge", "Context"],
    summary:
      "Continuous horizontal ticker strip with feathered edge masks and pause-on-hover state control.",
    usage: `<Marquee items={["bg.canvas", "bg.panel", "fg.strong", "accent.default"]} pauseOnInteraction />`
  },
  {
    id: "timeline",
    name: "Timeline",
    category: "data-display",
    engine: "Panda sva",
    recipeType: "sva",
    parts: [
      "Root",
      "Item",
      "Connector",
      "Line",
      "Indicator",
      "Content",
      "Title",
      "Description",
      "Meta"
    ],
    summary:
      "Chronological release and audit-log activity feed with semantic status indicators and auto-terminating rail connectors.",
    usage: `<Timeline\n  items={[\n    { title: "Published forgekit-ui", description: "Typed Panda v2 preset", meta: "2m ago", tone: "emerald" },\n  ]}\n/>`
  }
]
