import { Progress as ArkProgress } from "@ark-ui/react/progress"
import type { ReactNode } from "react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const progressRecipe = sva({
  slots: ["root", "label", "valueText", "track", "range"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    valueText: { fontFamily: "mono", fontSize: "xs", color: "accent.hover" },
    track: {
      width: "100%",
      h: "2",
      bg: "bg.muted",
      borderRadius: "sm",
      overflow: "hidden",
    },
    range: {
      h: "100%",
      bg: "accent.default",
      transition: "width 180ms ease",
    },
  },
  variants: {
    tone: {
      accent: { range: { bg: "accent.default" } },
      warning: { range: { bg: "status.warning" } },
      danger: { range: { bg: "status.danger" } },
    },
  },
  defaultVariants: {
    tone: "accent",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(progressRecipe)

const Root = withProvider(ArkProgress.Root, "root")
const Label = withContext(ArkProgress.Label, "label")
const ValueText = withContext(ArkProgress.ValueText, "valueText")
const Track = withContext(ArkProgress.Track, "track")
const Range = withContext(ArkProgress.Range, "range")

const headerRowClass = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})

export type ProgressRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ProgressProps {
  /** Controlled progress value (pass `null` for indeterminate state). */
  value?: number | null
  /** Initial progress value for uncontrolled usage. */
  defaultValue?: number | null
  /** Minimum value of the range. @default 0 */
  min?: number
  /** Maximum value of the range. @default 100 */
  max?: number
  /** Optional label displayed above the progress bar. */
  label?: ReactNode
  /** Whether to display the formatted percentage beside the label. @default true */
  showValueText?: boolean
  /** Fill tone for the progress indicator. @default "accent" */
  tone?: "accent" | "warning" | "danger"
}

function ProgressBase({
  value,
  defaultValue,
  min = 0,
  max = 100,
  label,
  showValueText = true,
  tone = "accent",
}: ProgressProps) {
  return (
    <Root value={value} defaultValue={defaultValue} min={min} max={max} tone={tone}>
      {label || showValueText ? (
        <div className={headerRowClass}>
          {label ? <Label>{label}</Label> : <span />}
          {showValueText ? <ValueText /> : null}
        </div>
      ) : null}
      <Track>
        <Range />
      </Track>
    </Root>
  )
}

export const Progress = Object.assign(ProgressBase, {
  Root,
  Label,
  ValueText,
  Track,
  Range,
})
