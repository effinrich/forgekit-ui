import { useMemo, useState } from "react"
import { Check, ChevronsUpDown, Search, X } from "lucide-react"
import { createListCollection } from "@ark-ui/react/select"
import { css } from "styled-system/css"
import { Badge, Button, Drawer, Input, Pagination, Select, Status, Table } from "forgekit-ui"

export interface AuditRecord {
  /** Unique record identifier. */
  id: string
  /** Event name or code. */
  event: string
  /** Actor email or service handle. */
  actor: string
  /** Verification status. */
  status: "passed" | "warning"
  /** Formatted timestamp string. */
  timestamp: string
  /** JSON or string payload inspected inside the slide-over drawer. */
  payload: string
}

export interface DataTableInspectorProps {
  /** Audit log records displayed in the table. */
  records?: readonly AuditRecord[]
  /** Number of rows shown per page. @default 3 */
  pageSize?: number
  /** Search input placeholder text. @default "Search events or actors..." */
  searchPlaceholder?: string
  /** Callback fired when a row's Inspect button is clicked. */
  onInspect?: (record: AuditRecord) => void
}

const DEFAULT_AUDIT_RECORDS: readonly AuditRecord[] = [
  {
    id: "evt-101",
    event: "panda.cssgen",
    actor: "ci-runner",
    status: "passed",
    timestamp: "2026-11-30 08:12:04",
    payload: '{"files":215,"bytes":71569,"diagnostics":0}',
  },
  {
    id: "evt-102",
    event: "theme.export.dtcg",
    actor: "rich@forgekit.dev",
    status: "passed",
    timestamp: "2026-11-30 08:18:22",
    payload: '{"package":"forgekit-ui","neutral":"obsidian","accent":"emerald"}',
  },
  {
    id: "evt-103",
    event: "a11y.contrast.audit",
    actor: "maya@forgekit.dev",
    status: "warning",
    timestamp: "2026-11-30 08:21:09",
    payload: '{"pair":"amber.400/bg.canvas","ratio":4.3,"threshold":4.5}',
  },
  {
    id: "evt-104",
    event: "mcp.tools.sync",
    actor: "ci-runner",
    status: "passed",
    timestamp: "2026-11-30 08:25:41",
    payload: '{"components":85,"blocks":10,"resources":4}',
  },
  {
    id: "evt-105",
    event: "storybook.chromium",
    actor: "ci-runner",
    status: "passed",
    timestamp: "2026-11-30 08:30:11",
    payload: '{"files":92,"passed":94,"failed":0}',
  },
  {
    id: "evt-106",
    event: "oxlint.zero-inline",
    actor: "ci-runner",
    status: "passed",
    timestamp: "2026-11-30 08:34:55",
    payload: '{"warnings":0,"errors":0,"inlineStyleViolations":0}',
  },
]

const STATUS_FILTER = createListCollection({
  items: [
    { label: "All statuses", value: "all" },
    { label: "Passed only", value: "passed" },
    { label: "Warnings only", value: "warning" },
  ],
})

const stack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3.5",
  w: "full",
  containerType: "inline-size",
})
const toolbar = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
})
const searchWrap = css({
  position: "relative",
  w: "full",
  minW: "0",
  display: "flex",
  alignItems: "center",
  "@container (min-width: 480px)": {
    flex: "1",
    w: "auto",
    minW: "14rem",
  },
})
const searchIcon = css({
  position: "absolute",
  left: "2.5",
  h: "3.5",
  w: "3.5",
  color: "fg.subtle",
  pointerEvents: "none",
})
const searchInput = css({ pl: "8" })
const filterWrap = css({
  w: "full",
  "@container (min-width: 480px)": {
    w: "12rem",
    flexShrink: 0,
  },
})
const tableScrollWrap = css({ w: "full", overflowX: "auto", borderRadius: "md" })
const mono = css({ fontFamily: "mono", fontSize: "xs", fontVariantNumeric: "tabular-nums" })
const footerBar = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
})
const countText = css({ fontFamily: "mono", fontSize: "xs", color: "fg.muted" })
const prePayload = css({
  p: "3",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.default",
  overflowX: "auto",
  margin: "0",
})
const drawerMeta = css({ display: "flex", flexDirection: "column", gap: "3" })
const iconXs = css({ h: "3", w: "3" })
const iconSm = css({ h: "3.5", w: "3.5" })

