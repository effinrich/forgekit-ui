import { Pagination as ArkPagination } from "@ark-ui/react/pagination"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const paginationRecipe = sva({
  slots: ["root", "prevTrigger", "nextTrigger", "item", "ellipsis"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
    },
    prevTrigger: {
      px: "2.5",
      h: "8",
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
      borderRadius: "md",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.default",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
      _disabled: { opacity: 0.45, cursor: "not-allowed" },
    },
    nextTrigger: {
      px: "2.5",
      h: "8",
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
      borderRadius: "md",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.default",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
      _disabled: { opacity: 0.45, cursor: "not-allowed" },
    },
    item: {
      minW: "8",
      h: "8",
      px: "2",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "md",
      fontFamily: "mono",
      fontSize: "xs",
      color: "fg.muted",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
      _hover: { color: "fg.strong", bg: "bg.subtle" },
      "&[data-selected]": {
        bg: "accent.default",
        borderColor: "accent.default",
        color: "accent.fg",
        fontWeight: "600",
      },
    },
    ellipsis: {
      px: "1.5",
      fontSize: "xs",
      color: "fg.muted",
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(paginationRecipe)

const Root = withProvider(ArkPagination.Root, "root")
const PrevTrigger = withContext(ArkPagination.PrevTrigger, "prevTrigger")
const NextTrigger = withContext(ArkPagination.NextTrigger, "nextTrigger")
const Item = withContext(ArkPagination.Item, "item")
const Ellipsis = withContext(ArkPagination.Ellipsis, "ellipsis")

export type PaginationRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface PaginationProps {
  /** Total number of records across all pages. */
  count: number
  /** Records per page. @default 10 */
  pageSize?: number
  /** Controlled 1-indexed active page. */
  page?: number
  /** Uncontrolled initial 1-indexed page. @default 1 */
  defaultPage?: number
  /** Number of sibling pages displayed adjacent to the active page. @default 1 */
  siblingCount?: number
  /** Called with the newly selected 1-indexed page number. */
  onPageChange?: (page: number) => void
  /** Previous button label. @default "Prev" */
  prevLabel?: string
  /** Next button label. @default "Next" */
  nextLabel?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function PaginationBase({
  count,
  pageSize = 10,
  page,
  defaultPage = 1,
  siblingCount = 1,
  onPageChange,
  prevLabel = "Prev",
  nextLabel = "Next",
  className,
}: PaginationProps) {
  return (
    <Root
      count={count}
      pageSize={pageSize}
      page={page}
      defaultPage={page === undefined ? defaultPage : undefined}
      siblingCount={siblingCount}
      onPageChange={onPageChange ? (details) => onPageChange(details.page) : undefined}
      className={className}
    >
      <PrevTrigger>
        <ChevronLeft className={iconSm} aria-hidden="true" />
        <span>{prevLabel}</span>
      </PrevTrigger>
      <ArkPagination.Context>
        {(api) =>
          api.pages.map((entry, idx) =>
            entry.type === "page" ? (
              <Item key={entry.value} type="page" value={entry.value}>
                {entry.value}
              </Item>
            ) : (
              <Ellipsis key={`ellipsis-${idx}`} index={idx}>
                …
              </Ellipsis>
            ),
          )
        }
      </ArkPagination.Context>
      <NextTrigger>
        <span>{nextLabel}</span>
        <ChevronRight className={iconSm} aria-hidden="true" />
      </NextTrigger>
    </Root>
  )
}

export const Pagination = Object.assign(PaginationBase, {
  Root,
  Context: ArkPagination.Context,
  PrevTrigger,
  NextTrigger,
  Item,
  Ellipsis,
})
