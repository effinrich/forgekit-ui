import { useMemo, useState } from "react"
import { ArrowUpRight, Send } from "lucide-react"
import { css } from "styled-system/css"
import { Button, Card, Field, SegmentGroup, Textarea } from "../../../../shared/ui"
import { COMPOSER_CATEGORIES, buildGitHubSuggestionUrl } from "../../consts"
import type { ComposerCategory } from "../../types"

const formStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
})

const fieldGroup = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
})

const labelText = css({
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
})

const footerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "3",
  w: "full",
})

const helperNote = css({
  fontSize: "xs",
  color: "fg.muted",
  margin: "0",
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

function isComposerCategory(value: string): value is ComposerCategory {
  return value === "component" || value === "block" || value === "ai-mcp" || value === "bug"
}

export function SuggestionComposer() {
  const [category, setCategory] = useState<ComposerCategory>("component")
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")

  const activeCategoryMeta = useMemo(
    () => COMPOSER_CATEGORIES.find((item) => item.id === category) ?? COMPOSER_CATEGORIES[0],
    [category],
  )

  const issueHref = useMemo(
    () => buildGitHubSuggestionUrl({ category, title, details }),
    [category, title, details],
  )

  const hasTitle = title.trim().length > 0

  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>Submit a Suggestion</Card.Title>
        <Card.Description>
          Draft a component, Page Block, or MCP workflow request here — clicking submit opens a
          pre-filled public GitHub Issue so everyone can upvote and track progress.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <div className={formStack}>
          <div className={fieldGroup}>
            <span className={labelText}>Category</span>
            <SegmentGroup.Root
              value={category}
              onValueChange={(next) => {
                if (next.value && isComposerCategory(next.value)) {
                  setCategory(next.value)
                }
              }}
            >
              <SegmentGroup.Indicator />
              {COMPOSER_CATEGORIES.map((option) => (
                <SegmentGroup.Item key={option.id} value={option.id}>
                  <SegmentGroup.ItemText>{option.label}</SegmentGroup.ItemText>
                  <SegmentGroup.ItemControl />
                  <SegmentGroup.ItemHiddenInput />
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.Root>
          </div>

          <Field.Root>
            <Field.Label>Title</Field.Label>
            <Field.Input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={activeCategoryMeta.placeholder}
            />
            <Field.HelperText>
              Prefixed automatically with {activeCategoryMeta.titlePrefix.trim()} on GitHub.
            </Field.HelperText>
          </Field.Root>

          <div className={fieldGroup}>
            <label htmlFor="suggestion-details" className={labelText}>
              API, Variants, or Use Case
            </label>
            <Textarea
              id="suggestion-details"
              rows={3}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              placeholder="Outline expected props, Ark UI primitive, responsive behavior, or example JSX..."
            />
          </div>
        </div>
      </Card.Body>
      <Card.Footer>
        <div className={footerRow}>
          <p className={helperNote}>Public, persistent, and zero extra accounts beyond GitHub.</p>
          <Button asChild variant={hasTitle ? "solid" : "outline"} size="sm">
            <a href={issueHref} target="_blank" rel="noopener noreferrer">
              <Send className={iconSm} aria-hidden="true" />
              <span>Open Pre-filled GitHub Issue</span>
              <ArrowUpRight className={iconSm} aria-hidden="true" />
            </a>
          </Button>
        </div>
      </Card.Footer>
    </Card.Root>
  )
}
