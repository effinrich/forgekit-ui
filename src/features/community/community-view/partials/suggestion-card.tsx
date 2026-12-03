import { ArrowUpRight, MessageSquare, ThumbsUp } from "lucide-react"
import { css } from "styled-system/css"
import { Badge, Card } from "../../../../shared/ui"
import { formatRelativeDate } from "../../consts"
import type { ComposerCategory, SuggestionItem } from "../../types"

interface SuggestionCardProps {
  item: SuggestionItem
}

const cardLayout = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "4",
})

const voteLink = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minW: "12",
  py: "2",
  px: "2",
  gap: "1",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.subtle",
  color: "fg.strong",
  textDecoration: "none",
  flexShrink: 0,
  transition: "border-color 140ms ease, background-color 140ms ease",
  _hover: {
    borderColor: "accent.default",
    bg: "accent.subtle",
  },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px",
  },
})

const voteCount = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  fontVariantNumeric: "tabular-nums",
})

const contentCol = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  minW: "0",
  flex: "1",
})

const titleRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  flexWrap: "wrap",
})

const issueTitleLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  fontFamily: "heading",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
  textDecoration: "none",
  _hover: { color: "accent.hover", textDecoration: "underline" },
})

const bodyExcerpt = css({
  margin: "0",
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.6",
  overflow: "hidden",
  textOverflow: "ellipsis",
})

const metaRow = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "2",
  fontSize: "xs",
  color: "fg.subtle",
})

const metaInline = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1",
  fontFamily: "mono",
  fontSize: "2xs",
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })
const iconXs = css({ h: "3", w: "3", flexShrink: 0 })

const CATEGORY_TONES: Record<ComposerCategory, "emerald" | "amber" | "crimson" | "neutral"> = {
  component: "emerald",
  block: "neutral",
  "ai-mcp": "amber",
  bug: "crimson",
}

const CATEGORY_LABELS: Record<ComposerCategory, string> = {
  component: "Component",
  block: "Page Block",
  "ai-mcp": "AI & MCP",
  bug: "Bug & Polish",
}

function summarizeBody(body: string): string {
  const cleaned = body
    .replace(/[#*_>`-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  if (!cleaned) return "Open on GitHub to view full specification and vote with a 👍 reaction."
  return cleaned.length > 180 ? `${cleaned.slice(0, 177)}...` : cleaned
}

export function SuggestionCard({ item }: SuggestionCardProps) {
  const relative = formatRelativeDate(item.createdAt)

  return (
    <Card.Root variant="outline" size="sm">
      <Card.Body>
        <div className={cardLayout}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Upvote #${item.number} on GitHub (${item.votes} votes)`}
            className={voteLink}
          >
            <ThumbsUp className={iconSm} aria-hidden="true" />
            <span className={voteCount}>{item.votes}</span>
          </a>

          <div className={contentCol}>
            <div className={titleRow}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={issueTitleLink}
              >
                <span>{item.title}</span>
                <ArrowUpRight className={iconXs} aria-hidden="true" />
              </a>
              <Badge tone={CATEGORY_TONES[item.category]}>{CATEGORY_LABELS[item.category]}</Badge>
            </div>

            <p className={bodyExcerpt}>{summarizeBody(item.body)}</p>

            <div className={metaRow}>
              <span className={metaInline}>#{item.number}</span>
              <span aria-hidden="true">·</span>
              <span>by @{item.author}</span>
              {relative && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{relative}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className={metaInline}>
                <MessageSquare className={iconXs} aria-hidden="true" />
                <span>{item.comments}</span>
              </span>
              {item.labels.slice(0, 3).map((label) => (
                <Badge key={label} tone="neutral">
                  {label}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card.Body>
    </Card.Root>
  )
}
