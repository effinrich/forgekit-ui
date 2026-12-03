import { ark } from "@ark-ui/react/factory"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const statusRecipe = sva({
  slots: ["root", "dot", "pulse", "label"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.default",
    },
    dot: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "full",
      flexShrink: 0,
    },
    pulse: {
      position: "absolute",
      inset: "0",
      borderRadius: "full",
      animation: "statusPulse 1.6s cubic-bezier(0, 0, 0.2, 1) infinite",
    },
    label: {
      lineHeight: "1.2",
    },
  },
  variants: {
    tone: {
      neutral: {
        dot: { bg: "fg.subtle" },
        pulse: { bg: "fg.subtle" },
      },
      emerald: {
        dot: { bg: "accent.default" },
        pulse: { bg: "accent.default" },
      },
      amber: {
        dot: { bg: "warning.default" },
        pulse: { bg: "warning.default" },
      },
      crimson: {
        dot: { bg: "danger.default" },
        pulse: { bg: "danger.default" },
      },
    },
    size: {
      sm: {
        root: { fontSize: "2xs" },
        dot: { h: "2", w: "2" },
      },
      md: {
        root: { fontSize: "xs" },
        dot: { h: "2.5", w: "2.5" },
      },
    },
  },
  defaultVariants: {
    tone: "emerald",
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(statusRecipe)

const Root = withProvider(ark.span, "root")
const Dot = withContext(ark.span, "dot")
const Pulse = withContext(ark.span, "pulse")
const Label = withContext(ark.span, "label")

export type StatusRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface StatusProps {
  /** Status text displayed beside the indicator dot. */
  label?: ReactNode
  /** Alternative label children. */
  children?: ReactNode
  /** Semantic status color tone. @default "emerald" */
  tone?: "neutral" | "emerald" | "amber" | "crimson"
  /** Indicator dot and label size scale. @default "md" */
  size?: "sm" | "md"
  /** Enables a pulsing outer ring on the status dot. @default false */
  pulse?: boolean
}

function StatusBase({
  label,
  children,
  tone = "emerald",
  size = "md",
  pulse = false,
}: StatusProps) {
  const content = label ?? children
  return (
    <Root tone={tone} size={size}>
      <Dot aria-hidden="true">{pulse ? <Pulse /> : null}</Dot>
      {content !== undefined && content !== null ? <Label>{content}</Label> : null}
    </Root>
  )
}

export const Status = Object.assign(StatusBase, {
  Root,
  Dot,
  Pulse,
  Label,
})
