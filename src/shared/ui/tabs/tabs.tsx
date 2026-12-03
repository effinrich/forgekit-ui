import type { ReactNode } from "react"
import { Tabs as ArkTabs } from "@ark-ui/react/tabs"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tabsRecipe = sva({
  slots: ["root", "list", "trigger", "content", "indicator"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "3", width: "100%" },
    list: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "1",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
    },
    trigger: {
      px: "3",
      py: "2",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      borderBottomWidth: "2px",
      borderBottomStyle: "solid",
      borderBottomColor: "transparent",
      cursor: "pointer",
      _hover: { color: "fg.default" },
      "&[data-selected]": {
        color: "accent.hover",
        borderBottomColor: "accent.default",
      },
      "&[data-disabled]": { opacity: 0.45, cursor: "not-allowed" },
    },
    content: {
      fontSize: "sm",
      color: "fg.default",
      p: "3",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
    },
    indicator: {
      bg: "accent.default",
      height: "2px",
      bottom: "0",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(tabsRecipe)

const Root = withProvider(ArkTabs.Root, "root")
const List = withContext(ArkTabs.List, "list")
const Trigger = withContext(ArkTabs.Trigger, "trigger")
const Content = withContext(ArkTabs.Content, "content")
const Indicator = withContext(ArkTabs.Indicator, "indicator")

export type TabsRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TabItemOption {
  value: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  /** Tab definitions containing trigger labels and panel contents. */
  items: TabItemOption[]
  /** Controlled active tab value. */
  value?: string
  /** Uncontrolled initial active tab value; defaults to the first item. */
  defaultValue?: string
  /** Called when the active tab changes. */
  onValueChange?: (value: string) => void
  /** Tab list orientation. @default "horizontal" */
  orientation?: "horizontal" | "vertical"
  /** Additional Panda CSS class name. */
  className?: string
}

function TabsBase({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  className,
}: TabsProps) {
  const initial = defaultValue ?? items[0]?.value
  return (
    <Root
      value={value}
      defaultValue={value === undefined ? initial : undefined}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      orientation={orientation}
      className={className}
    >
      <List>
        {items.map((item) => (
          <Trigger key={item.value} value={item.value} disabled={item.disabled}>
            {item.label}
          </Trigger>
        ))}
        <Indicator />
      </List>
      {items.map((item) => (
        <Content key={item.value} value={item.value}>
          {item.content}
        </Content>
      ))}
    </Root>
  )
}

export const Tabs = Object.assign(TabsBase, {
  Root,
  List,
  Trigger,
  Content,
  Indicator,
})
