import type { ReactNode } from "react"
import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const segmentGroupRecipe = sva({
  slots: ["root", "label", "indicator", "item", "itemText", "itemControl"],
  base: {
    root: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      p: "1",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      gap: "1",
    },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.muted", mr: "2" },
    indicator: {
      bg: "bg.subtle",
      borderRadius: "sm",
      zIndex: 0,
    },
    item: {
      position: "relative",
      zIndex: 1,
      px: "3",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
      cursor: "pointer",
      '&[data-state="checked"]': {
        bg: "accent.subtle",
        color: "accent.hover",
      },
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    itemText: { userSelect: "none" },
    itemControl: { display: "none" },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(segmentGroupRecipe)

const Root = withProvider(ArkSegmentGroup.Root, "root")
const Label = withContext(ArkSegmentGroup.Label, "label")
const Indicator = withContext(ArkSegmentGroup.Indicator, "indicator")
const Item = withContext(ArkSegmentGroup.Item, "item")
const ItemText = withContext(ArkSegmentGroup.ItemText, "itemText")
const ItemControl = withContext(ArkSegmentGroup.ItemControl, "itemControl")

export type SegmentGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SegmentGroupOption {
  value: string
  label: ReactNode
  disabled?: boolean
}

export interface SegmentGroupProps {
  /** Segmented control options. */
  options: SegmentGroupOption[]
  /** Optional group label displayed before the segments. */
  label?: ReactNode
  /** Controlled active segment value. */
  value?: string
  /** Uncontrolled initial active segment value. */
  defaultValue?: string
  /** Called with the newly selected segment value. */
  onValueChange?: (value: string) => void
  /** Disables all segments. */
  disabled?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function SegmentGroupBase({
  options,
  label,
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  className,
}: SegmentGroupProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (details) => onValueChange(details.value ?? "") : undefined}
      disabled={disabled}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Indicator />
      {options.map((option) => (
        <Item key={option.value} value={option.value} disabled={option.disabled}>
          <ItemText>{option.label}</ItemText>
          <ItemControl />
          <ArkSegmentGroup.ItemHiddenInput />
        </Item>
      ))}
    </Root>
  )
}

export const SegmentGroup = Object.assign(SegmentGroupBase, {
  Root,
  Label,
  Indicator,
  Item,
  ItemText,
  ItemControl,
  ItemHiddenInput: ArkSegmentGroup.ItemHiddenInput,
})
