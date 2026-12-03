import type { ReactNode } from "react"
import { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const hoverCardRecipe = sva({
  slots: ["trigger", "positioner", "content"],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      fontSize: "sm",
      fontWeight: "600",
      color: "accent.hover",
      textDecoration: "underline",
      textUnderlineOffset: "3px",
      cursor: "pointer",
    },
    positioner: { zIndex: 50 },
    content: {
      width: "280px",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "4",
      color: "fg.default",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
  },
})

const { withRootProvider, withContext } = createSlotRecipeContext(hoverCardRecipe)

const Root = withRootProvider(ArkHoverCard.Root)
const Trigger = withContext(ArkHoverCard.Trigger, "trigger")
const Positioner = withContext(ArkHoverCard.Positioner, "positioner")
const Content = withContext(ArkHoverCard.Content, "content")

export type HoverCardRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface HoverCardProps {
  /** Anchor element or label hovered to preview the card. */
  trigger: ReactNode
  /** Rich preview card body. */
  children: ReactNode
  /** Delay in milliseconds before opening. @default 250 */
  openDelay?: number
  /** Delay in milliseconds before closing. @default 150 */
  closeDelay?: number
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
}

function HoverCardBase({
  trigger,
  children,
  openDelay = 250,
  closeDelay = 150,
  open,
  defaultOpen,
  onOpenChange,
}: HoverCardProps) {
  return (
    <Root
      openDelay={openDelay}
      closeDelay={closeDelay}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
    >
      <Trigger>{trigger}</Trigger>
      <Positioner>
        <Content>{children}</Content>
      </Positioner>
    </Root>
  )
}

export const HoverCard = Object.assign(HoverCardBase, {
  Root,
  Trigger,
  Positioner,
  Content,
})