export function DataTableInspector({
  records = DEFAULT_AUDIT_RECORDS,
  pageSize = 3,
  searchPlaceholder = "Search events or actors...",
  onInspect,
}: DataTableInspectorProps = {}) {
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string[]>(["all"])
  const [page, setPage] = useState(1)
  const [inspected, setInspected] = useState<AuditRecord | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const activeStatus = statusFilter[0] ?? "all"
    return records.filter((row) => {
      if (activeStatus !== "all" && row.status !== activeStatus) return false
      if (!q) return true
      return (
        row.event.toLowerCase().includes(q) ||
        row.actor.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q)
      )
    })
  }, [records, query, statusFilter])

  const safePageSize = Math.max(1, pageSize)
  const safePage = Math.min(page, Math.max(1, Math.ceil(filtered.length / safePageSize)))
  const pageRows = filtered.slice((safePage - 1) * safePageSize, safePage * safePageSize)

  return (
    <div className={stack}>
      <div className={toolbar}>
        <div className={searchWrap}>
          <Search className={searchIcon} aria-hidden="true" />
          <Input
            size="sm"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder={searchPlaceholder}
            aria-label="Search audit log"
            className={searchInput}
          />
        </div>

        <div className={filterWrap}>
          <Select.Root
            collection={STATUS_FILTER}
            value={statusFilter}
            onValueChange={(details) => {
              if (details.value.length > 0) {
                setStatusFilter(details.value)
                setPage(1)
              }
            }}
          >
            <Select.Control>
              <Select.Trigger aria-label="Filter by status">
                <Select.ValueText placeholder="All statuses" />
                <Select.Indicator>
                  <ChevronsUpDown className={iconSm} aria-hidden="true" />
                </Select.Indicator>
              </Select.Trigger>
            </Select.Control>
            <Select.Positioner>
              <Select.Content>
                {STATUS_FILTER.items.map((item) => (
                  <Select.Item key={item.value} item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check className={iconXs} aria-hidden="true" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
            <Select.HiddenSelect />
          </Select.Root>
        </div>
      </div>

      <div className={tableScrollWrap}>
        <Table.Root>
          <Table.Head>
            <Table.Row>
              <Table.Header>Event</Table.Header>
              <Table.Header>Actor</Table.Header>
              <Table.Header>Status</Table.Header>
              <Table.Header>Action</Table.Header>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {pageRows.map((row) => (
              <Table.Row key={row.id}>
                <Table.Cell>
                  <span className={mono}>{row.event}</span>
                </Table.Cell>
                <Table.Cell>{row.actor}</Table.Cell>
                <Table.Cell>
                  <Status.Root tone={row.status === "passed" ? "emerald" : "amber"}>
                    <Status.Dot />
                    <Status.Label>{row.status === "passed" ? "Passed" : "Warning"}</Status.Label>
                  </Status.Root>
                </Table.Cell>
                <Table.Cell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInspected(row)
                      onInspect?.(row)
                    }}
                  >
                    Inspect
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>

      <div className={footerBar}>
        <span className={countText}>
          Showing {pageRows.length} of {filtered.length} records
        </span>

        <Pagination.Root
          count={filtered.length}
          pageSize={safePageSize}
          page={safePage}
          onPageChange={(details) => setPage(details.page)}
        >
          <Pagination.PrevTrigger>Prev</Pagination.PrevTrigger>
          <Pagination.Context>
            {(api) =>
              api.pages.map((p, index) =>
                p.type === "page" ? (
                  <Pagination.Item key={p.value} type="page" value={p.value}>
                    {p.value}
                  </Pagination.Item>
                ) : (
                  <Pagination.Ellipsis key={`e-${index}`} index={index}>
                    …
                  </Pagination.Ellipsis>
                ),
              )
            }
          </Pagination.Context>
          <Pagination.NextTrigger>Next</Pagination.NextTrigger>
        </Pagination.Root>
      </div>

      <Drawer.Root
        placement="right"
        size="sm"
        open={inspected !== null}
        onOpenChange={(details) => {
          if (!details.open) setInspected(null)
        }}
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content aria-label="Audit record inspector">
            <Drawer.Header>
              <Drawer.Title>{inspected?.event ?? "Record"}</Drawer.Title>
              <Drawer.Description>{inspected?.timestamp}</Drawer.Description>
              <Drawer.CloseTrigger aria-label="Close inspector">
                <X className={iconSm} aria-hidden="true" />
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body>
              {inspected && (
                <div className={drawerMeta}>
                  <Badge tone="neutral">{inspected.id}</Badge>
                  <span className={mono}>Actor: {inspected.actor}</span>
                  <pre className={prePayload}>
                    <code>{inspected.payload}</code>
                  </pre>
                </div>
              )}
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </div>
  )
}
