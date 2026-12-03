import type { ReactNode } from "react"
import { Fieldset as ArkFieldset } from "@ark-ui/react/fieldset"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const fieldsetRecipe = sva({
  slots: ["root", "legend", "helperText", "errorText"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "3",
      p: "4",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      bg: "bg.panel",
      width: "100%",
    },
    legend: {
      fontFamily: "heading",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
      px: "1",
    },
    helperText: {
      fontSize: "xs",
      color: "fg.muted",
    },
    errorText: {
      fontSize: "xs",
      color: "danger.fg",
      fontWeight: "500",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(fieldsetRecipe)

const Root = withProvider(ArkFieldset.Root, "root")
const Legend = withContext(ArkFieldset.Legend, "legend")
const HelperText = withContext(ArkFieldset.HelperText, "helperText")
const ErrorText = withContext(ArkFieldset.ErrorText, "errorText")

export type FieldsetRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface FieldsetProps {
  /** Group legend heading rendered inside the fieldset border. */
  legend?: ReactNode
  /** Supporting description shown below the legend. */
  helperText?: ReactNode
  /** Validation error displayed when the fieldset is invalid. */
  errorText?: ReactNode
  /** Marks all grouped controls invalid. */
  invalid?: boolean
  /** Disables all grouped controls. */
  disabled?: boolean
  /** Nested form fields and controls. */
  children?: ReactNode
  /** Additional Panda CSS class name. */
  className?: string
}

function FieldsetBase({
  legend,
  helperText,
  errorText,
  invalid,
  disabled,
  children,
  className,
}: FieldsetProps) {
  return (
    <Root invalid={Boolean(invalid || errorText)} disabled={disabled} className={className}>
      {legend ? <Legend>{legend}</Legend> : null}
      {helperText ? <HelperText>{helperText}</HelperText> : null}
      {children}
      {errorText ? <ErrorText>{errorText}</ErrorText> : null}
    </Root>
  )
}

export const Fieldset = Object.assign(FieldsetBase, {
  Root,
  Legend,
  HelperText,
  ErrorText,
})
