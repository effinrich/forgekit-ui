import type { ReactNode } from "react"
import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox"
import { Check, Minus } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const checkboxRecipe = sva({
  slots: ["root", "control", "indicator", "label"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2.5",
      cursor: "pointer",
      userSelect: "none",
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      w: "4",
      h: "4",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.canvas",
      color: "accent.fg",
      transitionProperty: "background-color, border-color",
      transitionDuration: "150ms",
      '&[data-state="checked"], &[data-state="indeterminate"]': {
        bg: "accent.default",
        borderColor: "accent.default",
      },
      "&[data-focus]": {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      fontSize: "sm",
      color: "fg.default",
    },
  },
})

const iconSize = css({ w: "3", h: "3" })

const { withProvider, withContext } = createSlotRecipeContext(checkboxRecipe)

const Root = withProvider(ArkCheckbox.Root, "root")
const Control = withContext(ArkCheckbox.Control, "control")
const Indicator = withContext(ArkCheckbox.Indicator, "indicator")
const Label = withContext(ArkCheckbox.Label, "label")

export type CheckboxRootProps = NoInlineStyle<ComponentProps<typeof Root>>
export type CheckboxCheckedState = boolean | "indeterminate"

export interface CheckboxProps {
  /** Visible text or element rendered beside the checkbox control. */
  label?: ReactNode
  /** Alias for `label` when passing JSX children. */
  children?: ReactNode
  /** Controlled checked state. */
  checked?: CheckboxCheckedState
  /** Initial checked state when uncontrolled. */
  defaultChecked?: CheckboxCheckedState
  /** Called when the checked state changes. */
  onCheckedChange?: (checked: CheckboxCheckedState) => void
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the checkbox invalid. */
  invalid?: boolean
  /** Prevents toggling while remaining focusable. */
  readOnly?: boolean
  /** Marks the checkbox required for form validation. */
  required?: boolean
  /** Form field name submitted via the hidden input. */
  name?: string
  /** Form field value submitted when checked. */
  value?: string
  /** Custom DOM id for the checkbox root. */
  id?: string
  /** Additional Panda CSS class name. */
  className?: string
  /** Accessible label when no visible label is rendered. */
  "aria-label"?: string
}

function CheckboxBase({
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
  "aria-label": ariaLabel,
}: CheckboxProps) {
  const content = label ?? children
  return (
    <Root
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (details) => onCheckedChange(details.checked) : undefined}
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
        <Indicator>
          <Check className={iconSize} aria-hidden="true" />
        </Indicator>
        <Indicator indeterminate>
          <Minus className={iconSize} aria-hidden="true" />
        </Indicator>
      </Control>
      {content ? <Label>{content}</Label> : null}
      <ArkCheckbox.HiddenInput />
    </Root>
  )
}

export const Checkbox = Object.assign(CheckboxBase, {
  Root,
  Control,
  Indicator,
  Label,
  HiddenInput: ArkCheckbox.HiddenInput,
})
