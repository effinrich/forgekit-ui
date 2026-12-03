import {
  Tour as ArkTour,
  useTour,
  type TourStepDetails,
  type UseTourReturn,
} from "@ark-ui/react/tour"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tourRecipe = sva({
  slots: [
    "backdrop",
    "spotlight",
    "positioner",
    "content",
    "arrow",
    "arrowTip",
    "title",
    "description",
    "progressText",
    "control",
    "actionTrigger",
    "closeTrigger",
  ],
  base: {
    backdrop: {
      position: "fixed",
      inset: "0",
      zIndex: "50",
      bg: "bg.backdrop",
      "&[hidden]": { display: "none" },
    },
    spotlight: {
      borderRadius: "md",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "accent.default",
      "&[hidden]": { display: "none" },
    },
    positioner: {
      zIndex: "60",
    },
    content: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "2.5",
      w: "80",
      maxW: "calc(100vw - 2rem)",
      p: "4",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.panel",
      color: "fg.default",
      boxShadow: "elevated",
      '&[data-state="open"]': {
        animation: "dialogPopIn 180ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      "&[hidden]": { display: "none" },
    },
    arrow: {
      "--arrow-size": "10px",
      "--arrow-background": "var(--colors-bg-panel)",
    },
    arrowTip: {
      borderTopWidth: "1px",
      borderLeftWidth: "1px",
      borderColor: "border.strong",
    },
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong",
      pr: "6",
      margin: "0",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
      margin: "0",
    },
    progressText: {
      fontFamily: "mono",
      fontSize: "2xs",
      color: "fg.subtle",
      fontVariantNumeric: "tabular-nums",
    },
    control: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "2",
      pt: "2",
      mt: "1",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.subtle",
    },
    actionTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "7",
      px: "2.5",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.subtle",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "accent.default", borderColor: "accent.default", color: "accent.fg" },
    },
    closeTrigger: {
      position: "absolute",
      top: "3",
      right: "3",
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
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })
const actionsGroup = css({ display: "inline-flex", alignItems: "center", gap: "1.5" })

const { withRootProvider, withContext } = createSlotRecipeContext(tourRecipe)

const Root = withRootProvider(ArkTour.Root)
const Backdrop = withContext(ArkTour.Backdrop, "backdrop")
const Spotlight = withContext(ArkTour.Spotlight, "spotlight")
const Positioner = withContext(ArkTour.Positioner, "positioner")
const Content = withContext(ArkTour.Content, "content")
const Arrow = withContext(ArkTour.Arrow, "arrow")
const ArrowTip = withContext(ArkTour.ArrowTip, "arrowTip")
const Title = withContext(ArkTour.Title, "title")
const Description = withContext(ArkTour.Description, "description")
const ProgressText = withContext(ArkTour.ProgressText, "progressText")
const Control = withContext(ArkTour.Control, "control")
const ActionTrigger = withContext(ArkTour.ActionTrigger, "actionTrigger")
const CloseTrigger = withContext(ArkTour.CloseTrigger, "closeTrigger")

export type TourRootProps = NoInlineStyle<ComponentProps<typeof Root>>
export type { TourStepDetails }
export { useTour }

export interface TourProps {
  /** Tour controller returned by `useTour({ steps })`. */
  tour: UseTourReturn
}

function TourBase({ tour }: TourProps) {
  return (
    <Root tour={tour}>
      <Backdrop />
      <Spotlight />
      <Positioner>
        <Content>
          <Arrow>
            <ArrowTip />
          </Arrow>
          <Title />
          <Description />
          <Control>
            <ProgressText />
            <ArkTour.Actions>
              {(actions) => (
                <div className={actionsGroup}>
                  {actions.map((action) => (
                    <ActionTrigger key={action.label} action={action}>
                      {action.label}
                    </ActionTrigger>
                  ))}
                </div>
              )}
            </ArkTour.Actions>
          </Control>
          <CloseTrigger aria-label="Close tour">
            <X className={iconSm} aria-hidden="true" />
          </CloseTrigger>
        </Content>
      </Positioner>
    </Root>
  )
}

export const Tour = Object.assign(TourBase, {
  Root,
  Backdrop,
  Spotlight,
  Positioner,
  Content,
  Arrow,
  ArrowTip,
  Title,
  Description,
  ProgressText,
  Control,
  Actions: ArkTour.Actions,
  ActionTrigger,
  CloseTrigger,
  Context: ArkTour.Context,
})
