import type { ChangeEventHandler, ReactNode } from "react"
import { Field as ArkField } from "@ark-ui/react/field"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const fieldRecipe = sva({
  slots: ["root", "label", "input", "textarea", "helperText", "errorText"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "100%",
    },
    label: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.default",
    },
    input: {
      width: "100%",
      h: "9",
      px: "3",
      fontSize: "sm",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      _focusVisible: { outline: "none", borderColor: "accent.default" },
      "&[data-invalid]": { borderColor: "danger.default" },
    },
    textarea: {
      width: "100%",
      minH: "20",
      p: "3",
      fontSize: "sm",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      resize: "vertical",
      _focusVisible: { outline: "none", borderColor: "accent.default" },
      "&[data-invalid]": { borderColor: "danger.default" },
    },
    helperText: {
      fontSize: "xs",
      color: "fg.muted",
    },
    errorText: {
      fontSize: "xs",
      color: "danger.fg",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(fieldRecipe)

const Root = withProvider(ArkField.Root, "root")
const Label = withContext(ArkField.Label, "label")
const FieldInput = withContext(ArkField.Input, "input")
const FieldTextarea = withContext(ArkField.Textarea, "textarea")
const HelperText = withContext(ArkField.HelperText, "helperText")
const ErrorText = withContext(ArkField.ErrorText, "errorText")

export type FieldRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface FieldProps {
  /** Field label rendered above the control. */
  label?: ReactNode
  /** Supporting hint shown below the control. */
  helperText?: ReactNode
  /** Validation error message; automatically marks the field invalid when set. */
  errorText?: ReactNode
  /** Marks the field invalid even without `errorText`. */
  invalid?: boolean
  /** Marks the field required. */
  required?: boolean
  /** Disables the field and its nested input. */
  disabled?: boolean
  /** Makes the field read-only. */
  readOnly?: boolean
  /** Input placeholder when using the built-in input slot. */
  placeholder?: string
  /** Controlled input value when using the built-in input slot. */
  value?: string
  /** Uncontrolled default value when using the built-in input slot. */
  defaultValue?: string
  /** Change handler for the built-in input slot. */
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Native input type (`text`, `email`, `password`, etc.). @default "text" */
  type?: string
  /** Form field name. */
  name?: string
  /** Custom DOM id linking label and input. */
  id?: string
  /** Custom form control rendered in place of the default `<Field.Input />`. */
  children?: ReactNode
  /** Additional Panda CSS class name. */
  className?: string
}

function FieldBase({
  label,
  helperText,
  errorText,
  invalid,
  required,
  disabled,
  readOnly,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = "text",
  name,
  id,
  children,
  className,
}: FieldProps) {
  const isInvalid = Boolean(invalid || errorText)
  return (
    <Root
      id={id}
      invalid={isInvalid}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      {children ?? (
        <FieldInput
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
        />
      )}
      {helperText ? <HelperText>{helperText}</HelperText> : null}
      {errorText ? <ErrorText>{errorText}</ErrorText> : null}
    </Root>
  )
}

export const Field = Object.assign(FieldBase, {
  Root,
  Label,
  Input: FieldInput,
  Textarea: FieldTextarea,
  HelperText,
  ErrorText,
})
