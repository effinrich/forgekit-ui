import type { ReactNode } from "react"
import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible"
import { ChevronDown } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const collapsibleRecipe = sva({
  slots: ["root", "trigger", "indicator", "content"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      bg: "bg.panel",
      overflow: "hidden",
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      px: "4",
      py: "3",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "-2px",
      },
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      color: "fg.muted",
      transition: "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
      '&[data-state="open"]': { transform: "rotate(180deg)", color: "accent.hover" },
    },
    content: {
      px: "4",
      pb: "3.5",
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.6",
      overflow: "hidden",
      '&[data-state="open"]': {
        animation: "collapseDown 200ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      '&[data-state="closed"]': {
        animation: "collapseUp 160ms cubic-bezier(0.4, 0, 1, 1) forwards",
      },
      "&[hidden]": { display: "none" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(collapsibleRecipe)

const Root = withProvider(ArkCollapsible.Root, "root")
const Trigger = withContext(ArkCollapsible.Trigger, "trigger")
const Indicator = withContext(ArkCollapsible.Indicator, "indicator")
const Content = withContext(ArkCollapsible.Content, "content")

export type CollapsibleRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface CollapsibleProps {
  /** Header button label or node that toggles the collapsible panel. */
  trigger: ReactNode
  /** Collapsible panel body content. */
  children: ReactNode
  /** Controlled expanded state. */
  open?: boolean
  /** Uncontrolled initial expanded state. */
  defaultOpen?: boolean
  /** Called whenever expanded state toggles. */
  onOpenChange?: (open: boolean) => void
  /** Disables expanding/collapsing. */
  disabled?: boolean
  /** Additional Panda CSS class name. */
  className?: string
}

function CollapsibleBase({
  trigger,
  children,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  className,
}: CollapsibleProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
      disabled={disabled}
      className={className}
    >
      <Trigger>
        <span>{trigger}</span>
        <Indicator>
          <ChevronDown className={iconSm} aria-hidden="true" />
        </Indicator>
      </Trigger>
      <Content>{children}</Content>
    </Root>
  )
}

export const Collapsible = Object.assign(CollapsibleBase, {
  Root,
  Trigger,
  Indicator,
  Content,
})
