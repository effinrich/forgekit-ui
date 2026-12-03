import type { ReactNode } from "react"
import { Steps as ArkSteps } from "@ark-ui/react/steps"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const stepsRecipe = sva({
  slots: [
    "root",
    "list",
    "item",
    "trigger",
    "indicator",
    "separator",
    "content",
    "completedContent",
    "prevTrigger",
    "nextTrigger",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "4", width: "100%" },
    list: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2", width: "100%" },
    item: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      flex: "1",
      _last: { flex: "0 0 auto" },
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      "&[data-current]": { color: "fg.strong" },
      "&[data-complete]": { color: "accent.hover" },
    },
    indicator: {
      w: "6",
      h: "6",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "sm",
      fontFamily: "mono",
      fontSize: "xs",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      "&[data-current]": { borderColor: "accent.default", color: "accent.hover" },
      "&[data-complete]": {
        bg: "accent.default",
        borderColor: "accent.default",
        color: "accent.fg",
      },
    },
    separator: {
      flex: "1",
      h: "1px",
      bg: "border.default",
      "&[data-complete]": { bg: "accent.default" },
    },
    content: {
      p: "3.5",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      fontSize: "xs",
      color: "fg.default",
    },
    completedContent: {
      p: "3.5",
      bg: "accent.subtle",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "accent.default",
      borderRadius: "md",
      fontSize: "xs",
      color: "accent.hover",
    },
    prevTrigger: {
      px: "3",
      py: "1.5",
      fontSize: "xs",
      fontWeight: "600",
      borderRadius: "md",
      bg: "bg.panel",
      color: "fg.default",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
      _disabled: { opacity: 0.45, cursor: "not-allowed" },
    },
    nextTrigger: {
      px: "3",
      py: "1.5",
      fontSize: "xs",
      fontWeight: "600",
      borderRadius: "md",
      bg: "accent.default",
      color: "accent.fg",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "accent.default",
      cursor: "pointer",
      _disabled: { opacity: 0.45, cursor: "not-allowed" },
    },
  },
})

const controlsRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})

const { withProvider, withContext } = createSlotRecipeContext(stepsRecipe)

const Root = withProvider(ArkSteps.Root, "root")
const List = withContext(ArkSteps.List, "list")
const Item = withContext(ArkSteps.Item, "item")
const Trigger = withContext(ArkSteps.Trigger, "trigger")
const Indicator = withContext(ArkSteps.Indicator, "indicator")
const Separator = withContext(ArkSteps.Separator, "separator")
const Content = withContext(ArkSteps.Content, "content")
const CompletedContent = withContext(ArkSteps.CompletedContent, "completedContent")
const PrevTrigger = withContext(ArkSteps.PrevTrigger, "prevTrigger")
const NextTrigger = withContext(ArkSteps.NextTrigger, "nextTrigger")

export type StepsRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface StepItemOption {
  title: ReactNode
  content?: ReactNode
}

export interface StepsProps {
  /** Ordered sequence of workflow steps. */
  steps: StepItemOption[]
  /** Controlled 0-indexed active step. */
  step?: number
  /** Uncontrolled initial 0-indexed step. @default 0 */
  defaultStep?: number
  /** Called when the active step index changes. */
  onStepChange?: (step: number) => void
  /** Content shown once the final step is completed. */
  completedContent?: ReactNode
  /** Displays Back / Next navigation buttons below step content. @default true */
  showControls?: boolean
  /** Previous step button label. @default "Back" */
  prevLabel?: string
  /** Next step button label. @default "Next" */
  nextLabel?: string
  /** Restricts jumping ahead to unvisited steps. @default false */
  linear?: boolean
  /** Additional Panda CSS class name. */
  className?: string
}

function StepsBase({
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  completedContent,
  showControls = true,
  prevLabel = "Back",
  nextLabel = "Next",
  linear = false,
  className,
}: StepsProps) {
  return (
    <Root
      count={steps.length}
      step={step}
      defaultStep={step === undefined ? defaultStep : undefined}
      onStepChange={onStepChange ? (details) => onStepChange(details.step) : undefined}
      linear={linear}
      className={className}
    >
      <List>
        {steps.map((item, idx) => (
          <Item key={idx} index={idx}>
            <Trigger>
              <Indicator>{idx + 1}</Indicator>
              <span>{item.title}</span>
            </Trigger>
            {idx < steps.length - 1 ? <Separator /> : null}
          </Item>
        ))}
      </List>
      {steps.map((item, idx) =>
        item.content !== undefined ? (
          <Content key={idx} index={idx}>
            {item.content}
          </Content>
        ) : null,
      )}
      {completedContent ? <CompletedContent>{completedContent}</CompletedContent> : null}
      {showControls ? (
        <div className={controlsRow}>
          <PrevTrigger>{prevLabel}</PrevTrigger>
          <NextTrigger>{nextLabel}</NextTrigger>
        </div>
      ) : null}
    </Root>
  )
}

export const Steps = Object.assign(StepsBase, {
  Root,
  List,
  Item,
  Trigger,
  Indicator,
  Separator,
  Content,
  CompletedContent,
  PrevTrigger,
  NextTrigger,
})
