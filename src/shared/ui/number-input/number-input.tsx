import type { ReactNode } from "react"
import { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input"
import { ChevronDown, ChevronUp } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const numberInputRecipe = sva({
  slots: ["root", "label", "control", "input", "incrementTrigger", "decrementTrigger"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: {
      display: "grid",
      gridTemplateColumns: "1fr auto",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      overflow: "hidden",
      bg: "bg.canvas",
    },
    input: {
      h: "9",
      px: "3",
      fontFamily: "mono",
      fontSize: "sm",
      color: "fg.default",
      bg: "transparent",
      border: "none",
      _focusVisible: { outline: "none" },
    },
    incrementTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: "2.5",
      bg: "bg.panel",
      color: "fg.muted",
      borderLeftWidth: "1px",
      borderLeftStyle: "solid",
      borderLeftColor: "border.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "accent.hover" },
    },
    decrementTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: "2.5",
      bg: "bg.panel",
      color: "fg.muted",
      borderLeftWidth: "1px",
      borderLeftStyle: "solid",
      borderLeftColor: "border.default",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "accent.hover" },
    },
  },
})

const stepperStack = css({
  display: "grid",
  gridTemplateRows: "1fr 1fr",
})
const iconXs = css({ w: "3", h: "3" })

const { withProvider, withContext } = createSlotRecipeContext(numberInputRecipe)

const Root = withProvider(ArkNumberInput.Root, "root")
const Label = withContext(ArkNumberInput.Label, "label")
const Control = withContext(ArkNumberInput.Control, "control")
const Input = withContext(ArkNumberInput.Input, "input")
const IncrementTrigger = withContext(ArkNumberInput.IncrementTrigger, "incrementTrigger")
const DecrementTrigger = withContext(ArkNumberInput.DecrementTrigger, "decrementTrigger")

export type NumberInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface NumberInputProps {
  /** Label rendered above the numeric control. */
  label?: ReactNode
  /** Controlled string representation of the numeric value. */
  value?: string
  /** Uncontrolled initial numeric string value. */
  defaultValue?: string
  /** Called with formatted string and numeric value. */
  onValueChange?: (value: string, valueAsNumber: number) => void
  /** Minimum allowed value. */
  min?: number
  /** Maximum allowed value. */
  max?: number
  /** Increment/decrement step size. @default 1 */
  step?: number
  /** Input placeholder text. */
  placeholder?: string
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the control invalid. */
  invalid?: boolean
  /** Prevents editing while remaining focusable. */
  readOnly?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function NumberInputBase({
  label,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step = 1,
  placeholder,
  disabled,
  invalid,
  readOnly,
  name,
  className,
}: NumberInputProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value, details.valueAsNumber) : undefined
      }
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      invalid={invalid}
      readOnly={readOnly}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Input placeholder={placeholder} />
        <div className={stepperStack}>
          <IncrementTrigger aria-label="Increase value">
            <ChevronUp className={iconXs} aria-hidden="true" />
          </IncrementTrigger>
          <DecrementTrigger aria-label="Decrease value">
            <ChevronDown className={iconXs} aria-hidden="true" />
          </DecrementTrigger>
        </div>
      </Control>
    </Root>
  )
}

export const NumberInput = Object.assign(NumberInputBase, {
  Root,
  Label,
  Control,
  Input,
  IncrementTrigger,
  DecrementTrigger,
})
