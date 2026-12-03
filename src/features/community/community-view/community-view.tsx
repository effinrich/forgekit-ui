import { useMemo, useState } from "react"
import { ArrowUpRight, Lightbulb, RefreshCw, Search, X } from "lucide-react"
import { css } from "styled-system/css"
import { Alert, Button, EmptyState, Input, SegmentGroup, Skeleton, Tabs } from "../../../shared/ui"
import {
  BOARD_FILTER_CATEGORIES,
  GITHUB_ISSUES_URL,
  SORT_OPTIONS,
  getDiscordInviteUrl,
} from "../consts"
import { useSuggestions } from "../hooks"
import type { SuggestionCategory, SuggestionItem, SuggestionSort } from "../types"
import { DiscordCommunityCard } from "./partials/discord-community-card"
import { SuggestionCard } from "./partials/suggestion-card"
import { SuggestionComposer } from "./partials/suggestion-composer"

export interface CommunityViewProps {
  initialSuggestions?: SuggestionItem[]
  discordInviteUrlOverride?: string | null
}

const pageStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "8",
})

const headerBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
})

const titleStyle = css({
  fontFamily: "display",
  fontSize: { base: "2xl", md: "3xl" },
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong",
  margin: "0",
})

const leadStyle = css({
  fontSize: "sm",
  color: "fg.muted",
  lineHeight: "1.6",
  maxW: "44rem",
  margin: "0",
})

const sectionBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
})

const sectionHeaderRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "3",
})

const sectionTitle = css({
  fontFamily: "heading",
  fontSize: "lg",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0",
})

const controlsRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "3",
})

const searchWrap = css({
  position: "relative",
  display: "flex",
  alignItems: "center",
  w: { base: "full", sm: "72" },
})

const searchIcon = css({
  position: "absolute",
  left: "2.5",
  h: "3.5",
  w: "3.5",
  color: "fg.subtle",
  pointerEvents: "none",
})

const searchInput = css({
  pl: "8",
  pr: "7",
})

const clearBtn = css({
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
  _hover: { color: "fg.strong", bg: "bg.subtle" },
})

const cardsStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
})

const skeletonCard = css({
  h: "24",
  w: "full",
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })
const iconMd = css({ h: "4", w: "4", flexShrink: 0 })

function isSuggestionCategory(value: string): value is SuggestionCategory {
  return (
    value === "all" ||
    value === "component" ||
    value === "block" ||
    value === "ai-mcp" ||
    value === "bug"
  )
}

function isSuggestionSort(value: string): value is SuggestionSort {
  return value === "votes" || value === "newest" || value === "discussed"
}

