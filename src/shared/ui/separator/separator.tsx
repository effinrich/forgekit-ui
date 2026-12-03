import { ark } from "@ark-ui/react/factory"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const separatorRecipe = sva({
  slots: ["root", "line", "label"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "3",
    },
    line: {
      flex: "1",
      border: "none",
      margin: "0",
    },
    label: {
      fontFamily: "mono",
      fontSize: "2xs",
      fontWeight: "600",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "fg.subtle",
      whiteSpace: "nowrap",
    },
  },
  variants: {
    orientation: {
      horizontal: {
        root: { width: "100%", flexDirection: "row" },
        line: { height: "1px", width: "100%" },
      },
      vertical: {
        root: { height: "100%", minH: "4", flexDirection: "column" },
        line: { width: "1px", height: "100%" },
      },
    },
    tone: {
      subtle: {
        line: { bg: "border.subtle" },
      },
      default: {
        line: { bg: "border.default" },
      },
      strong: {
        line: { bg: "border.strong" },
      },
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    tone: "default",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(separatorRecipe)

const Root = withProvider(ark.div, "root")
const Line = withContext(ark.hr, "line")
const Label = withContext(ark.span, "label")

export type SeparatorRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SeparatorProps {
  /** Axis orientation of the divider line. @default "horizontal" */
  orientation?: "horizontal" | "vertical"
  /** Border emphasis tone. @default "default" */
  tone?: "subtle" | "default" | "strong"
  /** Optional centered label rendered between two divider lines. */
  label?: ReactNode
  /** Alternative centered label content. */
  children?: ReactNode
}

function SeparatorBase({
  orientation = "horizontal",
  tone = "default",
  label,
  children,
}: SeparatorProps) {
  const content = label ?? children
  return (
    <Root orientation={orientation} tone={tone}>
      <Line />
      {content !== undefined && content !== null ? (
        <>
          <Label>{content}</Label>
          <Line />
        </>
      ) : null}
    </Root>
  )
}

export const Separator = Object.assign(SeparatorBase, {
  Root,
  Line,
  Label,
})
