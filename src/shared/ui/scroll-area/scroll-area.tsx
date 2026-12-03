import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const scrollAreaRecipe = sva({
  slots: ["root", "viewport", "content", "scrollbar", "thumb", "corner"],
  base: {
    root: {
      position: "relative",
      width: "100%",
      height: "180px",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      bg: "bg.canvas",
      overflow: "hidden",
    },
    viewport: {
      width: "100%",
      height: "100%",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": { display: "none" },
    },
    content: {
      p: "3",
    },
    scrollbar: {
      display: "flex",
      userSelect: "none",
      touchAction: "none",
      p: "0.5",
      bg: "transparent",
      transition: "background-color 150ms ease",
      '&[data-orientation="vertical"]': {
        width: "2.5",
      },
      '&[data-orientation="horizontal"]': {
        flexDirection: "column",
        height: "2.5",
      },
    },
    thumb: {
      flex: "1",
      borderRadius: "full",
      bg: "border.strong",
      _hover: { bg: "fg.muted" },
    },
    corner: {
      bg: "transparent",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(scrollAreaRecipe)

const Root = withProvider(ArkScrollArea.Root, "root")
const Viewport = withContext(ArkScrollArea.Viewport, "viewport")
const Content = withContext(ArkScrollArea.Content, "content")
const Scrollbar = withContext(ArkScrollArea.Scrollbar, "scrollbar")
const Thumb = withContext(ArkScrollArea.Thumb, "thumb")
const Corner = withContext(ArkScrollArea.Corner, "corner")

export type ScrollAreaRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ScrollAreaProps {
  /** Scrollable body content. */
  children: ReactNode
  /** Which scrollbars to render. @default "vertical" */
  orientation?: "vertical" | "horizontal" | "both"
}

function ScrollAreaBase({ children, orientation = "vertical" }: ScrollAreaProps) {
  const showVertical = orientation === "vertical" || orientation === "both"
  const showHorizontal = orientation === "horizontal" || orientation === "both"

  return (
    <Root>
      <Viewport>
        <Content>{children}</Content>
      </Viewport>
      {showVertical ? (
        <Scrollbar orientation="vertical">
          <Thumb />
        </Scrollbar>
      ) : null}
      {showHorizontal ? (
        <Scrollbar orientation="horizontal">
          <Thumb />
        </Scrollbar>
      ) : null}
      {orientation === "both" ? <Corner /> : null}
    </Root>
  )
}

export const ScrollArea = Object.assign(ScrollAreaBase, {
  Root,
  Viewport,
  Content,
  Scrollbar,
  Thumb,
  Corner,
})
