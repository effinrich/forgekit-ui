import { Fragment, type ReactNode } from "react"
import { Menu as ArkMenu } from "@ark-ui/react/menu"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const menuRecipe = sva({
  slots: ["trigger", "positioner", "content", "item", "itemGroup", "itemGroupLabel", "separator"],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      px: "3",
      py: "1.5",
      fontSize: "xs",
      fontWeight: "600",
      borderRadius: "md",
      bg: "bg.panel",
      color: "fg.default",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
    positioner: { zIndex: 50 },
    content: {
      minW: "180px",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "1",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      color: "fg.default",
      cursor: "pointer",
      "&[data-highlighted]": { bg: "bg.subtle", color: "accent.hover" },
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    itemGroup: { display: "flex", flexDirection: "column", gap: "0.5" },
    itemGroupLabel: {
      px: "2.5",
      py: "1",
      fontSize: "2xs",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "fg.muted",
    },
    separator: {
      my: "1",
      borderWidth: "0",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default",
    },
  },
})

const shortcutStyle = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.subtle" })

const { withRootProvider, withContext } = createSlotRecipeContext(menuRecipe)

const Root = withRootProvider(ArkMenu.Root)
const Trigger = withContext(ArkMenu.Trigger, "trigger")
const Positioner = withContext(ArkMenu.Positioner, "positioner")
const Content = withContext(ArkMenu.Content, "content")
const Item = withContext(ArkMenu.Item, "item")
const ItemGroup = withContext(ArkMenu.ItemGroup, "itemGroup")
const ItemGroupLabel = withContext(ArkMenu.ItemGroupLabel, "itemGroupLabel")
const Separator = withContext(ArkMenu.Separator, "separator")

export type MenuRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface MenuItemOption {
  value: string
  label: ReactNode
  shortcut?: string
  disabled?: boolean
  separatorBefore?: boolean
  onSelect?: () => void
}

export interface MenuProps {
  /** Trigger button label or node. */
  trigger: ReactNode
  /** Menu items rendered inside the dropdown content. */
  items: MenuItemOption[]
  /** Called with the selected item's `value`. */
  onSelect?: (value: string) => void
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
}

function MenuBase({ trigger, items, onSelect, open, defaultOpen, onOpenChange }: MenuProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
      onSelect={(details) => {
        onSelect?.(details.value)
        items.find((item) => item.value === details.value)?.onSelect?.()
      }}
    >
      <Trigger>{trigger}</Trigger>
      <Positioner>
        <Content>
          {items.map((item) => (
            <Fragment key={item.value}>
              {item.separatorBefore ? <Separator /> : null}
              <Item value={item.value} disabled={item.disabled}>
                <span>{item.label}</span>
                {item.shortcut ? <span className={shortcutStyle}>{item.shortcut}</span> : null}
              </Item>
            </Fragment>
          ))}
        </Content>
      </Positioner>
    </Root>
  )
}

export const Menu = Object.assign(MenuBase, {
  Root,
  Trigger,
  Positioner,
  Content,
  Item,
  ItemGroup,
  ItemGroupLabel,
  Separator,
})
