import type { ReactNode } from "react"
import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const radioGroupRecipe = sva({
  slots: ["root", "label", "item", "itemText", "itemControl"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "2.5",
      '&[data-orientation="horizontal"]': { flexDirection: "row", gap: "4" },
    },
    label: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
    },
    item: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      cursor: "pointer",
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    itemControl: {
      w: "4",
      h: "4",
      borderRadius: "full",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.canvas",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "150ms",
      '&[data-state="checked"]': {
        borderColor: "accent.default",
        borderWidth: "5px",
      },
    },
    itemText: {
      fontSize: "sm",
      color: "fg.default",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(radioGroupRecipe)

const Root = withProvider(ArkRadioGroup.Root, "root")
const Label = withContext(ArkRadioGroup.Label, "label")
const Item = withContext(ArkRadioGroup.Item, "item")
const ItemText = withContext(ArkRadioGroup.ItemText, "itemText")
const ItemControl = withContext(ArkRadioGroup.ItemControl, "itemControl")

export type RadioGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface RadioGroupOption {
  value: string
  label: ReactNode
  disabled?: boolean
}

export interface RadioGroupProps {
  /** Radio choices rendered in order. */
  options: RadioGroupOption[]
  /** Group label rendered above the radio items. */
  label?: ReactNode
  /** Controlled selected value. */
  value?: string
  /** Uncontrolled initial selected value. */
  defaultValue?: string
  /** Called when the selected radio value changes. */
  onValueChange?: (value: string) => void
  /** Layout direction of the radio items. @default "vertical" */
  orientation?: "horizontal" | "vertical"
  /** Disables all items in the group. */
  disabled?: boolean
  /** Prevents changes while remaining focusable. */
  readOnly?: boolean
  /** Form field name shared across hidden inputs. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function RadioGroupBase({
  options,
  label,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  disabled,
  readOnly,
  name,
  className,
}: RadioGroupProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (details) => onValueChange(details.value ?? "") : undefined}
      orientation={orientation}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      {options.map((option) => (
        <Item key={option.value} value={option.value} disabled={option.disabled}>
          <ItemControl />
          <ItemText>{option.label}</ItemText>
          <ArkRadioGroup.ItemHiddenInput />
        </Item>
      ))}
    </Root>
  )
}

export const RadioGroup = Object.assign(RadioGroupBase, {
  Root,
  Label,
  Item,
  ItemText,
  ItemControl,
  ItemHiddenInput: ArkRadioGroup.ItemHiddenInput,
})
