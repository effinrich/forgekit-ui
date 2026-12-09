import type { ReactNode } from "react"
import { Switch as ArkSwitch } from "@ark-ui/react/switch"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const switchRecipe = sva({
  slots: ["root", "control", "thumb", "label"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2.5",
      cursor: "pointer",
      userSelect: "none",
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" }
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      w: "10",
      h: "5",
      p: "0.5",
      borderRadius: "full",
      bg: "bg.muted",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      transitionProperty: "background-color, border-color",
      transitionDuration: "150ms",
      '&[data-state="checked"]': {
        bg: "accent.default",
        borderColor: "accent.default"
      }
    },
    thumb: {
      w: "3.5",
      h: "3.5",
      borderRadius: "full",
      bg: "fg.strong",
      transitionProperty: "transform",
      transitionDuration: "150ms",
      '&[data-state="checked"]': {
        transform: "translateX(18px)",
        bg: "accent.fg"
      }
    },
    label: {
      fontSize: "sm",
      color: "fg.default"
    }
  }
})

const { withProvider, withContext } = createSlotRecipeContext(switchRecipe)

const Root = withProvider(ArkSwitch.Root, "root")
const Control = withContext(ArkSwitch.Control, "control")
const Thumb = withContext(ArkSwitch.Thumb, "thumb")
const Label = withContext(ArkSwitch.Label, "label")

export type SwitchRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SwitchProps {
  /** Visible label displayed beside the switch track. */
  label?: ReactNode
  /** Alias for `label` when passing JSX children. */
  children?: ReactNode
  /** Controlled checked state. */
  checked?: boolean
  /** Initial checked state when uncontrolled. */
  defaultChecked?: boolean
  /** Called with the new boolean checked state. */
  onCheckedChange?: (checked: boolean) => void
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the switch invalid. */
  invalid?: boolean
  /** Prevents toggling while remaining focusable. */
  readOnly?: boolean
  /** Marks the switch required for form submission. */
  required?: boolean
  /** Form field name submitted via the hidden input. */
  name?: string
  /** Form field value submitted when enabled. */
  value?: string
  /** Custom DOM id. */
  id?: string
  /** Additional Panda CSS class name. */
  className?: string
  /** Accessible label when no visible label is rendered. */
  "aria-label"?: string
}

function SwitchBase({
  label,
  children,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  invalid,
  readOnly,
  required,
  name,
  value,
  id,
  className,
  "aria-label": ariaLabel
}: SwitchProps) {
  const content = label ?? children
  return (
    <Root
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={
        onCheckedChange
          ? (details) => onCheckedChange(details.checked satisfies boolean)
          : undefined
      }
      disabled={disabled}
      invalid={invalid}
      readOnly={readOnly}
      required={required}
      name={name}
      value={value}
      className={className}
      aria-label={ariaLabel}
    >
      <Control>
        <Thumb />
      </Control>
      {content ? <Label>{content}</Label> : null}
      <ArkSwitch.HiddenInput />
    </Root>
  )
}

export const Switch = Object.assign(SwitchBase, {
  Root,
  Control,
  Thumb,
  Label,
  HiddenInput: ArkSwitch.HiddenInput
})
