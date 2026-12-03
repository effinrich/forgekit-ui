import type { ReactNode } from "react"
import { PinInput as ArkPinInput } from "@ark-ui/react/pin-input"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const pinInputRecipe = sva({
  slots: ["root", "label", "control", "input"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: { display: "flex", alignItems: "center", gap: "2" },
    input: {
      w: "10",
      h: "10",
      textAlign: "center",
      fontFamily: "mono",
      fontSize: "md",
      fontWeight: "600",
      color: "fg.strong",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      _focusVisible: { outline: "none", borderColor: "accent.default" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(pinInputRecipe)

const Root = withProvider(ArkPinInput.Root, "root", { forwardProps: ["mask"] })
const Label = withContext(ArkPinInput.Label, "label")
const Control = withContext(ArkPinInput.Control, "control")
const Input = withContext(ArkPinInput.Input, "input")

export type PinInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface PinInputProps {
  /** Number of PIN/OTP character slots to render. @default 6 */
  length?: number
  /** Visible label rendered above the PIN slots. */
  label?: ReactNode
  /** Controlled array of digit strings. */
  value?: string[]
  /** Uncontrolled initial array of digit strings. */
  defaultValue?: string[]
  /** Called on every slot change with the character array and joined string. */
  onValueChange?: (value: string[], valueAsString: string) => void
  /** Called once all slots are filled. */
  onValueComplete?: (valueAsString: string) => void
  /** Masks entered characters like a password field. */
  mask?: boolean
  /** Enables SMS/OTP autocomplete hints. @default true */
  otp?: boolean
  /** Placeholder character inside empty slots. @default "•" */
  placeholder?: string
  /** Disables user input. */
  disabled?: boolean
  /** Marks the PIN input invalid. */
  invalid?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function PinInputBase({
  length = 6,
  label,
  value,
  defaultValue,
  onValueChange,
  onValueComplete,
  mask,
  otp = true,
  placeholder = "•",
  disabled,
  invalid,
  name,
  className,
}: PinInputProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange ? (details) => onValueChange(details.value, details.valueAsString) : undefined
      }
      onValueComplete={
        onValueComplete ? (details) => onValueComplete(details.valueAsString) : undefined
      }
      mask={mask}
      otp={otp}
      placeholder={placeholder}
      disabled={disabled}
      invalid={invalid}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        {Array.from({ length }, (_, index) => (
          <Input key={index} index={index} />
        ))}
      </Control>
      <ArkPinInput.HiddenInput />
    </Root>
  )
}

export const PinInput = Object.assign(PinInputBase, {
  Root,
  Label,
  Control,
  Input,
  HiddenInput: ArkPinInput.HiddenInput,
})
