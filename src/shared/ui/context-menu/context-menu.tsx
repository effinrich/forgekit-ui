import { Fragment, type ReactNode } from "react"
import { Menu as ArkMenu } from "@ark-ui/react/menu"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const contextMenuRecipe = sva({
  slots: [
    "contextTrigger",
    "positioner",
    "content",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "checkboxItem",
    "radioItem",
    "itemIndicator",
    "itemText",
    "separator",
  ],
  base: {
    contextTrigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minH: "20",
      px: "4",
      py: "4",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "dashed",
      borderColor: "border.strong",
      bg: "bg.canvas",
      color: "fg.muted",
      fontSize: "xs",
      userSelect: "none",
      cursor: "context-menu",
    },
    positioner: { zIndex: 55 },
    content: {
      minW: "200px",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      boxShadow: "elevated",
      p: "1",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    itemGroup: { py: "0.5" },
    itemGroupLabel: {
      px: "2.5",
      py: "1",
      fontFamily: "mono",
      fontSize: "2xs",
      fontWeight: "600",
      color: "fg.muted",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      color: "fg.default",
      cursor: "pointer",
      "&[data-highlighted]": { bg: "bg.subtle", color: "accent.hover" },
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    checkboxItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      color: "fg.default",
      cursor: "pointer",
      "&[data-highlighted]": { bg: "bg.subtle", color: "accent.hover" },
    },
    radioItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      color: "fg.default",
      cursor: "pointer",
      "&[data-highlighted]": { bg: "bg.subtle", color: "accent.hover" },
    },
    itemIndicator: {
      color: "accent.default",
      display: "inline-flex",
      alignItems: "center",
    },
    itemText: { fontWeight: "500" },
    separator: {
      my: "1",
      borderColor: "border.default",
    },
  },
})

const shortcutStyle = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.subtle" })

const { withRootProvider, withContext } = createSlotRecipeContext(contextMenuRecipe)

const Root = withRootProvider(ArkMenu.Root)
const ContextTrigger = withContext(ArkMenu.ContextTrigger, "contextTrigger")
const Positioner = withContext(ArkMenu.Positioner, "positioner")
const Content = withContext(ArkMenu.Content, "content")
const ItemGroup = withContext(ArkMenu.ItemGroup, "itemGroup")
const ItemGroupLabel = withContext(ArkMenu.ItemGroupLabel, "itemGroupLabel")
const Item = withContext(ArkMenu.Item, "item")
const CheckboxItem = withContext(ArkMenu.CheckboxItem, "checkboxItem")
const RadioItemGroup = ArkMenu.RadioItemGroup
const RadioItem = withContext(ArkMenu.RadioItem, "radioItem")
const ItemIndicator = withContext(ArkMenu.ItemIndicator, "itemIndicator")
const ItemText = withContext(ArkMenu.ItemText, "itemText")
const Separator = withContext(ArkMenu.Separator, "separator")

export type ContextMenuRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ContextMenuItemOption {
  value: string
  label: ReactNode
  shortcut?: string
  disabled?: boolean
  separatorBefore?: boolean
  onSelect?: () => void
}

export interface ContextMenuProps {
  /** Right-click target surface content. */
  children: ReactNode
  /** Menu items displayed at the pointer coordinates on right-click. */
  items: ContextMenuItemOption[]
  /** Called with the selected item's `value`. */
  onSelect?: (value: string) => void
}

function ContextMenuBase({ children, items, onSelect }: ContextMenuProps) {
  return (
    <Root
      onSelect={(details) => {
        onSelect?.(details.value)
        items.find((item) => item.value === details.value)?.onSelect?.()
      }}
    >
      <ContextTrigger>{children}</ContextTrigger>
      <Positioner>
        <Content>
          {items.map((item) => (
            <Fragment key={item.value}>
              {item.separatorBefore ? <Separator /> : null}
              <Item value={item.value} disabled={item.disabled}>
                <ItemText>{item.label}</ItemText>
                {item.shortcut ? <span className={shortcutStyle}>{item.shortcut}</span> : null}
              </Item>
            </Fragment>
          ))}
        </Content>
      </Positioner>
    </Root>
  )
}

export const ContextMenu = Object.assign(ContextMenuBase, {
  Root,
  ContextTrigger,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Item,
  CheckboxItem,
  RadioItemGroup,
  RadioItem,
  ItemIndicator,
  ItemText,
  Separator,
})
