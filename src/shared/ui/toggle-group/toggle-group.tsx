import type { ReactNode } from "react"
import { ToggleGroup as ArkToggleGroup } from "@ark-ui/react/toggle-group"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const toggleGroupRecipe = sva({
  slots: ["root", "item"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      p: "0.5",
      gap: "0.5",
    },
    item: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1.5",
      h: "8",
      minW: "8",
      px: "2.5",
      borderRadius: "sm",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      transition: "background-color 140ms ease, color 140ms ease",
      _hover: { bg: "bg.subtle", color: "fg.default" },
      '&[data-state="on"]': {
        bg: "accent.subtle",
        color: "accent.hover",
        fontWeight: "600",
      },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "1px",
      },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(toggleGroupRecipe)

const Root = withProvider(ArkToggleGroup.Root, "root")
const Item = withContext(ArkToggleGroup.Item, "item")

export type ToggleGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ToggleGroupItemOption {
  value: string
  label: ReactNode
  disabled?: boolean
  "aria-label"?: string
}

export interface ToggleGroupProps {
  /** Toggle items rendered inside the group. */
  items: ToggleGroupItemOption[]
  /** Controlled array of active toggle values. */
  value?: string[]
  /** Uncontrolled initial active toggle values. */
  defaultValue?: string[]
  /** Called with the updated array of pressed values. */
  onValueChange?: (value: string[]) => void
  /** Allows pressing more than one item simultaneously. @default false */
  multiple?: boolean
  /** Allows unpressing the last active item. @default true */
  deselectable?: boolean
  /** Disables all items in the group. */
  disabled?: boolean
  /** Additional Panda CSS class name. */
  className?: string
  /** Accessible group label. */
  "aria-label"?: string
}

function ToggleGroupBase({
  items,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  deselectable = true,
  disabled,
  className,
  "aria-label": ariaLabel,
}: ToggleGroupProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      multiple={multiple}
      deselectable={deselectable}
      disabled={disabled}
      className={className}
      aria-label={ariaLabel}
    >
      {items.map((item) => (
        <Item
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          aria-label={item["aria-label"]}
        >
          {item.label}
        </Item>
      ))}
    </Root>
  )
}

export const ToggleGroup = Object.assign(ToggleGroupBase, {
  Root,
  Item,
})
