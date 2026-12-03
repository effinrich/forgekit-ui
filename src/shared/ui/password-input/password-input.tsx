import type { ChangeEventHandler, ReactNode } from "react"
import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input"
import { Eye, EyeOff } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const passwordInputRecipe = sva({
  slots: ["root", "label", "control", "input", "visibilityTrigger", "indicator"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      bg: "bg.canvas",
      _focusWithin: { borderColor: "accent.default" },
    },
    input: {
      flex: "1",
      h: "9",
      px: "3",
      pr: "9",
      fontSize: "sm",
      color: "fg.default",
      bg: "transparent",
      border: "none",
      _focusVisible: { outline: "none" },
      _placeholder: { color: "fg.subtle" },
    },
    visibilityTrigger: {
      position: "absolute",
      right: "1.5",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "7",
      w: "7",
      borderRadius: "sm",
      bg: "transparent",
      border: "none",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(passwordInputRecipe)

const Root = withProvider(ArkPasswordInput.Root, "root")
const Label = withContext(ArkPasswordInput.Label, "label")
const Control = withContext(ArkPasswordInput.Control, "control")
const Input = withContext(ArkPasswordInput.Input, "input")
const VisibilityTrigger = withContext(ArkPasswordInput.VisibilityTrigger, "visibilityTrigger")
const Indicator = withContext(ArkPasswordInput.Indicator, "indicator")

export type PasswordInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface PasswordInputProps {
  /** Label rendered above the password field. */
  label?: ReactNode
  /** Input placeholder text. @default "Enter password" */
  placeholder?: string
  /** Controlled input value. */
  value?: string
  /** Uncontrolled default value. */
  defaultValue?: string
  /** Input change handler. */
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Native autocomplete hint (`current-password` | `new-password`). */
  autoComplete?: "current-password" | "new-password"
  /** Disables user input. */
  disabled?: boolean
  /** Marks the field invalid. */
  invalid?: boolean
  /** Marks the field required. */
  required?: boolean
  /** Form field name. */
  name?: string
  /** Custom DOM id. */
  id?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function PasswordInputBase({
  label,
  placeholder = "Enter password",
  value,
  defaultValue,
  onChange,
  autoComplete,
  disabled,
  invalid,
  required,
  name,
  id,
  className,
}: PasswordInputProps) {
  return (
    <Root
      id={id}
      autoComplete={autoComplete}
      disabled={disabled}
      invalid={invalid}
      required={required}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Input
          name={name}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
        />
        <VisibilityTrigger aria-label="Toggle password visibility">
          <Indicator fallback={<EyeOff className={iconSm} aria-hidden="true" />}>
            <Eye className={iconSm} aria-hidden="true" />
          </Indicator>
        </VisibilityTrigger>
      </Control>
    </Root>
  )
}

export const PasswordInput = Object.assign(PasswordInputBase, {
  Root,
  Label,
  Control,
  Input,
  VisibilityTrigger,
  Indicator,
})
