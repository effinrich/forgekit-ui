import { useMemo, useState, type ReactNode } from "react"
import { Check, Search, X } from "lucide-react"
import { createListCollection } from "@ark-ui/react/listbox"
import { css } from "styled-system/css"
import { ActionBar, Badge, Button, Card, Input, Listbox, Splitter, Status } from "forgekit-ui"

export interface MasterDetailItem {
  /** Unique item identifier. */
  id: string
  /** Item title displayed in the queue list and detail header. */
  title: string
  /** Author or owner handle. */
  author: string
  /** Review status tone. */
  status: "ready" | "review" | "blocked"
  /** Detailed summary displayed in the detail pane. */
  summary: string
  /** Number of changed files or units. */
  filesChanged: number
}

export interface MasterDetailWorkspaceProps {
  /** Queue items displayed in the split list/detail workspace. */
  items?: readonly MasterDetailItem[]
  /** Heading label above the queue listbox. @default "Review Queue" */
  queueLabel?: string
  /** Search input placeholder text. @default "Filter review queue..." */
  searchPlaceholder?: string
  /** Footer metadata line rendered in the default detail card. @default "Zero inline styles · Panda CSS v2" */
  footerNote?: string
  /** Controlled active item ID. */
  selectedId?: string
  /** Callback fired when a queue item is selected. */
  onSelect?: (item: MasterDetailItem) => void
  /** Callback fired when "Approve Change" is clicked. */
  onApprove?: (item: MasterDetailItem) => void
  /** Callback fired when "Request Revision" is clicked. */
  onRequestRevision?: (item: MasterDetailItem) => void
  /** Optional custom renderer for the right-hand detail pane. */
  renderDetail?: (item: MasterDetailItem, approved: boolean) => ReactNode
}

const DEFAULT_QUEUE_ITEMS: readonly MasterDetailItem[] = [
  {
    id: "pr-418",
    title: "Add W3C DTCG token export to Theme Builder",
    author: "maya.chen",
    status: "ready",
    summary: "Serializes Obsidian and Alabaster semantic colors into W3C Design Tokens JSON.",
    filesChanged: 4,
  },
  {
    id: "pr-419",
    title: "Wire local stdio MCP server tools for 84 primitives",
    author: "rich.t",
    status: "review",
    summary: "Registers list_components, get_component, search_components, and get_tokens.",
    filesChanged: 6,
  },
  {
    id: "pr-420",
    title: "Migrate legacy Drawer scrim to semantic bg.backdrop",
    author: "alex.r",
    status: "blocked",
    summary: "Awaiting Chromium contrast check on light-mode elevation borders.",
    filesChanged: 2,
  },
]

const shell = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  w: "full",
  containerType: "inline-size",
})

const splitterWrap = css({
  w: "full",
  "@container (max-width: 540px)": {
    '& [data-scope="splitter"][data-part="root"]': {
      flexDirection: "column !important",
    },
    '& [data-scope="splitter"][data-part="panel"]': {
      flex: "none !important",
      width: "100% !important",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.subtle",
    },
    '& [data-scope="splitter"][data-part="resize-trigger"]': {
      display: "none !important",
    },
  },
})

const paneStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  height: "100%",
  minW: "0",
})

const searchWrap = css({ position: "relative", display: "flex", alignItems: "center" })
const searchIcon = css({
  position: "absolute",
  left: "2.5",
  h: "3.5",
  w: "3.5",
  color: "fg.subtle",
  pointerEvents: "none",
})
const searchInput = css({ pl: "8" })
const metaRow = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2" })
const bodyCopy = css({ fontSize: "sm", color: "fg.default", lineHeight: "1.6", margin: "0" })
const monoMeta = css({ fontFamily: "mono", fontSize: "xs", color: "fg.muted" })
const barWrap = css({ display: "flex", justifyContent: "center", w: "full" })
const iconSm = css({ h: "3.5", w: "3.5" })

