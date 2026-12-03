import { DateInput as ArkDateInput } from "@ark-ui/react/date-input"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const dateInputRecipe = sva({
  slots: ["root", "label", "control", "segmentGroup", "segment"],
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
    control: {
      display: "inline-flex",
      alignItems: "center",
      h: "9",
      px: "3",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      _focusWithin: {
        borderColor: "accent.default",
        boxShadow: "0 0 0 1px var(--colors-accent-default)",
      },
    },
    segmentGroup: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.5",
      fontFamily: "mono",
      fontSize: "sm",
      fontVariantNumeric: "tabular-nums",
      color: "fg.strong",
    },
    segment: {
      px: "1",
      py: "0.5",
      borderRadius: "xs",
      outline: "none",
      "&[data-placeholder-shown]": {
        color: "fg.subtle",
      },
      '&[data-type="literal"]': {
        px: "0",
        color: "fg.subtle",
      },
      _focus: {
        bg: "accent.default",
        color: "accent.fg",
      },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(dateInputRecipe)

const Root = withProvider(ArkDateInput.Root, "root")
const Label = withContext(ArkDateInput.Label, "label")
const Control = withContext(ArkDateInput.Control, "control")
const SegmentGroup = withContext(ArkDateInput.SegmentGroup, "segmentGroup")
const Segment = withContext(ArkDateInput.Segment, "segment")

export type DateInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface DateInputProps {
  /** Controlled date value array (Ark UI DateValue[]). */
  value?: ArkDateInput.RootProps["value"]
  /** Initial date value array for uncontrolled usage. */
  defaultValue?: ArkDateInput.RootProps["defaultValue"]
  /** Callback fired when the segmented date value changes. */
  onValueChange?: (value: ArkDateInput.RootProps["value"]) => void
  /** BCP 47 locale controlling segment ordering and formatting. @default "en-US" */
  locale?: string
  /** Optional label displayed above the segmented date input. */
  label?: ReactNode
  /** Disables editing when true. @default false */
  disabled?: boolean
  /** Marks the date input read-only when true. @default false */
  readOnly?: boolean
  /** Form field name for the hidden input. */
  name?: string
}

function DateInputBase({
  value,
  defaultValue,
  onValueChange,
  locale = "en-US",
  label,
  disabled,
  readOnly,
  name,
}: DateInputProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      locale={locale}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <SegmentGroup>
          <ArkDateInput.Context>
            {(api) =>
              api.getSegments().map((segment, index) => <Segment key={index} segment={segment} />)
            }
          </ArkDateInput.Context>
        </SegmentGroup>
      </Control>
      <ArkDateInput.HiddenInput />
    </Root>
  )
}

export const DateInput = Object.assign(DateInputBase, {
  Root,
  Label,
  Control,
  SegmentGroup,
  Segment,
  Context: ArkDateInput.Context,
  SegmentContext: ArkDateInput.SegmentContext,
  HiddenInput: ArkDateInput.HiddenInput,
})
