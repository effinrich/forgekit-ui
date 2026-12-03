import { Clipboard as ArkClipboard } from "@ark-ui/react/clipboard"
import { Check, Copy } from "lucide-react"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const clipboardRecipe = sva({
  slots: ["root", "label", "control", "input", "trigger", "indicator"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: { display: "flex", alignItems: "center", gap: "1.5" },
    input: {
      flex: "1",
      h: "9",
      px: "3",
      fontFamily: "mono",
      fontSize: "xs",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1.5",
      h: "9",
      px: "3",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      whiteSpace: "nowrap",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
      _focusVisible: { outline: "2px solid", outlineColor: "accent.default", outlineOffset: "2px" },
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(clipboardRecipe)

const Root = withProvider(ArkClipboard.Root, "root")
const Label = withContext(ArkClipboard.Label, "label")
const Control = withContext(ArkClipboard.Control, "control")
const Input = withContext(ArkClipboard.Input, "input")
const Trigger = withContext(ArkClipboard.Trigger, "trigger")
const Indicator = withContext(ArkClipboard.Indicator, "indicator")

export type ClipboardRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ClipboardProps {
  /** Controlled text value to copy to the clipboard. */
  value?: string
  /** Uncontrolled initial value to copy. */
  defaultValue?: string
  /** Optional label rendered above the control. */
  label?: ReactNode
  /** Button label before copying. @default "Copy" */
  copyLabel?: ReactNode
  /** Button label shown while copied state is active. @default "Copied" */
  copiedLabel?: ReactNode
  /** Duration in milliseconds before the copied state resets. @default 3000 */
  timeout?: number
  /** Whether to show the read-only input field alongside the trigger button. @default true */
  showInput?: boolean
  /** Callback fired when copy status changes. */
  onStatusChange?: (copied: boolean) => void
}

function ClipboardBase({
  value,
  defaultValue,
  label,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  timeout = 3000,
  showInput = true,
  onStatusChange,
}: ClipboardProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      timeout={timeout}
      onStatusChange={onStatusChange ? (details) => onStatusChange(details.copied) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        {showInput ? <Input /> : null}
        <Trigger>
          <Indicator
            copied={
              <>
                <Check size={14} aria-hidden="true" />
                {copiedLabel}
              </>
            }
          >
            <Copy size={14} aria-hidden="true" />
            {copyLabel}
          </Indicator>
        </Trigger>
      </Control>
    </Root>
  )
}

export const Clipboard = Object.assign(ClipboardBase, {
  Root,
  Label,
  Control,
  Input,
  Trigger,
  Indicator,
})
