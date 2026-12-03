import type { ReactNode } from "react"
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tooltipRecipe = sva({
  slots: ["trigger", "positioner", "content"],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      px: "2.5",
      py: "1.5",
      fontSize: "xs",
      fontWeight: "500",
      borderRadius: "md",
      bg: "bg.panel",
      color: "fg.default",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
    },
    positioner: { zIndex: 55 },
    content: {
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      bg: "bg.subtle",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "500",
      maxW: "xs",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
  },
})

const { withRootProvider, withContext } = createSlotRecipeContext(tooltipRecipe)

const Root = withRootProvider(ArkTooltip.Root)
const Trigger = withContext(ArkTooltip.Trigger, "trigger")
const Positioner = withContext(ArkTooltip.Positioner, "positioner")
const Content = withContext(ArkTooltip.Content, "content")

export type TooltipRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TooltipProps {
  /** Tooltip text or node shown on hover/focus. */
  content: ReactNode
  /** Trigger element or label that activates the tooltip. */
  children: ReactNode
  /** Delay in milliseconds before opening. @default 200 */
  openDelay?: number
  /** Delay in milliseconds before closing. @default 100 */
  closeDelay?: number
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Disables the tooltip without unmounting children. */
  disabled?: boolean
}

function TooltipBase({
  content,
  children,
  openDelay = 200,
  closeDelay = 100,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
}: TooltipProps) {
  return (
    <Root
      openDelay={openDelay}
      closeDelay={closeDelay}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
      disabled={disabled}
    >
      <Trigger>{children}</Trigger>
      <Positioner>
        <Content>{content}</Content>
      </Positioner>
    </Root>
  )
}

export const Tooltip = Object.assign(TooltipBase, {
  Root,
  Trigger,
  Positioner,
  Content,
})
