import { Editable as ArkEditable } from "@ark-ui/react/editable"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const editableRecipe = sva({
  slots: [
    "root",
    "label",
    "area",
    "preview",
    "input",
    "control",
    "editTrigger",
    "submitTrigger",
    "cancelTrigger",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    area: {
      display: "flex",
      alignItems: "center",
      minH: "9",
      px: "2.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      _focusWithin: { borderColor: "accent.default" },
    },
    preview: {
      fontSize: "sm",
      color: "fg.strong",
      width: "100%",
      cursor: "text",
    },
    input: {
      fontSize: "sm",
      color: "fg.strong",
      bg: "transparent",
      border: "none",
      width: "100%",
      _focusVisible: { outline: "none" },
    },
    control: {
      display: "flex",
      alignItems: "center",
      gap: "2",
    },
    editTrigger: {
      px: "2.5",
      py: "1",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.default",
      fontSize: "xs",
      fontWeight: "500",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
    },
    submitTrigger: {
      px: "2.5",
      py: "1",
      borderRadius: "sm",
      border: "none",
      bg: "accent.default",
      color: "accent.fg",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "accent.hover" },
    },
    cancelTrigger: {
      px: "2.5",
      py: "1",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.muted",
      fontSize: "xs",
      fontWeight: "500",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.default" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(editableRecipe)

const Root = withProvider(ArkEditable.Root, "root")
const Label = withContext(ArkEditable.Label, "label")
const Area = withContext(ArkEditable.Area, "area")
const Preview = withContext(ArkEditable.Preview, "preview")
const Input = withContext(ArkEditable.Input, "input")
const Control = withContext(ArkEditable.Control, "control")
const EditTrigger = withContext(ArkEditable.EditTrigger, "editTrigger")
const SubmitTrigger = withContext(ArkEditable.SubmitTrigger, "submitTrigger")
const CancelTrigger = withContext(ArkEditable.CancelTrigger, "cancelTrigger")

export type EditableRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface EditableProps {
  /** Controlled text value. */
  value?: string
  /** Initial text value for uncontrolled usage. */
  defaultValue?: string
  /** Callback fired as the user types. */
  onValueChange?: (value: string) => void
  /** Callback fired when edits are submitted. */
  onValueCommit?: (value: string) => void
  /** Optional label above the inline-editable field. */
  label?: ReactNode
  /** Placeholder text when value is empty. */
  placeholder?: string
  /** Edit button label. @default "Edit" */
  editLabel?: ReactNode
  /** Save button label. @default "Save" */
  submitLabel?: ReactNode
  /** Cancel button label. @default "Cancel" */
  cancelLabel?: ReactNode
  /** Disables editing when true. @default false */
  disabled?: boolean
  /** Prevents changes when true. @default false */
  readOnly?: boolean
}

function EditableBase({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  label,
  placeholder,
  editLabel = "Edit",
  submitLabel = "Save",
  cancelLabel = "Cancel",
  disabled,
  readOnly,
}: EditableProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      onValueCommit={onValueCommit ? (details) => onValueCommit(details.value) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Area>
        <Input />
        <Preview />
      </Area>
      <ArkEditable.Context>
        {(api) => (
          <Control>
            {api.editing ? (
              <>
                <SubmitTrigger>{submitLabel}</SubmitTrigger>
                <CancelTrigger>{cancelLabel}</CancelTrigger>
              </>
            ) : (
              <EditTrigger>{editLabel}</EditTrigger>
            )}
          </Control>
        )}
      </ArkEditable.Context>
    </Root>
  )
}

export const Editable = Object.assign(EditableBase, {
  Root,
  Label,
  Area,
  Preview,
  Input,
  Control,
  EditTrigger,
  SubmitTrigger,
  CancelTrigger,
  Context: ArkEditable.Context,
})
