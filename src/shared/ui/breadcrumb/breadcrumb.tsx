import type { MouseEvent, ReactNode } from "react"
import { ark } from "@ark-ui/react/factory"
import { ChevronRight } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const breadcrumbRecipe = sva({
  slots: ["root", "list", "item", "link", "separator", "currentPage"],
  base: {
    root: {
      display: "block",
    },
    list: {
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1.5",
      listStyle: "none",
      margin: "0",
      padding: "0",
      fontSize: "xs",
    },
    item: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
    },
    link: {
      color: "fg.muted",
      textDecoration: "none",
      borderRadius: "xs",
      transitionProperty: "color",
      transitionDuration: "120ms",
      _hover: { color: "accent.hover", textDecoration: "underline" },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
    separator: {
      display: "inline-flex",
      alignItems: "center",
      color: "fg.subtle",
      userSelect: "none",
    },
    currentPage: {
      color: "fg.strong",
      fontWeight: "600",
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(breadcrumbRecipe)

const Root = withProvider(ark.nav, "root")
const List = withContext(ark.ol, "list")
const Item = withContext(ark.li, "item")
const Link = withContext(ark.a, "link")
const Separator = withContext(ark.span, "separator")
const CurrentPage = withContext(ark.span, "currentPage")

export type BreadcrumbRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface BreadcrumbItemOption {
  label: ReactNode
  href?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export interface BreadcrumbProps {
  /** Ordered breadcrumb trail; the last item renders as `aria-current="page"`. */
  items: BreadcrumbItemOption[]
  /** Custom separator node between items; defaults to a chevron icon. */
  separator?: ReactNode
  /** Accessible landmark label. @default "Breadcrumb" */
  "aria-label"?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function BreadcrumbBase({
  items,
  separator,
  "aria-label": ariaLabel = "Breadcrumb",
  className,
}: BreadcrumbProps) {
  return (
    <Root aria-label={ariaLabel} className={className}>
      <List>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <Item key={idx}>
              {isLast ? (
                <CurrentPage aria-current="page">{item.label}</CurrentPage>
              ) : (
                <>
                  <Link href={item.href ?? "#"} onClick={item.onClick}>
                    {item.label}
                  </Link>
                  <Separator aria-hidden="true">
                    {separator ?? <ChevronRight className={iconSm} aria-hidden="true" />}
                  </Separator>
                </>
              )}
            </Item>
          )
        })}
      </List>
    </Root>
  )
}

export const Breadcrumb = Object.assign(BreadcrumbBase, {
  Root,
  List,
  Item,
  Link,
  Separator,
  CurrentPage,
})
