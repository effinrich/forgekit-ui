import type { MouseEvent, ReactNode } from "react"
import { NavigationMenu as ArkNavigationMenu } from "@ark-ui/react/navigation-menu"
import { ChevronDown } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const navigationMenuRecipe = sva({
  slots: ["root", "list", "item", "trigger", "content", "link"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      alignItems: "center",
    },
    list: {
      display: "flex",
      alignItems: "center",
      gap: "1",
      listStyle: "none",
      m: "0",
      p: "0",
    },
    item: {
      position: "relative",
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      px: "3",
      py: "1.5",
      borderRadius: "md",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.default",
      bg: "transparent",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "transparent",
      cursor: "pointer",
      whiteSpace: "nowrap",
      transition: "background-color 140ms ease, color 140ms ease",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
      '&[data-state="open"]': {
        bg: "bg.subtle",
        borderColor: "border.default",
        color: "accent.hover",
      },
    },
    content: {
      position: "absolute",
      top: "calc(100% + 6px)",
      left: "0",
      minW: "240px",
      p: "2",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      boxShadow: "elevated",
      zIndex: 55,
      display: "flex",
      flexDirection: "column",
      gap: "1",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    link: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      px: "2.5",
      py: "2",
      borderRadius: "sm",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.default",
      textDecoration: "none",
      _hover: { bg: "bg.subtle", color: "accent.hover" },
    },
  },
})

const iconXs = css({ w: "3.5", h: "3.5" })
const linkDesc = css({ fontSize: "2xs", color: "fg.muted", fontWeight: "400" })

const { withProvider, withContext } = createSlotRecipeContext(navigationMenuRecipe)

const Root = withProvider(ArkNavigationMenu.Root, "root")
const List = withContext(ArkNavigationMenu.List, "list")
const Item = withContext(ArkNavigationMenu.Item, "item")
const Trigger = withContext(ArkNavigationMenu.Trigger, "trigger")
const Content = withContext(ArkNavigationMenu.Content, "content")
const Link = withContext(ArkNavigationMenu.Link, "link")

export type NavigationMenuRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface NavigationMenuLinkOption {
  label: ReactNode
  href: string
  description?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export interface NavigationMenuItemOption {
  value: string
  label: ReactNode
  href?: string
  links?: NavigationMenuLinkOption[]
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export interface NavigationMenuProps {
  /** Top-level navigation items (direct links or dropdown link panels). */
  items: NavigationMenuItemOption[]
  /** Controlled active menu item value. */
  value?: string
  /** Called when active dropdown item changes. */
  onValueChange?: (value: string) => void
  /** Additional Panda CSS class name. */
  className?: string
}

function NavigationMenuBase({ items, value, onValueChange, className }: NavigationMenuProps) {
  return (
    <Root
      value={value}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      className={className}
    >
      <List>
        {items.map((item) => (
          <Item key={item.value} value={item.value}>
            {item.links && item.links.length > 0 ? (
              <>
                <Trigger>
                  <span>{item.label}</span>
                  <ChevronDown className={iconXs} aria-hidden="true" />
                </Trigger>
                <Content>
                  {item.links.map((sub) => (
                    <Link key={sub.href} href={sub.href} onClick={sub.onClick}>
                      <span>{sub.label}</span>
                      {sub.description ? <span className={linkDesc}>{sub.description}</span> : null}
                    </Link>
                  ))}
                </Content>
              </>
            ) : (
              <Link href={item.href ?? "#"} onClick={item.onClick}>
                {item.label}
              </Link>
            )}
          </Item>
        ))}
      </List>
    </Root>
  )
}

export const NavigationMenu = Object.assign(NavigationMenuBase, {
  Root,
  List,
  Item,
  Trigger,
  Content,
  Link,
})
