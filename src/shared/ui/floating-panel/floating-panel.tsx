import type { ReactNode } from "react"
import { FloatingPanel as ArkFloatingPanel } from "@ark-ui/react/floating-panel"
import { GripHorizontal, Maximize2, Minimize2, Minus, X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const floatingPanelRecipe = sva({
  slots: [
    "trigger",
    "positioner",
    "content",
    "header",
    "dragTrigger",
    "title",
    "control",
    "stageTrigger",
    "closeTrigger",
    "body",
    "resizeTrigger",
  ],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      h: "9",
      px: "3.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
    positioner: {
      zIndex: "45",
    },
    content: {
      display: "flex",
      flexDirection: "column",
      minW: "72",
      minH: "40",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      borderRadius: "md",
      boxShadow: "elevated",
      overflow: "hidden",
      "&[hidden]": { display: "none" },
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      px: "3",
      py: "2",
      bg: "bg.subtle",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
      userSelect: "none",
    },
    dragTrigger: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      flex: "1",
      cursor: "grab",
      _active: { cursor: "grabbing" },
    },
    title: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
      margin: "0",
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
    },
    stageTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "6",
      w: "6",
      borderRadius: "sm",
      border: "none",
      bg: "transparent",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { bg: "bg.panel", color: "fg.strong" },
    },
    closeTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "6",
      w: "6",
      borderRadius: "sm",
      border: "none",
      bg: "transparent",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { bg: "status.crimson.bg", color: "status.crimson.fg" },
    },
    body: {
      flex: "1",
      p: "3.5",
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
      overflowY: "auto",
    },
    resizeTrigger: {
      position: "absolute",
      '&[data-axis="se"]': {
        right: "0",
        bottom: "0",
        w: "3",
        h: "3",
        cursor: "nwse-resize",
      },
      '&[data-axis="e"]': {
        right: "0",
        top: "2",
        bottom: "2",
        w: "1.5",
        cursor: "ew-resize",
      },
      '&[data-axis="s"]': {
        bottom: "0",
        left: "2",
        right: "2",
        h: "1.5",
        cursor: "ns-resize",
      },
    },
  },
})

const iconXs = css({ w: "3.5", h: "3.5" })

const { withRootProvider, withContext } = createSlotRecipeContext(floatingPanelRecipe)

const Root = withRootProvider(ArkFloatingPanel.Root)
const Trigger = withContext(ArkFloatingPanel.Trigger, "trigger")
const Positioner = withContext(ArkFloatingPanel.Positioner, "positioner")
const Content = withContext(ArkFloatingPanel.Content, "content")
const Header = withContext(ArkFloatingPanel.Header, "header")
const DragTrigger = withContext(ArkFloatingPanel.DragTrigger, "dragTrigger")
const Title = withContext(ArkFloatingPanel.Title, "title")
const Control = withContext(ArkFloatingPanel.Control, "control")
const StageTrigger = withContext(ArkFloatingPanel.StageTrigger, "stageTrigger")
const CloseTrigger = withContext(ArkFloatingPanel.CloseTrigger, "closeTrigger")
const Body = withContext(ArkFloatingPanel.Body, "body")
const ResizeTrigger = withContext(ArkFloatingPanel.ResizeTrigger, "resizeTrigger")

export type FloatingPanelRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface FloatingPanelProps {
  /** Trigger label or element to open the floating panel. */
  trigger?: ReactNode
  /** Panel title rendered in the draggable header bar. */
  title: ReactNode
  /** Panel body content. */
  children?: ReactNode
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Enables dragging via the header handle. @default true */
  draggable?: boolean
  /** Enables corner and edge resize handles. @default true */
  resizable?: boolean
}

function FloatingPanelBase({
  trigger,
  title,
  children,
  open,
  defaultOpen,
  onOpenChange,
  draggable = true,
  resizable = true,
}: FloatingPanelProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
      draggable={draggable}
      resizable={resizable}
    >
      {trigger ? <Trigger>{trigger}</Trigger> : null}
      <Positioner>
        <Content>
          <Header>
            <DragTrigger>
              <GripHorizontal className={iconXs} aria-hidden="true" />
              <Title>{title}</Title>
            </DragTrigger>
            <Control>
              <StageTrigger stage="minimized" aria-label="Minimize panel">
                <Minus className={iconXs} aria-hidden="true" />
              </StageTrigger>
              <StageTrigger stage="maximized" aria-label="Maximize panel">
                <Maximize2 className={iconXs} aria-hidden="true" />
              </StageTrigger>
              <StageTrigger stage="default" aria-label="Restore panel">
                <Minimize2 className={iconXs} aria-hidden="true" />
              </StageTrigger>
              <CloseTrigger aria-label="Close panel">
                <X className={iconXs} aria-hidden="true" />
              </CloseTrigger>
            </Control>
          </Header>
          <Body>{children}</Body>
          {resizable ? (
            <>
              <ResizeTrigger axis="e" />
              <ResizeTrigger axis="s" />
              <ResizeTrigger axis="se" />
            </>
          ) : null}
        </Content>
      </Positioner>
    </Root>
  )
}

export const FloatingPanel = Object.assign(FloatingPanelBase, {
  Root,
  Trigger,
  Positioner,
  Content,
  Header,
  DragTrigger,
  Title,
  Control,
  StageTrigger,
  CloseTrigger,
  Body,
  ResizeTrigger,
  Context: ArkFloatingPanel.Context,
})
