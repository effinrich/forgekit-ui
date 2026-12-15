import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { css } from "styled-system/css"
import { BLOCK_REGISTRY } from "../../shared/blocks/block-registry"
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from "../../shared/catalog/component-registry"
import { serializeDocsRoute } from "../../shared/routing/docs-route"
import type { DocsRoute } from "../../shared/types/design-system"
import { Input, SidebarNav } from "../../shared/ui"
import { SIDEBAR_GUIDE_ITEMS, isSidebarGuideActive } from "../consts"

interface DocsSidebarNavProps {
  route: DocsRoute
  onNavigate: (next: DocsRoute) => void
}

const sidebarContainer = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "3.5"
})

const filterWrap = css({
  position: "relative",
  display: "flex",
  alignItems: "center"
})

const filterIcon = css({
  position: "absolute",
  left: "2.5",
  h: "3.5",
  w: "3.5",
  color: "fg.subtle",
  pointerEvents: "none"
})

const filterInput = css({
  pl: "8",
  pr: "7"
})

const clearButton = css({
  position: "absolute",
  right: "1.5",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "5",
  w: "5",
  borderRadius: "sm",
  color: "fg.muted",
  cursor: "pointer",
  _hover: { color: "fg.strong", bg: "bg.subtle" }
})

const clearIcon = css({ h: "3", w: "3" })

const emptyNote = css({
  px: "2.5",
  py: "3",
  fontSize: "xs",
  color: "fg.muted"
})

export function DocsSidebarNav({ route, onNavigate }: DocsSidebarNavProps) {
  const [filter, setFilter] = useState("")
  const normalizedFilter = filter.trim().toLowerCase()

  const groupedComponents = useMemo(() => {
    return CATALOG_CATEGORIES.map((category) => {
      const items = COMPONENT_REGISTRY.filter(
        (item) =>
          item.category === category.id &&
          (!normalizedFilter ||
            item.name.toLowerCase().includes(normalizedFilter) ||
            item.id.toLowerCase().includes(normalizedFilter))
      )
      return { category, items }
    }).filter((group) => group.items.length > 0)
  }, [normalizedFilter])

  const filteredGuides = useMemo(() => {
    if (!normalizedFilter) return SIDEBAR_GUIDE_ITEMS
    return SIDEBAR_GUIDE_ITEMS.filter((guide) =>
      guide.label.toLowerCase().includes(normalizedFilter)
    )
  }, [normalizedFilter])

  const filteredBlocks = useMemo(() => {
    if (!normalizedFilter) return BLOCK_REGISTRY
    return BLOCK_REGISTRY.filter(
      (block) =>
        block.name.toLowerCase().includes(normalizedFilter) ||
        block.id.toLowerCase().includes(normalizedFilter) ||
        block.category.toLowerCase().includes(normalizedFilter)
    )
  }, [normalizedFilter])

  return (
    <div className={sidebarContainer}>
      <div className={filterWrap}>
        <Search className={filterIcon} aria-hidden="true" />
        <Input
          size="sm"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Filter docs..."
          aria-label="Filter navigation sidebar"
          className={filterInput}
        />
        {filter && (
          <button
            type="button"
            aria-label="Clear sidebar filter"
            onClick={() => setFilter("")}
            className={clearButton}
          >
            <X className={clearIcon} aria-hidden="true" />
          </button>
        )}
      </div>

      <SidebarNav.Root aria-label="Documentation sidebar">
        {filteredGuides.length > 0 && (
          <SidebarNav.Group>
            <SidebarNav.GroupLabel>Documentation</SidebarNav.GroupLabel>
            <SidebarNav.List>
              {filteredGuides.map((guide) => {
                const active = isSidebarGuideActive(guide.id, route)
                return (
                  <SidebarNav.Item key={guide.id}>
                    <SidebarNav.Link
                      href={serializeDocsRoute(guide.route)}
                      target="_self"
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        onNavigate(guide.route)
                      }}
                    >
                      <span>{guide.label}</span>
                      {guide.badge && <SidebarNav.Badge>{guide.badge}</SidebarNav.Badge>}
                    </SidebarNav.Link>
                  </SidebarNav.Item>
                )
              })}
            </SidebarNav.List>
          </SidebarNav.Group>
        )}

        {filteredBlocks.length > 0 && (
          <SidebarNav.Group>
            <SidebarNav.GroupLabel>Page Blocks ({filteredBlocks.length})</SidebarNav.GroupLabel>
            <SidebarNav.List>
              {filteredBlocks.map((block) => {
                const active = route.kind === "blocks" && route.blockId === block.id
                const blockRoute: DocsRoute = { kind: "blocks", blockId: block.id }
                return (
                  <SidebarNav.Item key={block.id}>
                    <SidebarNav.Link
                      href={serializeDocsRoute(blockRoute)}
                      target="_self"
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        onNavigate(blockRoute)
                      }}
                    >
                      <span>{block.name}</span>
                    </SidebarNav.Link>
                  </SidebarNav.Item>
                )
              })}
            </SidebarNav.List>
          </SidebarNav.Group>
        )}

        {groupedComponents.map(({ category, items }) => (
          <SidebarNav.Group key={category.id}>
            <SidebarNav.GroupLabel>
              {category.label} ({items.length})
            </SidebarNav.GroupLabel>
            <SidebarNav.List>
              {items.map((item) => {
                const active = route.kind === "component" && route.componentId === item.id
                const itemRoute: DocsRoute = { kind: "component", componentId: item.id }
                return (
                  <SidebarNav.Item key={item.id}>
                    <SidebarNav.Link
                      href={serializeDocsRoute(itemRoute)}
                      target="_self"
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        onNavigate(itemRoute)
                      }}
                    >
                      <span>{item.name}</span>
                    </SidebarNav.Link>
                  </SidebarNav.Item>
                )
              })}
            </SidebarNav.List>
          </SidebarNav.Group>
        ))}

        {filteredGuides.length === 0 &&
          filteredBlocks.length === 0 &&
          groupedComponents.length === 0 && (
            <p className={emptyNote}>No docs matched &ldquo;{filter}&rdquo;.</p>
          )}
      </SidebarNav.Root>
    </div>
  )
}
