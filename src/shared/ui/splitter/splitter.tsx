import { Splitter as ArkSplitter } from "@ark-ui/react/splitter"
import { Fragment, type ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const splitterRecipe = sva({
  slots: ["root", "panel", "resizeTrigger"],
  base: {
    root: {
      display: "flex",
      width: "100%",
      minH: "32",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      overflow: "hidden",
      bg: "bg.panel",
    },
    panel: {
      p: "4",
      fontSize: "xs",
      color: "fg.default",
      overflow: "auto",
    },
    resizeTrigger: {
      w: "1.5",
      bg: "border.default",
      cursor: "col-resize",
      transition: "background-color 150ms ease",
      _hover: { bg: "accent.default" },
      "&[data-dragging]": { bg: "accent.hover" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(splitterRecipe)

const Root = withProvider(ArkSplitter.Root, "root")
const Panel = withContext(ArkSplitter.Panel, "panel")
const ResizeTrigger = withContext(ArkSplitter.ResizeTrigger, "resizeTrigger")

export type SplitterRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SplitterPanelItem {
  /** Unique panel identifier. */
  id: string
  /** Rendered panel body. */
  content: ReactNode
  /** Minimum percentage size constraint. */
  minSize?: number
  /** Maximum percentage size constraint. */
  maxSize?: number
}

export interface SplitterProps {
  /** Ordered panels separated by draggable resize handles. */
  panels: readonly SplitterPanelItem[]
  /** Controlled panel percentage sizes. */
  size?: number[]
  /** Initial panel percentage sizes. */
  defaultSize?: number[]
  /** Callback fired as panels resize. */
  onSizeChange?: (size: number[]) => void
  /** Split axis direction. @default "horizontal" */
  orientation?: "horizontal" | "vertical"
}

function SplitterBase({
  panels,
  size,
  defaultSize,
  onSizeChange,
  orientation = "horizontal",
}: SplitterProps) {
  const panelConfig = panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize }))

  return (
    <Root
      panels={panelConfig}
      size={size}
      defaultSize={defaultSize}
      orientation={orientation}
      onResize={onSizeChange ? (details) => onSizeChange(details.size) : undefined}
    >
      {panels.map((panel, index) => (
        <Fragment key={panel.id}>
          <Panel id={panel.id}>{panel.content}</Panel>
          {index < panels.length - 1 ? (
            <ResizeTrigger
              id={`${panel.id}:${panels[index + 1].id}`}
              aria-label={`Resize ${panel.id} and ${panels[index + 1].id}`}
            />
          ) : null}
        </Fragment>
      ))}
    </Root>
  )
}

export const Splitter = Object.assign(SplitterBase, {
  Root,
  Panel,
  ResizeTrigger,
})
