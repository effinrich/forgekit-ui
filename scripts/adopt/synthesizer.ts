import { execFileSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync
} from "node:fs"
import http from "node:http"
import type { AddressInfo } from "node:net"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import {
  SynthesizedComponentResultSchema,
  SynthesizedComponentSpecSchema,
  type BrandSpec,
  type ComponentArchetype,
  type ComponentGap,
  type GapClassification,
  type PropDefinition,
  type SemanticSlot,
  type SynthesizedComponentResult,
  type SynthesizedComponentSpec
} from "./schema.ts"
import { serializePandaPresetTs } from "./serializers.ts"

const PREINSTALLED_CHROMIUM_PATHS = [
  "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome"
]

function resolveChromiumExecutablePath(): string | undefined {
  try {
    const defaultPath = chromium.executablePath()
    if (defaultPath && existsSync(defaultPath)) {
      return defaultPath
    }
  } catch {
    // Fall through to system probe
  }
  for (const candidate of PREINSTALLED_CHROMIUM_PATHS) {
    if (existsSync(candidate)) {
      return candidate
    }
  }
  return undefined
}

function resolveForgekitRoot(override?: string): string {
  if (override) return path.resolve(override)
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
}

export function toPascalIdentifier(raw: string): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
  if (!cleaned) return "CustomWidget"
  return /^[A-Z]/.test(cleaned) ? cleaned : `Custom${cleaned}`
}

export function toKebabIdentifier(raw: string): string {
  const kebab = raw
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
  return kebab || "custom-widget"
}

export function toCamelIdentifier(pascal: string): string {
  if (!pascal) return "customWidget"
  return pascal.charAt(0).toLowerCase() + pascal.slice(1)
}

function detectArchetype(gap: ComponentGap): ComponentArchetype {
  const name = gap.detectedName
  const props = new Set(gap.evidence.propsObserved.map((p) => p.toLowerCase()))

  if (
    /(input|picker|field|search|filter|selector|autocomplete|combobox|date|time|range)/i.test(
      name
    ) ||
    (props.has("value") && (props.has("onchange") || props.has("onvaluechange")))
  ) {
    return "input-control"
  }

  if (
    /(modal|dialog|drawer|sheet|popover|tooltip|coachmark|tour|flyout|dropdown|disclosure)/i.test(
      name
    ) ||
    (props.has("open") && (props.has("onopenchange") || props.has("onclose")))
  ) {
    return "overlay"
  }

  if (
    /(nav|step|tab|crumb|rail|switcher|pager|wizard|segment)/i.test(name) ||
    (props.has("items") && (props.has("activeindex") || props.has("activeid")))
  ) {
    return "navigation"
  }

  if (
    /(toggle|button|switch|rating|chip|bar|control|trigger|meter|counter|stepper)/i.test(name) ||
    props.has("checked") ||
    props.has("pressed") ||
    props.has("ontoggle")
  ) {
    return "interactive-control"
  }

  if (gap.classification === "reusable-block") {
    return "layout-block"
  }

  return "data-display"
}

const ARCHETYPE_SEMANTIC_TOKENS: Record<ComponentArchetype, SemanticSlot[]> = {
  "input-control": [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "border.strong",
    "accent.default",
    "accent.subtle",
    "accent.fg"
  ],
  overlay: [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "border.strong",
    "accent.default",
    "accent.hover",
    "accent.fg"
  ],
  navigation: [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "accent.default",
    "accent.subtle",
    "accent.fg"
  ],
  "interactive-control": [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "border.strong",
    "accent.default",
    "accent.hover",
    "accent.subtle",
    "accent.fg"
  ],
  "layout-block": [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "border.strong",
    "accent.default",
    "accent.fg"
  ],
  "data-display": [
    "bg.panel",
    "bg.subtle",
    "fg.strong",
    "fg.default",
    "fg.muted",
    "border.default",
    "accent.default",
    "accent.subtle"
  ]
}