export function CommunityView({
  initialSuggestions,
  discordInviteUrlOverride,
}: CommunityViewProps) {
  const { items, status, errorMessage, refresh } = useSuggestions(initialSuggestions)
  const [category, setCategory] = useState<SuggestionCategory>("all")
  const [sortBy, setSortBy] = useState<SuggestionSort>("votes")
  const [query, setQuery] = useState("")

  const resolvedDiscordUrl =
    discordInviteUrlOverride !== undefined ? discordInviteUrlOverride : getDiscordInviteUrl()

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    const matching = items.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (!normalized) return true
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.body.toLowerCase().includes(normalized) ||
        item.labels.some((label) => label.toLowerCase().includes(normalized))
      )
    })

    return matching.toSorted((a, b) => {
      if (sortBy === "votes") {
        if (b.votes !== a.votes) return b.votes - a.votes
        return Date.parse(b.createdAt) - Date.parse(a.createdAt)
      }
      if (sortBy === "discussed") {
        if (b.comments !== a.comments) return b.comments - a.comments
        return b.votes - a.votes
      }
      return Date.parse(b.createdAt) - Date.parse(a.createdAt)
    })
  }, [items, category, sortBy, query])

  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>Public Suggestion Board &amp; Community</h1>
        <p className={leadStyle}>
          Propose new Ark UI v5 + Panda CSS v2 components, open-code Page Blocks, or MCP tooling
          directly against the live GitHub repository — and connect with contributors on Discord.
        </p>
      </header>

      <section id="board" className={sectionBlock}>
        <div className={sectionHeaderRow}>
          <h2 className={sectionTitle}>01. Live Suggestion Board</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={refresh}
            aria-label="Refresh suggestions from GitHub"
          >
            <RefreshCw className={iconSm} aria-hidden="true" />
            <span>Sync GitHub</span>
          </Button>
        </div>

        <Tabs.Root
          value={category}
          onValueChange={(details) => {
            if (isSuggestionCategory(details.value)) {
              setCategory(details.value)
            }
          }}
        >
          <Tabs.List>
            {BOARD_FILTER_CATEGORIES.map((tab) => (
              <Tabs.Trigger key={tab.id} value={tab.id}>
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        <div className={controlsRow}>
          <div className={searchWrap}>
            <Search className={searchIcon} aria-hidden="true" />
            <Input
              size="sm"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search open suggestions..."
              aria-label="Search open suggestions"
              className={searchInput}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear suggestion search"
                onClick={() => setQuery("")}
                className={clearBtn}
              >
                <X className={iconSm} aria-hidden="true" />
              </button>
            )}
          </div>

          <SegmentGroup.Root
            value={sortBy}
            onValueChange={(details) => {
              if (details.value && isSuggestionSort(details.value)) {
                setSortBy(details.value)
              }
            }}
          >
            <SegmentGroup.Indicator />
            {SORT_OPTIONS.map((option) => (
              <SegmentGroup.Item key={option.id} value={option.id}>
                <SegmentGroup.ItemText>{option.label}</SegmentGroup.ItemText>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.Root>
        </div>

        {status === "error" && (
          <Alert.Root tone="warning">
            <Alert.Content>
              <Alert.Title>GitHub live sync unavailable</Alert.Title>
              <Alert.Description>
                {errorMessage ?? "Could not reach api.github.com."} You can still browse or submit
                suggestions directly on GitHub Issues below.
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}

        {status === "loading" && (
          <div className={cardsStack} aria-busy="true" aria-label="Loading suggestions">
            <Skeleton className={skeletonCard} />
            <Skeleton className={skeletonCard} />
          </div>
        )}

        {status !== "loading" && filteredItems.length === 0 && (
          <EmptyState.Root size="md">
            <EmptyState.Icon>
              <Lightbulb className={iconMd} aria-hidden="true" />
            </EmptyState.Icon>
            <EmptyState.Title>
              {items.length === 0
                ? "No open suggestions yet — be the first"
                : "No suggestions match your current filter"}
            </EmptyState.Title>
            <EmptyState.Description>
              {items.length === 0
                ? "Use the composer below to open the first component or Page Block proposal on GitHub."
                : "Try clearing the search query or switching back to the All tab."}
            </EmptyState.Description>
            <EmptyState.Actions>
              {items.length > 0 ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setCategory("all")
                    setQuery("")
                  }}
                >
                  Reset Filters
                </Button>
              ) : (
                <Button asChild variant="outline" size="sm">
                  <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer">
                    <span>Open GitHub Issues</span>
                    <ArrowUpRight className={iconSm} aria-hidden="true" />
                  </a>
                </Button>
              )}
            </EmptyState.Actions>
          </EmptyState.Root>
        )}

        {status !== "loading" && filteredItems.length > 0 && (
          <div className={cardsStack}>
            {filteredItems.map((item) => (
              <SuggestionCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      <section id="submit" className={sectionBlock}>
        <h2 className={sectionTitle}>02. Propose a Component or Block</h2>
        <SuggestionComposer />
      </section>

      <section id="discord" className={sectionBlock}>
        <h2 className={sectionTitle}>03. Discord &amp; Open Source Community</h2>
        <DiscordCommunityCard discordInviteUrl={resolvedDiscordUrl} />
      </section>
    </div>
  )
}
