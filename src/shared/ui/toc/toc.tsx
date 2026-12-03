import type { ReactNode } from "react"
import { Toc as ArkToc } from "@ark-ui/react/toc"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tocRecipe = sva({
  slots: ["root", "nav", "title", "list", "item", "link", "indicator"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%",
    },
    nav: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "2",
    },
    title: {
      fontFamily: "mono",
      fontSize: "2xs",
      fontWeight: "600",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "fg.subtle",
      margin: "0",
    },
    list: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      listStyle: "none",
      margin: "0",
      padding: "0",
      borderLeftWidth: "1px",
      borderLeftStyle: "solid",
      borderLeftColor: "border.default",
    },
    item: {
      display: "block",
      '&[data-depth="3"]': { pl: "3" },
      '&[data-depth="4"]': { pl: "6" },
    },
    link: {
      display: "block",
      py: "1.5",
      pl: "3",
      pr: "2",
      fontSize: "xs",
      color: "fg.muted",
      textDecoration: "none",
      borderLeftWidth: "2px",
      borderLeftStyle: "solid",
      borderLeftColor: "transparent",
      marginLeft: "-1px",
      transitionProperty: "color, border-color",
      transitionDuration: "120ms",
      _hover: { color: "fg.strong" },
      "&[data-current]": {
        color: "accent.hover",
        borderLeftColor: "accent.default",
        fontWeight: "600",
      },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "1px",
      },
    },
    indicator: {
      position: "absolute",
      left: "0",
      width: "2px",
      bg: "accent.default",
      borderRadius: "full",
      transitionProperty: "top, height",
      transitionDuration: "160ms",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(tocRecipe)

const Root = withProvider(ArkToc.Root, "root")
const Nav = withContext(ArkToc.Nav, "nav")
const Title = withContext(ArkToc.Title, "title")
const List = withContext(ArkToc.List, "list")
const Item = withContext(ArkToc.Item, "item")
const Link = withContext(ArkToc.Link, "link")
const Indicator = withContext(ArkToc.Indicator, "indicator")

export type TocRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TocItemOption {
  value: string
  label: string
  depth: number
}

export interface TocProps {
  /** Heading anchors tracked by scrollspy. */
  items: TocItemOption[]
  /** Section heading rendered above the outline. @default "On this page" */
  title?: ReactNode
  /** Additional Panda CSS class name. */
  className?: string
}

function TocBase({ items, title = "On this page", className }: TocProps) {
  return (
    <Root items={items} className={className}>
      <Nav>
        {title ? <Title>{title}</Title> : null}
        <List>
          <Indicator />
          {items.map((item) => (
            <Item key={item.value} item={item}>
              <Link href={`#${item.value}`}>{item.label}</Link>
            </Item>
          ))}
        </List>
      </Nav>
    </Root>
  )
}

export const Toc = Object.assign(TocBase, {
  Root,
  Nav,
  Title,
  List,
  Item,
  Link,
  Indicator,
  Content: ArkToc.Content,
  Context: ArkToc.Context,
})