export function inferComponentSpec(
  gap: ComponentGap,
  overrideName?: string
): SynthesizedComponentSpec {
  const componentName = toPascalIdentifier(overrideName ?? gap.detectedName)
  const id = toKebabIdentifier(componentName)
  const archetype = detectArchetype(gap)
  const semanticTokensUsed = ARCHETYPE_SEMANTIC_TOKENS[archetype]

  const baseProps: Record<string, PropDefinition> = {
    variant: {
      type: '"outline" | "subtle"',
      required: false,
      defaultValue: '"outline"',
      description: "Visual surface style."
    },
    size: {
      type: '"sm" | "md" | "lg"',
      required: false,
      defaultValue: '"md"',
      description: "Component density scale."
    }
  }

  if (archetype === "input-control") {
    return SynthesizedComponentSpecSchema.parse({
      id,
      componentName,
      archetype,
      slots: ["root", "label", "control", "input", "clearButton", "helperText"],
      variants: { variant: ["outline", "subtle"], size: ["sm", "md", "lg"] },
      propsSchema: {
        ...baseProps,
        label: { type: "string", required: false, description: "Accessible label for the input." },
        placeholder: { type: "string", required: false, description: "Input placeholder text." },
        helperText: { type: "string", required: false, description: "Supporting helper text." },
        value: { type: "string", required: false, description: "Controlled input value." },
        defaultValue: {
          type: "string",
          required: false,
          defaultValue: '""',
          description: "Initial uncontrolled value."
        },
        disabled: {
          type: "boolean",
          required: false,
          defaultValue: "false",
          description: "Disables editing and clear interactions."
        },
        onValueChange: {
          type: "(value: string) => void",
          required: false,
          description: "Callback fired when the value updates."
        }
      },
      controlledBindings: [
        { valueProp: "value", defaultValueProp: "defaultValue", onChangeProp: "onValueChange" }
      ],
      ariaContract: [
        "Associates visible <label> with <input> via htmlFor/id",
        "Provides accessible aria-label on clear action button",
        "Supports keyboard entry and disabled state propagation"
      ],
      ...(gap.arkPrimitiveCandidate ? { arkPrimitiveCandidate: gap.arkPrimitiveCandidate } : {}),
      semanticTokensUsed
    })
  }

  if (archetype === "overlay") {
    return SynthesizedComponentSpecSchema.parse({
      id,
      componentName,
      archetype,
      slots: ["root", "trigger", "panel", "header", "title", "body", "closeButton"],
      variants: { variant: ["outline", "subtle"], size: ["sm", "md", "lg"] },
      propsSchema: {
        ...baseProps,
        triggerLabel: {
          type: "string",
          required: false,
          defaultValue: '"Open panel"',
          description: "Label for the disclosure trigger button."
        },
        title: { type: "ReactNode", required: false, description: "Heading inside the overlay panel." },
        children: { type: "ReactNode", required: false, description: "Overlay panel content." },
        open: { type: "boolean", required: false, description: "Controlled open state." },
        defaultOpen: {
          type: "boolean",
          required: false,
          defaultValue: "false",
          description: "Initial uncontrolled open state."
        },
        onOpenChange: {
          type: "(open: boolean) => void",
          required: false,
          description: "Callback invoked when open state changes."
        }
      },
      controlledBindings: [
        { valueProp: "open", defaultValueProp: "defaultOpen", onChangeProp: "onOpenChange" }
      ],
      ariaContract: [
        "Trigger exposes aria-expanded and aria-controls pointing to panel id",
        "Panel exposes role='region' with accessible heading label",
        "Close button provides explicit aria-label and restores closed state"
      ],
      ...(gap.arkPrimitiveCandidate ? { arkPrimitiveCandidate: gap.arkPrimitiveCandidate } : {}),
      semanticTokensUsed
    })
  }

  if (archetype === "navigation") {
    return SynthesizedComponentSpecSchema.parse({
      id,
      componentName,
      archetype,
      slots: ["root", "list", "trigger", "panel"],
      variants: { variant: ["outline", "subtle"], size: ["sm", "md", "lg"] },
      propsSchema: {
        ...baseProps,
        items: {
          type: "Array<{ id: string; label: string; content?: ReactNode }>",
          required: true,
          description: "Ordered navigation items."
        },
        value: { type: "string", required: false, description: "Controlled active item ID." },
        defaultValue: {
          type: "string",
          required: false,
          description: "Initial uncontrolled active item ID."
        },
        onValueChange: {
          type: "(id: string) => void",
          required: false,
          description: "Callback invoked when selection changes."
        }
      },
      controlledBindings: [
        { valueProp: "value", defaultValueProp: "defaultValue", onChangeProp: "onValueChange" }
      ],
      ariaContract: [
        "Container uses role='tablist' with aria-label",
        "Items render role='tab' with aria-selected state",
        "Active view renders role='tabpanel'"
      ],
      ...(gap.arkPrimitiveCandidate ? { arkPrimitiveCandidate: gap.arkPrimitiveCandidate } : {}),
      semanticTokensUsed
    })
  }

  if (archetype === "interactive-control") {
    return SynthesizedComponentSpecSchema.parse({
      id,
      componentName,
      archetype,
      slots: ["root", "header", "title", "description", "control", "status"],
      variants: { variant: ["outline", "subtle"], size: ["sm", "md", "lg"] },
      propsSchema: {
        ...baseProps,
        label: { type: "string", required: false, description: "Primary control label." },
        description: { type: "string", required: false, description: "Supporting control copy." },
        pressed: { type: "boolean", required: false, description: "Controlled active state." },
        defaultPressed: {
          type: "boolean",
          required: false,
          defaultValue: "false",
          description: "Initial uncontrolled active state."
        },
        disabled: {
          type: "boolean",
          required: false,
          defaultValue: "false",
          description: "Disables interactive toggling."
        },
        onPressedChange: {
          type: "(pressed: boolean) => void",
          required: false,
          description: "Callback fired when active state toggles."
        }
      },
      controlledBindings: [
        {
          valueProp: "pressed",
          defaultValueProp: "defaultPressed",
          onChangeProp: "onPressedChange"
        }
      ],
      ariaContract: [
        "Interactive button exposes aria-pressed boolean state",
        "Status output reflects current state with aria-live='polite'",
        "Disabled state propagates natively to button element"
      ],
      ...(gap.arkPrimitiveCandidate ? { arkPrimitiveCandidate: gap.arkPrimitiveCandidate } : {}),
      semanticTokensUsed
    })
  }

  // layout-block and data-display share structured surface slots
  return SynthesizedComponentSpecSchema.parse({
    id,
    componentName,
    archetype,
    slots: ["root", "header", "title", "description", "body", "footer"],
    variants: { variant: ["outline", "subtle"], size: ["sm", "md", "lg"] },
    propsSchema: {
      ...baseProps,
      title: { type: "ReactNode", required: false, description: "Primary heading." },
      description: { type: "ReactNode", required: false, description: "Supporting subtitle." },
      children: { type: "ReactNode", required: false, description: "Main body content." },
      footer: { type: "ReactNode", required: false, description: "Optional footer actions." }
    },
    controlledBindings: [],
    ariaContract: [
      "Renders semantic <section> with accessible label or heading",
      "Maintains clear heading hierarchy and semantic color contrast"
    ],
    ...(gap.arkPrimitiveCandidate ? { arkPrimitiveCandidate: gap.arkPrimitiveCandidate } : {}),
    semanticTokensUsed
  })
}

export interface RenderedComponentFiles {
  componentRelPath: string
  storyRelPath: string
  specRelPath: string
  files: Map<string, string>
}

