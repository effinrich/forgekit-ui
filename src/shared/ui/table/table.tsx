import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tableRecipe = sva({
  slots: ["root", "caption", "head", "body", "row", "header", "cell"],
  base: {
    root: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "xs",
      color: "fg.default",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
    },
    caption: {
      captionSide: "bottom",
      mt: "2",
      fontSize: "xs",
      color: "fg.muted",
      textAlign: "left",
    },
    head: {
      bg: "bg.canvas",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
    },
    body: {},
    row: {
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
      _hover: { bg: "bg.subtle" },
      _last: { borderBottomWidth: "0" },
    },
    header: {
      px: "3",
      py: "2.5",
      textAlign: "left",
      fontSize: "2xs",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "fg.muted",
    },
    cell: {
      px: "3",
      py: "2.5",
      fontVariantNumeric: "tabular-nums",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(tableRecipe)

const Root = withProvider("table", "root")
const Caption = withContext("caption", "caption")
const Head = withContext("thead", "head")
const Body = withContext("tbody", "body")
const Row = withContext("tr", "row")
const Header = withContext("th", "header")
const Cell = withContext("td", "cell")

export type TableRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TableColumn<T = Record<string, ReactNode>> {
  /** Property key or unique column identifier. */
  key: string
  /** Column header label. */
  header: ReactNode
  /** Optional custom cell renderer for this column. */
  render?: (row: T, index: number) => ReactNode
}

export interface TableProps<T = Record<string, ReactNode>> {
  /** Column definitions describing headers and cell rendering. */
  columns: readonly TableColumn<T>[]
  /** Row data rendered into the table body. */
  rows: readonly T[]
  /** Optional key extractor for each row. */
  getRowKey?: (row: T, index: number) => string
  /** Optional table caption rendered below the grid. */
  caption?: ReactNode
  /** Content displayed when `rows` is empty. @default "No rows to display." */
  emptyText?: ReactNode
  /** Callback fired when a body row is clicked. */
  onRowClick?: (row: T, index: number) => void
}

function readRowField(row: unknown, key: string): ReactNode {
  if (typeof row !== "object" || row === null || !(key in row)) {
    return null
  }
  const value = Object.getOwnPropertyDescriptor(row, key)?.value
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value)
  }
  return null
}

function TableBase<T = Record<string, ReactNode>>({
  columns,
  rows,
  getRowKey,
  caption,
  emptyText = "No rows to display.",
  onRowClick,
}: TableProps<T>) {
  return (
    <Root>
      {caption ? <Caption>{caption}</Caption> : null}
      <Head>
        <Row>
          {columns.map((column) => (
            <Header key={column.key} scope="col">
              {column.header}
            </Header>
          ))}
        </Row>
      </Head>
      <Body>
        {rows.length === 0 ? (
          <Row>
            <Cell colSpan={Math.max(columns.length, 1)}>{emptyText}</Cell>
          </Row>
        ) : (
          rows.map((row, index) => (
            <Row
              key={getRowKey ? getRowKey(row, index) : String(index)}
              onClick={onRowClick ? () => onRowClick(row, index) : undefined}
            >
              {columns.map((column) => (
                <Cell key={column.key}>
                  {column.render ? column.render(row, index) : readRowField(row, column.key)}
                </Cell>
              ))}
            </Row>
          ))
        )}
      </Body>
    </Root>
  )
}

export const Table = Object.assign(TableBase, {
  Root,
  Caption,
  Head,
  Body,
  Row,
  Header,
  Cell,
})