export function MasterDetailWorkspace({
  items = DEFAULT_QUEUE_ITEMS,
  queueLabel = "Review Queue",
  searchPlaceholder = "Filter review queue...",
  footerNote = "Zero inline styles · Panda CSS v2",
  selectedId,
  onSelect,
  onApprove,
  onRequestRevision,
  renderDetail,
}: MasterDetailWorkspaceProps = {}) {
  const [query, setQuery] = useState("")
  const [internalSelectedIds, setInternalSelectedIds] = useState<string[]>(() =>
    items.length > 0 ? [items[0].id] : [],
  )
  const [approvedIds, setApprovedIds] = useState<string[]>([])

  const selectedIds = selectedId ? [selectedId] : internalSelectedIds

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return [...items]
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q),
    )
  }, [items, query])

  const collection = useMemo(
    () =>
      createListCollection({
        items: filtered,
        itemToString: (item) => item.title,
        itemToValue: (item) => item.id,
      }),
    [filtered],
  )

  const activeItem =
    items.find((item) => item.id === selectedIds[0]) ?? filtered[0] ?? items[0] ?? null

  const isApproved = activeItem ? approvedIds.includes(activeItem.id) : false

  return (
    <div className={shell}>
      <div className={splitterWrap}>
        <Splitter.Root panels={[{ id: "list" }, { id: "detail" }]} defaultSize={[42, 58]}>
          <Splitter.Panel id="list">
            <div className={paneStack}>
              <div className={searchWrap}>
                <Search className={searchIcon} aria-hidden="true" />
                <Input
                  size="sm"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label="Filter review queue"
                  className={searchInput}
                />
              </div>

              <Listbox.Root
                collection={collection}
                value={selectedIds}
                onValueChange={(details) => {
                  if (details.value.length > 0) {
                    setInternalSelectedIds(details.value)
                    const chosen = items.find((item) => item.id === details.value[0])
                    if (chosen) onSelect?.(chosen)
                  }
                }}
              >
                <Listbox.Label>
                  {queueLabel} ({filtered.length})
                </Listbox.Label>
                <Listbox.Content>
                  {filtered.map((item) => (
                    <Listbox.Item key={item.id} item={item}>
                      <Listbox.ItemText>{item.title}</Listbox.ItemText>
                      <Listbox.ItemIndicator>
                        <Check className={iconSm} aria-hidden="true" />
                      </Listbox.ItemIndicator>
                    </Listbox.Item>
                  ))}
                </Listbox.Content>
              </Listbox.Root>
            </div>
          </Splitter.Panel>

          <Splitter.ResizeTrigger id="list:detail" aria-label="Resize queue and detail panes" />

          <Splitter.Panel id="detail">
            {activeItem ? (
              renderDetail ? (
                renderDetail(activeItem, isApproved)
              ) : (
                <Card.Root variant="outline">
                  <Card.Header>
                    <div className={metaRow}>
                      <Badge tone="neutral">{activeItem.id}</Badge>
                      <Status.Root
                        tone={
                          isApproved || activeItem.status === "ready"
                            ? "emerald"
                            : activeItem.status === "review"
                              ? "amber"
                              : "crimson"
                        }
                      >
                        <Status.Dot />
                        <Status.Label>{isApproved ? "Approved" : activeItem.status}</Status.Label>
                      </Status.Root>
                    </div>
                    <Card.Title>{activeItem.title}</Card.Title>
                    <Card.Description>
                      Author: {activeItem.author} · {activeItem.filesChanged} files changed
                    </Card.Description>
                  </Card.Header>
                  <Card.Body>
                    <p className={bodyCopy}>{activeItem.summary}</p>
                  </Card.Body>
                  <Card.Footer>
                    <span className={monoMeta}>{footerNote}</span>
                  </Card.Footer>
                </Card.Root>
              )
            ) : null}
          </Splitter.Panel>
        </Splitter.Root>
      </div>

      {selectedIds.length > 0 && activeItem && (
        <section aria-label="Selected review actions" className={barWrap}>
          <ActionBar.Root>
            <ActionBar.SelectionBadge>{selectedIds.length} selected</ActionBar.SelectionBadge>
            <ActionBar.Separator />
            <ActionBar.Actions>
              <Button
                variant="solid"
                size="sm"
                onClick={() => {
                  setApprovedIds((prev) =>
                    prev.includes(activeItem.id) ? prev : [...prev, activeItem.id],
                  )
                  onApprove?.(activeItem)
                }}
              >
                Approve Change
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setApprovedIds((prev) => prev.filter((id) => id !== activeItem.id))
                  onRequestRevision?.(activeItem)
                }}
              >
                Request Revision
              </Button>
            </ActionBar.Actions>
            <ActionBar.CloseTrigger
              aria-label="Clear selection"
              onClick={() => setInternalSelectedIds([])}
            >
              <X className={iconSm} aria-hidden="true" />
            </ActionBar.CloseTrigger>
          </ActionBar.Root>
        </section>
      )}
    </div>
  )
}