export function renderSynthesizedComponentFiles(
  spec: SynthesizedComponentSpec,
  classification: GapClassification,
  options?: { baseSubdir?: "components" | "blocks" | "shared/ui" }
): RenderedComponentFiles {
  const name = spec.componentName
  const id = spec.id
  const camel = toCamelIdentifier(name)
  const subdir =
    options?.baseSubdir ?? (classification === "reusable-block" ? "blocks" : "components")

  const componentRelPath = `src/${subdir}/${id}/${id}.tsx`
  const storyRelPath = `src/${subdir}/${id}/${id}.stories.tsx`
  const specRelPath = `adopt/synthesized/${id}.spec.json`

  const styledSystemPrefix = "../../../styled-system"
  const noInlineImport =
    subdir === "blocks" ? "../../components/no-inline-style" : "../no-inline-style"

  let componentSource = ""
  let storySource = ""

  if (spec.archetype === "input-control") {
    componentSource = `import { useId, useState } from "react"
import { sva } from "${styledSystemPrefix}/css"
import { createSlotRecipeContext, type ComponentProps } from "${styledSystemPrefix}/jsx"
import type { NoInlineStyle } from "${noInlineImport}"

export const ${camel}Recipe = sva({
  slots: ["root", "label", "control", "input", "clearButton", "helperText"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "100%"
    },
    label: {
      fontFamily: "sans",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong"
    },
    control: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      transition: "border-color 150ms ease, background-color 150ms ease",
      _focusWithin: {
        borderColor: "accent.default"
      }
    },
    input: {
      flex: "1",
      minW: "0",
      bg: "transparent",
      color: "fg.default",
      fontFamily: "sans",
      fontSize: "sm",
      outline: "none",
      _placeholder: {
        color: "fg.muted"
      },
      _disabled: {
        opacity: "0.5",
        cursor: "not-allowed"
      }
    },
    clearButton: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: "2",
      py: "1",
      borderRadius: "sm",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
      bg: "transparent",
      cursor: "pointer",
      _hover: {
        color: "fg.strong",
        bg: "bg.subtle"
      },
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "1px"
      }
    },
    helperText: {
      fontSize: "xs",
      color: "fg.muted"
    }
  },
  variants: {
    variant: {
      outline: {
        control: {
          bg: "bg.panel",
          borderColor: "border.default",
          _hover: { borderColor: "border.strong" }
        }
      },
      subtle: {
        control: {
          bg: "bg.subtle",
          borderColor: "transparent",
          _hover: { borderColor: "border.default" }
        }
      }
    },
    size: {
      sm: {
        control: { px: "2.5", py: "1.5" }
      },
      md: {
        control: { px: "3", py: "2" }
      },
      lg: {
        control: { px: "3.5", py: "2.5" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
})

const { withProvider, withContext } = createSlotRecipeContext(${camel}Recipe)

const Root = withProvider("div", "root")
const Label = withContext("label", "label")
const Control = withContext("div", "control")
const Input = withContext("input", "input")
const ClearButton = withContext("button", "clearButton")
const HelperText = withContext("p", "helperText")

export type ${name}RootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ${name}Props {
  /** Visible accessible label. */
  label?: string
  /** Input placeholder text. */
  placeholder?: string
  /** Supporting helper copy below the control. */
  helperText?: string
  /** Controlled input value. */
  value?: string
  /** Initial uncontrolled value. @default "" */
  defaultValue?: string
  /** Disables editing and clear controls. @default false */
  disabled?: boolean
  /** Visual surface emphasis. @default "outline" */
  variant?: "outline" | "subtle"
  /** Control density scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Called whenever the value changes. */
  onValueChange?: (value: string) => void
}

function ${name}Base({
  label,
  placeholder = "Enter value...",
  helperText,
  value,
  defaultValue = "",
  disabled = false,
  variant = "outline",
  size = "md",
  onValueChange
}: ${name}Props) {
  const inputId = useId()
  const [internalValue, setInternalValue] = useState(defaultValue)
  const currentValue = value !== undefined ? value : internalValue

  const updateValue = (next: string) => {
    if (value === undefined) {
      setInternalValue(next)
    }
    onValueChange?.(next)
  }

  return (
    <Root variant={variant} size={size}>
      {label ? <Label htmlFor={inputId}>{label}</Label> : null}
      <Control>
        <Input
          id={inputId}
          type="text"
          value={currentValue}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={label ?? "${name}"}
          onChange={(event) => updateValue(event.target.value)}
        />
        {currentValue.length > 0 && !disabled ? (
          <ClearButton type="button" aria-label="Clear value" onClick={() => updateValue("")}>
            Clear
          </ClearButton>
        ) : null}
      </Control>
      {helperText ? <HelperText>{helperText}</HelperText> : null}
    </Root>
  )
}

export const ${name} = Object.assign(${name}Base, {
  Root,
  Label,
  Control,
  Input,
  ClearButton,
  HelperText
})
`
    storySource = `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { ${name} } from "./${id}"

const meta: Meta<typeof ${name}> = {
  title: "Synthesized/${name}",
  component: ${name},
  tags: ["autodocs"]
}

export default meta

type Story = StoryObj<typeof ${name}>

export const Default: Story = {
  args: {
    label: "Filter expression",
    placeholder: "Type to filter...",
    helperText: "Supports keyboard editing and quick clear."
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole("textbox", { name: "Filter expression" })
    await userEvent.type(input, "alpha")
    await expect(input).toHaveValue("alpha")
    const clearBtn = canvas.getByRole("button", { name: "Clear value" })
    await userEvent.click(clearBtn)
    await expect(input).toHaveValue("")
  }
}

export const SubtleVariant: Story = {
  args: {
    label: "Compact entry",
    variant: "subtle",
    size: "sm",
    defaultValue: "Preset"
  }
}
`
  } else if (spec.archetype === "overlay") {
    componentSource = `import { useId, useState, type ReactNode } from "react"
import { sva } from "${styledSystemPrefix}/css"
import { createSlotRecipeContext, type ComponentProps } from "${styledSystemPrefix}/jsx"
import type { NoInlineStyle } from "${noInlineImport}"

export const ${camel}Recipe = sva({
  slots: ["root", "trigger", "panel", "header", "title", "body", "closeButton"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%"
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      borderRadius: "md",
      fontFamily: "sans",
      fontSize: "sm",
      fontWeight: "600",
      bg: "accent.default",
      color: "accent.fg",
      cursor: "pointer",
      transition: "background-color 150ms ease",
      _hover: {
        bg: "accent.hover"
      },
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "2px"
      }
    },
    panel: {
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      overflow: "hidden"
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "3",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default"
    },
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong"
    },
    body: {
      fontSize: "sm",
      color: "fg.default"
    },
    closeButton: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: "2",
      py: "1",
      borderRadius: "sm",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
      bg: "transparent",
      cursor: "pointer",
      _hover: {
        bg: "bg.subtle",
        color: "fg.strong"
      },
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "1px"
      }
    }
  },
  variants: {
    variant: {
      outline: {
        panel: {
          bg: "bg.panel",
          borderColor: "border.default"
        }
      },
      subtle: {
        panel: {
          bg: "bg.subtle",
          borderColor: "border.strong"
        }
      }
    },
    size: {
      sm: {
        trigger: { px: "3", py: "1.5" },
        header: { px: "3", py: "2" },
        body: { px: "3", py: "2.5" }
      },
      md: {
        trigger: { px: "3.5", py: "2" },
        header: { px: "4", py: "3" },
        body: { px: "4", py: "3.5" }
      },
      lg: {
        trigger: { px: "4", py: "2.5" },
        header: { px: "5", py: "3.5" },
        body: { px: "5", py: "4" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
})

const { withProvider, withContext } = createSlotRecipeContext(${camel}Recipe)

const Root = withProvider("div", "root")
const Trigger = withContext("button", "trigger")
const Panel = withContext("div", "panel")
const Header = withContext("div", "header")
const Title = withContext("h3", "title")
const Body = withContext("div", "body")
const CloseButton = withContext("button", "closeButton")

export type ${name}RootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ${name}Props {
  /** Label rendered on the trigger button. @default "Toggle panel" */
  triggerLabel?: string
  /** Heading rendered inside the panel header. */
  title?: ReactNode
  /** Content rendered inside the panel body. */
  children?: ReactNode
  /** Controlled open state. */
  open?: boolean
  /** Initial uncontrolled open state. @default false */
  defaultOpen?: boolean
  /** Surface variant. @default "outline" */
  variant?: "outline" | "subtle"
  /** Spacing density scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void
}

function ${name}Base({
  triggerLabel = "Toggle panel",
  title = "Details",
  children,
  open,
  defaultOpen = false,
  variant = "outline",
  size = "md",
  onOpenChange
}: ${name}Props) {
  const panelId = useId()
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = open !== undefined ? open : internalOpen

  const setOpen = (next: boolean) => {
    if (open === undefined) {
      setInternalOpen(next)
    }
    onOpenChange?.(next)
  }

  return (
    <Root variant={variant} size={size}>
      <Trigger
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpen(!isOpen)}
      >
        {triggerLabel}
      </Trigger>
      {isOpen ? (
        <Panel id={panelId} role="region" aria-label={typeof title === "string" ? title : "${name}"}>
          <Header>
            <Title>{title}</Title>
            <CloseButton type="button" aria-label="Close panel" onClick={() => setOpen(false)}>
              Close
            </CloseButton>
          </Header>
          <Body>{children}</Body>
        </Panel>
      ) : null}
    </Root>
  )
}

export const ${name} = Object.assign(${name}Base, {
  Root,
  Trigger,
  Panel,
  Header,
  Title,
  Body,
  CloseButton
})
`
    storySource = `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { ${name} } from "./${id}"

const meta: Meta<typeof ${name}> = {
  title: "Synthesized/${name}",
  component: ${name},
  tags: ["autodocs"]
}

export default meta

type Story = StoryObj<typeof ${name}>

export const Default: Story = {
  args: {
    triggerLabel: "Open details",
    title: "Panel details",
    children: "Contextual content rendered inside the disclosure surface."
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "Open details" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    const closeBtn = canvas.getByRole("button", { name: "Close panel" })
    await userEvent.click(closeBtn)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  }
}
`
  } else if (spec.archetype === "navigation") {
    componentSource = `import { useState, type ReactNode } from "react"
import { sva } from "${styledSystemPrefix}/css"
import { createSlotRecipeContext, type ComponentProps } from "${styledSystemPrefix}/jsx"
import type { NoInlineStyle } from "${noInlineImport}"

export const ${camel}Recipe = sva({
  slots: ["root", "list", "trigger", "panel"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "3",
      width: "100%"
    },
    list: {
      display: "flex",
      flexWrap: "wrap",
      gap: "1.5",
      p: "1",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid"
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "sm",
      fontFamily: "sans",
      fontWeight: "600",
      color: "fg.muted",
      bg: "transparent",
      cursor: "pointer",
      transition: "background-color 150ms ease, color 150ms ease",
      _hover: {
        color: "fg.strong",
        bg: "bg.subtle"
      },
      _selected: {
        bg: "accent.default",
        color: "accent.fg"
      },
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "1px"
      }
    },
    panel: {
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.default",
      fontSize: "sm"
    }
  },
  variants: {
    variant: {
      outline: {
        list: {
          bg: "bg.panel",
          borderColor: "border.default"
        }
      },
      subtle: {
        list: {
          bg: "bg.subtle",
          borderColor: "transparent"
        }
      }
    },
    size: {
      sm: {
        trigger: { px: "2.5", py: "1", fontSize: "xs" },
        panel: { p: "3" }
      },
      md: {
        trigger: { px: "3", py: "1.5", fontSize: "sm" },
        panel: { p: "4" }
      },
      lg: {
        trigger: { px: "4", py: "2", fontSize: "sm" },
        panel: { p: "5" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
})

const { withProvider, withContext } = createSlotRecipeContext(${camel}Recipe)

const Root = withProvider("div", "root")
const List = withContext("div", "list")
const Trigger = withContext("button", "trigger")
const Panel = withContext("div", "panel")

export type ${name}RootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ${name}Item {
  id: string
  label: string
  content?: ReactNode
}

export interface ${name}Props {
  /** Ordered selectable items. */
  items: ${name}Item[]
  /** Controlled active item ID. */
  value?: string
  /** Initial uncontrolled item ID. */
  defaultValue?: string
  /** Accessible label for the navigation bar. @default "${name}" */
  ariaLabel?: string
  /** Surface emphasis style. @default "outline" */
  variant?: "outline" | "subtle"
  /** Density scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Fired when active item changes. */
  onValueChange?: (id: string) => void
}

function ${name}Base({
  items,
  value,
  defaultValue,
  ariaLabel = "${name}",
  variant = "outline",
  size = "md",
  onValueChange
}: ${name}Props) {
  const fallbackId = defaultValue ?? items[0]?.id ?? ""
  const [internalValue, setInternalValue] = useState(fallbackId)
  const activeId = value !== undefined ? value : internalValue
  const activeItem = items.find((item) => item.id === activeId) ?? items[0]

  const selectItem = (nextId: string) => {
    if (value === undefined) {
      setInternalValue(nextId)
    }
    onValueChange?.(nextId)
  }

  return (
    <Root variant={variant} size={size}>
      <List role="tablist" aria-label={ariaLabel}>
        {items.map((item) => {
          const isSelected = activeItem?.id === item.id
          return (
            <Trigger
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-selected={isSelected ? "" : undefined}
              onClick={() => selectItem(item.id)}
            >
              {item.label}
            </Trigger>
          )
        })}
      </List>
      {activeItem?.content !== undefined ? (
        <Panel role="tabpanel">{activeItem.content}</Panel>
      ) : null}
    </Root>
  )
}

export const ${name} = Object.assign(${name}Base, {
  Root,
  List,
  Trigger,
  Panel
})
`
    storySource = `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { ${name} } from "./${id}"

const meta: Meta<typeof ${name}> = {
  title: "Synthesized/${name}",
  component: ${name},
  tags: ["autodocs"]
}

export default meta

type Story = StoryObj<typeof ${name}>

export const Default: Story = {
  args: {
    items: [
      { id: "overview", label: "Overview", content: "Overview panel content" },
      { id: "details", label: "Details", content: "Detailed panel content" }
    ]
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const detailsTab = canvas.getByRole("tab", { name: "Details" })
    await userEvent.click(detailsTab)
    await expect(detailsTab).toHaveAttribute("aria-selected", "true")
    await expect(canvas.getByText("Detailed panel content")).toBeVisible()
  }
}
`
  } else if (spec.archetype === "interactive-control") {
    componentSource = `import { useState } from "react"
import { sva } from "${styledSystemPrefix}/css"
import { createSlotRecipeContext, type ComponentProps } from "${styledSystemPrefix}/jsx"
import type { NoInlineStyle } from "${noInlineImport}"

export const ${camel}Recipe = sva({
  slots: ["root", "header", "title", "description", "control", "status"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "4",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      transition: "border-color 150ms ease, background-color 150ms ease"
    },
    header: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5"
    },
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong"
    },
    description: {
      fontSize: "xs",
      color: "fg.muted"
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "sm",
      fontFamily: "sans",
      fontSize: "xs",
      fontWeight: "600",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.subtle",
      color: "fg.default",
      cursor: "pointer",
      transition: "background-color 150ms ease, color 150ms ease, border-color 150ms ease",
      _hover: {
        borderColor: "accent.default"
      },
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "2px"
      },
      _disabled: {
        opacity: "0.5",
        cursor: "not-allowed"
      },
      "&[aria-pressed='true']": {
        bg: "accent.default",
        color: "accent.fg",
        borderColor: "accent.default"
      }
    },
    status: {
      fontFamily: "mono",
      fontSize: "xs",
      color: "fg.muted"
    }
  },
  variants: {
    variant: {
      outline: {
        root: {
          bg: "bg.panel",
          borderColor: "border.default"
        }
      },
      subtle: {
        root: {
          bg: "bg.subtle",
          borderColor: "transparent"
        }
      }
    },
    size: {
      sm: {
        root: { px: "3", py: "2" },
        control: { px: "2.5", py: "1" }
      },
      md: {
        root: { px: "4", py: "3" },
        control: { px: "3", py: "1.5" }
      },
      lg: {
        root: { px: "5", py: "4" },
        control: { px: "4", py: "2" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
})

const { withProvider, withContext } = createSlotRecipeContext(${camel}Recipe)

const Root = withProvider("div", "root")
const Header = withContext("div", "header")
const Title = withContext("span", "title")
const Description = withContext("span", "description")
const Control = withContext("button", "control")
const Status = withContext("span", "status")

export type ${name}RootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ${name}Props {
  /** Primary control label. @default "${name}" */
  label?: string
  /** Optional supporting description. */
  description?: string
  /** Controlled active state. */
  pressed?: boolean
  /** Initial uncontrolled active state. @default false */
  defaultPressed?: boolean
  /** Disables toggling. @default false */
  disabled?: boolean
  /** Surface emphasis. @default "outline" */
  variant?: "outline" | "subtle"
  /** Density scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Called whenever active state toggles. */
  onPressedChange?: (pressed: boolean) => void
}

function ${name}Base({
  label = "${name}",
  description,
  pressed,
  defaultPressed = false,
  disabled = false,
  variant = "outline",
  size = "md",
  onPressedChange
}: ${name}Props) {
  const [internalPressed, setInternalPressed] = useState(defaultPressed)
  const isPressed = pressed !== undefined ? pressed : internalPressed

  const handleToggle = () => {
    const next = !isPressed
    if (pressed === undefined) {
      setInternalPressed(next)
    }
    onPressedChange?.(next)
  }

  return (
    <Root variant={variant} size={size}>
      <Header>
        <Title>{label}</Title>
        {description ? <Description>{description}</Description> : null}
      </Header>
      <Status aria-live="polite">{isPressed ? "Active" : "Inactive"}</Status>
      <Control
        type="button"
        aria-pressed={isPressed}
        disabled={disabled}
        onClick={handleToggle}
      >
        {isPressed ? "Enabled" : "Enable"}
      </Control>
    </Root>
  )
}

export const ${name} = Object.assign(${name}Base, {
  Root,
  Header,
  Title,
  Description,
  Control,
  Status
})
`
    storySource = `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { ${name} } from "./${id}"

const meta: Meta<typeof ${name}> = {
  title: "Synthesized/${name}",
  component: ${name},
  tags: ["autodocs"]
}

export default meta

type Story = StoryObj<typeof ${name}>

export const Default: Story = {
  args: {
    label: "Live mode",
    description: "Toggle interactive control state."
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggle = canvas.getByRole("button", { name: "Enable" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await expect(canvas.getByText("Active")).toBeVisible()
  }
}
`
  } else {
    // data-display and layout-block
    componentSource = `import type { ReactNode } from "react"
import { sva } from "${styledSystemPrefix}/css"
import { createSlotRecipeContext, type ComponentProps } from "${styledSystemPrefix}/jsx"
import type { NoInlineStyle } from "${noInlineImport}"

export const ${camel}Recipe = sva({
  slots: ["root", "header", "title", "description", "body", "footer"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      overflow: "hidden"
    },
    header: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default"
    },
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong"
    },
    description: {
      fontSize: "xs",
      color: "fg.muted"
    },
    body: {
      flex: "1",
      fontSize: "sm",
      color: "fg.default"
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "2",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default"
    }
  },
  variants: {
    variant: {
      outline: {
        root: {
          bg: "bg.panel",
          borderColor: "border.default"
        }
      },
      subtle: {
        root: {
          bg: "bg.subtle",
          borderColor: "transparent"
        }
      }
    },
    size: {
      sm: {
        header: { px: "3", py: "2.5" },
        body: { px: "3", py: "2.5" },
        footer: { px: "3", py: "2" }
      },
      md: {
        header: { px: "4", py: "3" },
        body: { px: "4", py: "3.5" },
        footer: { px: "4", py: "3" }
      },
      lg: {
        header: { px: "5", py: "4" },
        body: { px: "5", py: "4" },
        footer: { px: "5", py: "3.5" }
      }
    }
  },
  defaultVariants: {
    variant: "outline",
    size: "md"
  }
})

const { withProvider, withContext } = createSlotRecipeContext(${camel}Recipe)

const Root = withProvider("section", "root")
const Header = withContext("div", "header")
const Title = withContext("h3", "title")
const Description = withContext("p", "description")
const Body = withContext("div", "body")
const Footer = withContext("div", "footer")

export type ${name}RootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ${name}Props {
  /** Primary heading rendered in the header slot. */
  title?: ReactNode
  /** Supporting subtitle copy. */
  description?: ReactNode
  /** Main body content. */
  children?: ReactNode
  /** Optional footer slot for actions or metadata. */
  footer?: ReactNode
  /** Surface emphasis style. @default "outline" */
  variant?: "outline" | "subtle"
  /** Internal spacing density. @default "md" */
  size?: "sm" | "md" | "lg"
}

function ${name}Base({
  title,
  description,
  children,
  footer,
  variant = "outline",
  size = "md"
}: ${name}Props) {
  return (
    <Root variant={variant} size={size} aria-label={typeof title === "string" ? title : "${name}"}>
      {title || description ? (
        <Header>
          {title ? <Title>{title}</Title> : null}
          {description ? <Description>{description}</Description> : null}
        </Header>
      ) : null}
      {children !== undefined && children !== null ? <Body>{children}</Body> : null}
      {footer ? <Footer>{footer}</Footer> : null}
    </Root>
  )
}

export const ${name} = Object.assign(${name}Base, {
  Root,
  Header,
  Title,
  Description,
  Body,
  Footer
})
`
    storySource = `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { ${name} } from "./${id}"

const meta: Meta<typeof ${name}> = {
  title: "Synthesized/${name}",
  component: ${name},
  tags: ["autodocs"]
}

export default meta

type Story = StoryObj<typeof ${name}>

export const Default: Story = {
  args: {
    title: "Structured summary",
    description: "Semantic panel following ForgeKit surface hierarchy.",
    children: "Body content rendered using canonical semantic tokens."
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("heading", { name: "Structured summary" })).toBeVisible()
    await expect(
      canvas.getByText("Body content rendered using canonical semantic tokens.")
    ).toBeVisible()
  }
}
`
  }

  const files = new Map<string, string>()
  files.set(componentRelPath, componentSource)
  files.set(storyRelPath, storySource)
  files.set(specRelPath, `${JSON.stringify(spec, null, 2)}\n`)

  return {
    componentRelPath,
    storyRelPath,
    specRelPath,
    files
  }
}

