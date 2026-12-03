import type { MouseEvent, ReactNode } from "react"
import { ark } from "@ark-ui/react/factory"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const sidebarNavRecipe = sva({
  slots: ["root", "group", "groupLabel", "list", "item", "link", "badge"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "4",
      width: "100%",
    },
    group: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
    },
    groupLabel: {
      px: "2.5",
      py: "1",
      fontFamily: "mono",
      fontSize: "2xs",
      fontWeight: "600",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "fg.subtle",
      margin: "0",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      listStyle: "none",
      margin: "0",
      padding: "0",
    },
    item: {
      display: "block",
    },
    link: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      width: "100%",
      px: "2.5",
      py: "2",
      borderRadius: "md",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.muted",
      textDecoration: "none",
      cursor: "pointer",
      transitionProperty: "background-color, color",
      transitionDuration: "120ms",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
      '&[aria-current="page"]': {
        bg: "accent.subtle",
        color: "accent.hover",
        fontWeight: "600",
        _before: {
          content: '""',
          position: "absolute",
          left: "0",
          top: "1.5",
          bottom: "1.5",
          w: "0.5",
          borderRadius: "full",
          bg: "accent.default",
        },
      },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "-2px",
      },
    },
    badge: {
      fontFamily: "mono",
      fontSize: "2xs",
      color: "fg.subtle",
      fontVariantNumeric: "tabular-nums",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(sidebarNavRecipe)

const Root = withProvider(ark.nav, "root")
const Group = withContext(ark.div, "group")
const GroupLabel = withContext(ark.p, "groupLabel")
const List = withContext(ark.ul, "list")
const Item = withContext(ark.li, "item")
const Link = withContext(ark.a, "link")
const Badge = withContext(ark.span, "badge")

export type SidebarNavRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SidebarNavItemOption {
  id: string
  label: ReactNode
  href?: string
  badge?: ReactNode
  active?: boolean
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export interface SidebarNavGroupOption {
  label?: ReactNode
  items: SidebarNavItemOption[]
}

export interface SidebarNavProps {
  /** Grouped sidebar navigation sections. */
  groups: SidebarNavGroupOption[]
  /** Active item id; sets `aria-current="page"` on the matching link. */
  activeId?: string
  /** Called with the item id when any link is clicked. */
  onSelect?: (id: string, event: MouseEvent<HTMLAnchorElement>) => void
  /** Accessible navigation label. @default "Sidebar navigation" */
  "aria-label"?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function SidebarNavBase({
  groups,
  activeId,
  onSelect,
  "aria-label": ariaLabel = "Sidebar navigation",
  className,
}: SidebarNavProps) {
  return (
    <Root aria-label={ariaLabel} className={className}>
      {groups.map((group, gIdx) => (
        <Group key={gIdx}>
          {group.label ? <GroupLabel>{group.label}</GroupLabel> : null}
          <List>
            {group.items.map((item) => {
              const isCurrent = item.active ?? (activeId !== undefined && activeId === item.id)
              return (
                <Item key={item.id}>
                  <Link
                    href={item.href ?? `#${item.id}`}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={(event) => {
                      item.onClick?.(event)
                      onSelect?.(item.id, event)
                    }}
                  >
                    <span>{item.label}</span>
                    {item.badge !== undefined ? <Badge>{item.badge}</Badge> : null}
                  </Link>
                </Item>
              )
            })}
          </List>
        </Group>
      ))}
    </Root>
  )
}

export const SidebarNav = Object.assign(SidebarNavBase, {
  Root,
  Group,
  GroupLabel,
  List,
  Item,
  Link,
  Badge,
})
