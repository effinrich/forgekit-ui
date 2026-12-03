import { ark } from "@ark-ui/react/factory"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const timelineRecipe = sva({
  slots: [
    "root",
    "item",
    "connector",
    "line",
    "indicator",
    "content",
    "title",
    "description",
    "meta",
  ],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      listStyle: "none",
      margin: "0",
      padding: "0",
      width: "100%",
    },
    item: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "24px minmax(0, 1fr)",
      gap: "3",
      pb: "5",
      _last: {
        pb: "0",
        '& [data-slot="line"]': { display: "none" },
      },
    },
    connector: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    line: {
      position: "absolute",
      top: "6",
      bottom: "-5",
      w: "1px",
      bg: "border.default",
    },
    indicator: {
      position: "relative",
      zIndex: "1",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      w: "6",
      h: "6",
      borderRadius: "full",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.panel",
      color: "fg.muted",
      flexShrink: 0,
      '&[data-tone="emerald"]': {
        bg: "status.emerald.bg",
        borderColor: "status.emerald.border",
        color: "status.emerald.fg",
      },
      '&[data-tone="amber"]': {
        bg: "status.amber.bg",
        borderColor: "status.amber.border",
        color: "status.amber.fg",
      },
      '&[data-tone="crimson"]': {
        bg: "status.crimson.bg",
        borderColor: "status.crimson.border",
        color: "status.crimson.fg",
      },
    },
    content: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      pt: "0.5",
    },
    title: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
      margin: "0",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
      margin: "0",
    },
    meta: {
      fontFamily: "mono",
      fontSize: "2xs",
      color: "fg.subtle",
      fontVariantNumeric: "tabular-nums",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(timelineRecipe)

const Root = withProvider(ark.ol, "root")
const Item = withContext(ark.li, "item")
const Connector = withContext(ark.div, "connector")
const Line = withContext(ark.span, "line")
const Indicator = withContext(ark.span, "indicator")
const Content = withContext(ark.div, "content")
const Title = withContext(ark.p, "title")
const Description = withContext(ark.p, "description")
const Meta = withContext(ark.time, "meta")

export type TimelineRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TimelineItemData {
  /** Optional stable identifier. */
  id?: string
  /** Event headline. */
  title: ReactNode
  /** Optional supporting event description. */
  description?: ReactNode
  /** Optional timestamp or version label. */
  meta?: ReactNode
  /** Optional icon inside the circular indicator. */
  icon?: ReactNode
  /** Semantic tone for the timeline node indicator. @default "neutral" */
  tone?: "neutral" | "emerald" | "amber" | "crimson"
}

export interface TimelineProps {
  /** Chronological timeline entries. */
  items: readonly TimelineItemData[]
}

function TimelineBase({ items }: TimelineProps) {
  return (
    <Root>
      {items.map((item, index) => (
        <Item key={item.id ?? String(index)}>
          <Connector>
            <Indicator data-tone={item.tone === "neutral" ? undefined : item.tone}>
              {item.icon}
            </Indicator>
            <Line data-slot="line" />
          </Connector>
          <Content>
            <Title>{item.title}</Title>
            {item.description ? <Description>{item.description}</Description> : null}
            {item.meta ? <Meta>{item.meta}</Meta> : null}
          </Content>
        </Item>
      ))}
    </Root>
  )
}

export const Timeline = Object.assign(TimelineBase, {
  Root,
  Item,
  Connector,
  Line,
  Indicator,
  Content,
  Title,
  Description,
  Meta,
})