export function checkComponentInvariants(
  componentSource: string,
  storySource: string
): { passed: boolean; reasons: string[] } {
  const reasons: string[] = []
  if (!componentSource.includes("NoInlineStyle<")) {
    reasons.push("Missing NoInlineStyle<P> root prop guard.")
  }
  if (!/\b(?:sva|cva)\s*\(/.test(componentSource)) {
    reasons.push("Missing static Panda CSS cva/sva recipe.")
  }
  if (!componentSource.includes("Object.assign(")) {
    reasons.push("Missing Object.assign compound component export.")
  }
  if (/\bstyle\s*=\s*\{/.test(componentSource) || /\bstyle\s*=\s*\{/.test(storySource)) {
    reasons.push("Inline style prop detected (violates zero-inline-style invariant).")
  }
  if (/:\s*any\b|\bas\s+any\b/.test(componentSource) || /:\s*any\b|\bas\s+any\b/.test(storySource)) {
    reasons.push("Explicit 'any' type detected.")
  }
  if (/#[0-9a-fA-F]{3,8}\b/.test(componentSource)) {
    reasons.push("Raw hex color detected in component source; must use semantic tokens.")
  }
  if (!/\bplay\s*:/.test(storySource)) {
    reasons.push("Storybook file is missing an interactive play test.")
  }
  return { passed: reasons.length === 0, reasons }
}

const SANDBOX_A11Y_AUDIT_SCRIPT = `(() => {
  const violations = [];
  const root = document.getElementById("root");
  if (!root || root.innerText.trim().length === 0) {
    violations.push("Empty rendered component output");
  }
  const buttons = Array.from(document.querySelectorAll("button"));
  for (const btn of buttons) {
    const label = (btn.getAttribute("aria-label") || btn.textContent || "").trim();
    if (!label) {
      violations.push("Button missing accessible name");
    }
  }
  const inputs = Array.from(document.querySelectorAll("input, textarea, select"));
  for (const input of inputs) {
    const id = input.getAttribute("id");
    const hasForLabel = id ? Boolean(document.querySelector('label[for="' + id + '"]')) : false;
    const hasAria = Boolean(input.getAttribute("aria-label") || input.getAttribute("aria-labelledby"));
    if (!hasForLabel && !hasAria) {
      violations.push("Form control missing accessible label");
    }
  }
  const inlineStyled = Array.from(document.querySelectorAll("[style]"));
  if (inlineStyled.length > 0) {
    violations.push("Rendered DOM contains forbidden inline style attributes (" + inlineStyled.length + ")");
  }
  return {
    textLength: root ? root.innerText.trim().length : 0,
    buttonCount: buttons.length,
    inputCount: inputs.length,
    violations
  };
})()`

function buildSandboxHarnessEntry(
  entries: Array<{
    spec: SynthesizedComponentSpec
    importRelPath: string
  }>
): string {
  const imports = entries
    .map(
      (item, idx) =>
        `import { ${item.spec.componentName} as Comp${idx} } from "./${item.importRelPath.replace(/\.tsx$/, "")}"`
    )
    .join("\n")

  const renders = entries
    .map((item, idx) => {
      const name = `Comp${idx}`
      switch (item.spec.archetype) {
        case "input-control":
          return `      <div data-synth-id="${item.spec.id}"><${name} label="${item.spec.componentName}" placeholder="Type here" /></div>`
        case "overlay":
          return `      <div data-synth-id="${item.spec.id}"><${name} triggerLabel="Open ${item.spec.componentName}" title="${item.spec.componentName}">Overlay content</${name}></div>`
        case "navigation":
          return `      <div data-synth-id="${item.spec.id}"><${name} items={[{ id: "a", label: "First", content: "First view" }, { id: "b", label: "Second", content: "Second view" }]} /></div>`
        case "interactive-control":
          return `      <div data-synth-id="${item.spec.id}"><${name} label="${item.spec.componentName}" description="Interactive control" /></div>`
        default:
          return `      <div data-synth-id="${item.spec.id}"><${name} title="${item.spec.componentName}" description="Summary">Body copy</${name}></div>`
      }
    })
    .join("\n")

  return `import { createRoot } from "react-dom/client"
import "./styles/panda.css"
${imports}

function SandboxHarness() {
  return (
    <main>
${renders}
    </main>
  )
}

const el = document.getElementById("root")
if (el) {
  createRoot(el).render(<SandboxHarness />)
}
`
}

async function runBrowserSandboxCheck(
  sandboxDir: string,
  candidates: Array<{ spec: SynthesizedComponentSpec; componentRelPath: string }>,
  viteBin: string
): Promise<Map<string, { passed: boolean; a11yViolations: number; reasons: string[] }>> {
  const results = new Map<string, { passed: boolean; a11yViolations: number; reasons: string[] }>()
  if (candidates.length === 0) return results

  writeFileSync(
    path.join(sandboxDir, "index.html"),
    `<!doctype html><html><body><div id="root"></div><script type="module" src="/src/harness.tsx"></script></body></html>\n`
  )
  writeFileSync(
    path.join(sandboxDir, "vite.config.ts"),
    `import react from "@vitejs/plugin-react"\nimport { defineConfig } from "vite"\nexport default defineConfig({ plugins: [react()] })\n`
  )
  writeFileSync(
    path.join(sandboxDir, "src/harness.tsx"),
    buildSandboxHarnessEntry(
      candidates.map((c) => ({
        spec: c.spec,
        importRelPath: c.componentRelPath.replace(/^src\//, "")
      }))
    )
  )

  try {
    execFileSync(viteBin, ["build", "--outDir", "dist-harness"], {
      cwd: sandboxDir,
      stdio: "pipe"
    })
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    for (const c of candidates) {
      results.set(c.spec.id, {
        passed: false,
        a11yViolations: 1,
        reasons: [`Sandbox browser bundle failed: ${msg.slice(0, 200)}`]
      })
    }
    return results
  }

  const distDir = path.join(sandboxDir, "dist-harness")
  const mimeTypes: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8"
  }

  const server = http.createServer((req, res) => {
    const reqPath = (req.url ?? "/").split("?")[0]
    const rel = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "")
    const resolved = path.resolve(distDir, rel)
    if (!resolved.startsWith(distDir) || !existsSync(resolved)) {
      res.writeHead(404)
      res.end("Not found")
      return
    }
    const ext = path.extname(resolved).toLowerCase()
    res.writeHead(200, { "Content-Type": mimeTypes[ext] ?? "application/octet-stream" })
    res.end(readFileSync(resolved))
  })

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  const port = (server.address() as AddressInfo).port
  const executablePath = resolveChromiumExecutablePath()
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  })

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    const pageErrors: string[] = []
    page.on("pageerror", (err) => pageErrors.push(err.message))

    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle", timeout: 15_000 })
    const audit = (await page.evaluate(SANDBOX_A11Y_AUDIT_SCRIPT)) as {
      textLength: number
      buttonCount: number
      inputCount: number
      violations: string[]
    }

    for (const c of candidates) {
      const container = page.locator(`[data-synth-id="${c.spec.id}"]`)
      const visible = await container.isVisible().catch(() => false)
      const reasons: string[] = []
      if (!visible) reasons.push(`Component "${c.spec.componentName}" did not render visibly.`)
      if (pageErrors.length > 0) reasons.push(`Runtime pageerror: ${pageErrors.join("; ")}`)

      // Exercise interactive archetypes directly in Chromium
      if (visible && c.spec.archetype === "interactive-control") {
        const btn = container.locator("button").first()
        const before = await btn.getAttribute("aria-pressed")
        await btn.click()
        const after = await btn.getAttribute("aria-pressed")
        if (before === after) {
          reasons.push(`Interactive toggle did not update aria-pressed state.`)
        }
      } else if (visible && c.spec.archetype === "overlay") {
        const trigger = container.locator("button").first()
        await trigger.click()
        const expanded = await trigger.getAttribute("aria-expanded")
        if (expanded !== "true") {
          reasons.push(`Overlay trigger did not expand panel on click.`)
        }
      } else if (visible && c.spec.archetype === "input-control") {
        const input = container.locator("input").first()
        await input.fill("forgekit")
        const val = await input.inputValue()
        if (val !== "forgekit") {
          reasons.push(`Input control did not retain typed value.`)
        }
      } else if (visible && c.spec.archetype === "navigation") {
        const secondTab = container.locator('[role="tab"]').nth(1)
        await secondTab.click()
        const selected = await secondTab.getAttribute("aria-selected")
        if (selected !== "true") {
          reasons.push(`Navigation tab did not update aria-selected on click.`)
        }
      }

      const violationCount = audit.violations.length
      if (violationCount > 0) {
        reasons.push(...audit.violations)
      }

      results.set(c.spec.id, {
        passed: reasons.length === 0,
        a11yViolations: violationCount,
        reasons
      })
    }
  } finally {
    await browser.close()
    await new Promise<void>((resolve) => server.close(() => resolve()))
  }

  return results
}

