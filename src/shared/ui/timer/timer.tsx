import { Timer as ArkTimer } from "@ark-ui/react/timer"
import { Pause, Play, RotateCcw } from "lucide-react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const timerRecipe = sva({
  slots: ["root", "area", "item", "separator", "control", "actionTrigger"],
  base: {
    root: {
      display: "inline-flex",
      flexDirection: "column",
      gap: "3",
    },
    area: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      px: "3.5",
      py: "2.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      fontFamily: "mono",
      fontVariantNumeric: "tabular-nums",
    },
    item: {
      minW: "8",
      textAlign: "center",
      fontSize: "xl",
      fontWeight: "700",
      color: "fg.strong",
      lineHeight: "1",
    },
    separator: {
      fontSize: "lg",
      fontWeight: "600",
      color: "fg.subtle",
      lineHeight: "1",
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
    },
    actionTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1.5",
      h: "8",
      px: "3",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.default",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong", color: "fg.strong" },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
      "&[hidden]": { display: "none" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(timerRecipe)

const Root = withProvider(ArkTimer.Root, "root")
const Area = withContext(ArkTimer.Area, "area")
const Item = withContext(ArkTimer.Item, "item")
const Separator = withContext(ArkTimer.Separator, "separator")
const Control = withContext(ArkTimer.Control, "control")
const ActionTrigger = withContext(ArkTimer.ActionTrigger, "actionTrigger")

export type TimerRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TimerProps {
  /** Count down instead of up. @default false */
  countdown?: boolean
  /** Starting time in milliseconds. @default 0 */
  startMs?: number
  /** Optional target completion time in milliseconds. */
  targetMs?: number
  /** Start ticking immediately on mount. @default false */
  autoStart?: boolean
  /** Include hours segment before minutes and seconds. @default false */
  showHours?: boolean
  /** Render Start/Pause/Resume/Reset action controls. @default true */
  showControls?: boolean
  /** Callback fired when timer reaches its target. */
  onComplete?: () => void
}

function TimerBase({
  countdown = false,
  startMs = 0,
  targetMs,
  autoStart = false,
  showHours = false,
  showControls = true,
  onComplete,
}: TimerProps) {
  return (
    <Root
      countdown={countdown}
      startMs={startMs}
      targetMs={targetMs}
      autoStart={autoStart}
      onComplete={onComplete}
    >
      <Area>
        {showHours ? (
          <>
            <Item type="hours" />
            <Separator>:</Separator>
          </>
        ) : null}
        <Item type="minutes" />
        <Separator>:</Separator>
        <Item type="seconds" />
      </Area>
      {showControls ? (
        <Control>
          <ActionTrigger action="start">
            <Play size={14} aria-hidden="true" />
            <span>Start</span>
          </ActionTrigger>
          <ActionTrigger action="pause">
            <Pause size={14} aria-hidden="true" />
            <span>Pause</span>
          </ActionTrigger>
          <ActionTrigger action="resume">
            <Play size={14} aria-hidden="true" />
            <span>Resume</span>
          </ActionTrigger>
          <ActionTrigger action="reset">
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </ActionTrigger>
        </Control>
      ) : null}
    </Root>
  )
}

export const Timer = Object.assign(TimerBase, {
  Root,
  Area,
  Item,
  Separator,
  Control,
  ActionTrigger,
  Context: ArkTimer.Context,
})