export interface SynthesizeOptions {
  brandSpec: BrandSpec
  packageName: string
  maxGaps?: number
  skipBrowserCheck?: boolean
  pkgRoot?: string
  /** Optional test hook to inject custom component source for testing the verification gate. */
  overrideFiles?: Map<string, { componentSource: string; storySource: string }>
}

export interface SynthesisBundle {
  results: SynthesizedComponentResult[]
  verifiedFiles: Map<string, string>
  verifiedComponentExports: Array<{ componentName: string; kebabId: string; recipeName: string }>
  verifiedBlockExports: Array<{ componentName: string; kebabId: string; recipeName: string }>
}

export async function synthesizeAndVerifyGaps(
  gaps: ComponentGap[],
  options: SynthesizeOptions
): Promise<SynthesisBundle> {
  const pkgRoot = resolveForgekitRoot(options.pkgRoot)
  const maxGaps = options.maxGaps ?? 5

  // Only synthesize reusable gaps (domain-specific views stay out of the UI kit)
  const candidateGaps = gaps
    .filter((gap) => gap.classification !== "domain-specific")
    .slice(0, maxGaps)

  if (candidateGaps.length === 0) {
    return {
      results: [],
      verifiedFiles: new Map(),
      verifiedComponentExports: [],
      verifiedBlockExports: []
    }
  }

  const prepared = candidateGaps.map((gap) => {
    const spec = inferComponentSpec(gap)
    const rendered = renderSynthesizedComponentFiles(spec, gap.classification)
    const override = options.overrideFiles?.get(gap.id)
    if (override) {
      rendered.files.set(rendered.componentRelPath, override.componentSource)
      rendered.files.set(rendered.storyRelPath, override.storySource)
    }
    return { gap, spec, rendered }
  })

  // Spin up an isolated temp sandbox to run Panda cssgen, oxlint, tsc, and Chromium checks
  const sandboxDir = mkdtempSync(path.join(os.tmpdir(), "fk-phasec-sandbox-"))
  const verifiedFiles = new Map<string, string>()
  const verifiedComponentExports: Array<{
    componentName: string
    kebabId: string
    recipeName: string
  }> = []
  const verifiedBlockExports: Array<{
    componentName: string
    kebabId: string
    recipeName: string
  }> = []

  try {
    const kitManifestPath = path.join(pkgRoot, "public/kit-sources.json")
    const kitManifest = JSON.parse(readFileSync(kitManifestPath, "utf8")) as {
      files: Record<string, string>
    }
    const noInlineSource =
      kitManifest.files["src/components/no-inline-style.ts"] ??
      `export type NoInlineStyle<P> = Omit<P, "style"> & { style?: never }\n`

    mkdirSync(path.join(sandboxDir, "src/components"), { recursive: true })
    mkdirSync(path.join(sandboxDir, "src/blocks"), { recursive: true })
    mkdirSync(path.join(sandboxDir, "src/brand"), { recursive: true })
    mkdirSync(path.join(sandboxDir, "src/styles"), { recursive: true })

    writeFileSync(path.join(sandboxDir, "src/components/no-inline-style.ts"), noInlineSource)
    writeFileSync(
      path.join(sandboxDir, "src/brand/brand.preset.ts"),
      serializePandaPresetTs(options.brandSpec, options.packageName)
    )
    writeFileSync(
      path.join(sandboxDir, "panda.config.ts"),
      `import { defineConfig } from "@pandacss/dev"
import presetBase from "@pandacss/preset-base"
import { forgekitPresets } from "./src/brand/brand.preset"

export default defineConfig({
  presets: [presetBase, ...forgekitPresets],
  preflight: true,
  jsxFramework: "react",
  outExtension: "js",
  include: ["src/**/*.{ts,tsx}"],
  exclude: [],
  outdir: "styled-system"
})
`
    )
    writeFileSync(
      path.join(sandboxDir, "package.json"),
      JSON.stringify({ name: "fk-synth-sandbox", private: true, type: "module" }, null, 2)
    )
    writeFileSync(
      path.join(sandboxDir, "tsconfig.json"),
      JSON.stringify(
        {
          include: ["src/**/*.ts", "src/**/*.tsx", "styled-system/**/*.d.ts"],
          exclude: ["styled-system/types", "dist-harness", "node_modules"],
          compilerOptions: {
            target: "ES2022",
            jsx: "react-jsx",
            module: "ESNext",
            lib: ["ES2023", "DOM", "DOM.Iterable"],
            moduleResolution: "bundler",
            allowImportingTsExtensions: true,
            noEmit: true,
            skipLibCheck: true,
            strict: true
          }
        },
        null,
        2
      )
    )
    writeFileSync(
      path.join(sandboxDir, ".oxlintrc.json"),
      JSON.stringify(
        {
          plugins: ["react", "typescript", "jsx-a11y"],
          rules: {
            "react/react-in-jsx-scope": "off",
            "react/forbid-dom-props": ["error", { forbid: ["style"] }],
            "react/forbid-component-props": ["error", { forbid: ["style"] }]
          },
          ignorePatterns: ["styled-system", "dist-harness", "node_modules"]
        },
        null,
        2
      )
    )

    // Link local node_modules + forgekit-ui
    const sandboxNodeModules = path.join(sandboxDir, "node_modules")
    const repoNodeModules = path.join(pkgRoot, "node_modules")
    mkdirSync(sandboxNodeModules, { recursive: true })
    for (const dep of [
      "@ark-ui",
      "@pandacss",
      "@storybook",
      "@types",
      "@vitejs",
      "lucide-react",
      "oxlint",
      "react",
      "react-dom",
      "storybook",
      "typescript",
      "vite",
      ".bin"
    ]) {
      const srcDep = path.join(repoNodeModules, dep)
      const dstDep = path.join(sandboxNodeModules, dep)
      if (existsSync(srcDep) && !existsSync(dstDep)) {
        symlinkSync(srcDep, dstDep, "dir")
      }
    }
    symlinkSync(pkgRoot, path.join(sandboxNodeModules, "forgekit-ui"), "dir")

    const pandaBin = path.join(repoNodeModules, ".bin/panda")
    const oxlintBin = path.join(repoNodeModules, ".bin/oxlint")
    const tscBin = path.join(repoNodeModules, ".bin/tsc")
    const viteBin = path.join(repoNodeModules, ".bin/vite")

    // Write all candidate files into sandbox
    for (const item of prepared) {
      for (const [relPath, content] of item.rendered.files) {
        if (!relPath.startsWith("src/")) continue
        const full = path.join(sandboxDir, relPath)
        mkdirSync(path.dirname(full), { recursive: true })
        writeFileSync(full, content, "utf8")
      }
    }

    // 1. Panda codegen + cssgen
    let pandaOk = false
    let pandaError = ""
    try {
      execFileSync(pandaBin, ["codegen"], { cwd: sandboxDir, stdio: "pipe" })
      execFileSync(pandaBin, ["cssgen", "--outfile", "src/styles/panda.css"], {
        cwd: sandboxDir,
        stdio: "pipe"
      })
      const emittedCss = readFileSync(path.join(sandboxDir, "src/styles/panda.css"), "utf8")
      pandaOk = emittedCss.length > 1000
    } catch (error) {
      pandaError = error instanceof Error ? error.message : String(error)
    }

    // 2. Per-candidate static invariant + oxlint + tsc verification
    const staticPassedCandidates: Array<{
      gap: ComponentGap
      spec: SynthesizedComponentSpec
      rendered: RenderedComponentFiles
      oxlintOk: boolean
      tscOk: boolean
      reasons: string[]
    }> = []

    for (const item of prepared) {
      const reasons: string[] = []
      const compSrc = item.rendered.files.get(item.rendered.componentRelPath) ?? ""
      const storySrc = item.rendered.files.get(item.rendered.storyRelPath) ?? ""

      const inv = checkComponentInvariants(compSrc, storySrc)
      if (!inv.passed) reasons.push(...inv.reasons)
      if (!pandaOk) reasons.push(`Panda cssgen failed: ${pandaError.slice(0, 200)}`)

      let oxlintOk = false
      try {
        execFileSync(
          oxlintBin,
          ["--deny-warnings", item.rendered.componentRelPath, item.rendered.storyRelPath],
          { cwd: sandboxDir, stdio: "pipe" }
        )
        oxlintOk = true
      } catch (error) {
        const stderr =
          error && typeof error === "object" && "stdout" in error
            ? String((error as { stdout?: Buffer | string }).stdout ?? "")
            : ""
        reasons.push(`oxlint failed: ${(stderr || String(error)).slice(0, 240)}`)
      }

      let tscOk = false
      const perTsconfig = path.join(sandboxDir, `tsconfig.${item.spec.id}.json`)
      writeFileSync(
        perTsconfig,
        JSON.stringify(
          {
            extends: "./tsconfig.json",
            include: [
              "src/components/no-inline-style.ts",
              item.rendered.componentRelPath,
              item.rendered.storyRelPath,
              "styled-system/**/*.d.ts"
            ]
          },
          null,
          2
        )
      )
      try {
        execFileSync(tscBin, ["-p", perTsconfig, "--noEmit"], { cwd: sandboxDir, stdio: "pipe" })
        tscOk = true
      } catch (error) {
        const stdout =
          error && typeof error === "object" && "stdout" in error
            ? String((error as { stdout?: Buffer | string }).stdout ?? "")
            : ""
        reasons.push(`tsc --noEmit failed: ${(stdout || String(error)).slice(0, 240)}`)
      }

      staticPassedCandidates.push({
        gap: item.gap,
        spec: item.spec,
        rendered: item.rendered,
        oxlintOk,
        tscOk,
        reasons
      })
    }

    // 3. Real Playwright Chromium mount + interactive + a11y audit for statically valid candidates
    const browserEligible = staticPassedCandidates
      .filter((c) => c.reasons.length === 0)
      .map((c) => ({ spec: c.spec, componentRelPath: c.rendered.componentRelPath }))

    const browserResults = options.skipBrowserCheck
      ? new Map(
          browserEligible.map((c) => [c.spec.id, { passed: true, a11yViolations: 0, reasons: [] }])
        )
      : await runBrowserSandboxCheck(sandboxDir, browserEligible, viteBin)

    const results: SynthesizedComponentResult[] = []

    for (const item of staticPassedCandidates) {
      const browserCheck = browserResults.get(item.spec.id)
      const allReasons = [...item.reasons]
      if (browserCheck && !browserCheck.passed) {
        allReasons.push(...browserCheck.reasons)
      }

      const verified =
        allReasons.length === 0 &&
        pandaOk &&
        item.oxlintOk &&
        item.tscOk &&
        Boolean(browserCheck?.passed)

      const result = SynthesizedComponentResultSchema.parse({
        gapId: item.gap.id,
        componentName: item.spec.componentName,
        kebabId: item.spec.id,
        classification: item.gap.classification,
        status: verified ? "verified" : "failed-partial",
        files: verified ? Array.from(item.rendered.files.keys()) : [item.rendered.specRelPath],
        spec: item.spec,
        verification: {
          pandaCssgen: pandaOk,
          oxlint: item.oxlintOk,
          tsc: item.tscOk,
          storybookPlay: Boolean(browserCheck?.passed),
          a11yViolations: browserCheck?.a11yViolations ?? (verified ? 0 : 1)
        },
        failureReasons: allReasons
      })

      results.push(result)

      if (verified) {
        for (const [relPath, content] of item.rendered.files) {
          verifiedFiles.set(relPath, content)
        }
        const exportEntry = {
          componentName: item.spec.componentName,
          kebabId: item.spec.id,
          recipeName: `${toCamelIdentifier(item.spec.componentName)}Recipe`
        }
        if (item.gap.classification === "reusable-block") {
          verifiedBlockExports.push(exportEntry)
        } else {
          verifiedComponentExports.push(exportEntry)
        }
      } else {
        // Still record the spec metadata for partial-report visibility, never broken source code
        const specContent = item.rendered.files.get(item.rendered.specRelPath)
        if (specContent) {
          verifiedFiles.set(item.rendered.specRelPath, specContent)
        }
      }
    }

    return {
      results,
      verifiedFiles,
      verifiedComponentExports,
      verifiedBlockExports
    }
  } finally {
    rmSync(sandboxDir, { recursive: true, force: true })
  }
}
