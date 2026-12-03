import type { ReactNode } from "react"
import { Popover as ArkPopover } from "@ark-ui/react/popover"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const popoverRecipe = sva({
  slots: ["trigger", "positioner", "content", "title", "description", "closeTrigger"],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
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
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
    positioner: { zIndex: 50 },
    content: {
      position: "relative",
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
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong",
      mb: "1",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
    },
    closeTrigger: {
      position: "absolute",
      top: "2",
      right: "2",
      p: "1",
      borderRadius: "sm",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withRootProvider, withContext } = createSlotRecipeContext(popoverRecipe)

const Root = withRootProvider(ArkPopover.Root)
const Trigger = withContext(ArkPopover.Trigger, "trigger")
const Positioner = withContext(ArkPopover.Positioner, "positioner")
const Content = withContext(ArkPopover.Content, "content")
const Title = withContext(ArkPopover.Title, "title")
const Description = withContext(ArkPopover.Description, "description")
const CloseTrigger = withContext(ArkPopover.CloseTrigger, "closeTrigger")

export type PopoverRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface PopoverProps {
  /** Trigger element or label rendered inside `<Popover.Trigger>`. */
  trigger: ReactNode
  /** Optional popover title. */
  title?: ReactNode
  /** Optional popover description. */
  description?: ReactNode
  /** Popover body content. */
  children?: ReactNode
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Renders the top-right close button. @default true */
  showCloseButton?: boolean
}

function PopoverBase({
  trigger,
  title,
  description,
  children,
  open,
  defaultOpen,
  onOpenChange,
  showCloseButton = true,
}: PopoverProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
    >
      <Trigger>{trigger}</Trigger>
      <Positioner>
        <Content>
          {title ? <Title>{title}</Title> : null}
          {description ? <Description>{description}</Description> : null}
          {children}
          {showCloseButton ? (
            <CloseTrigger aria-label="Close popover">
              <X className={iconSm} aria-hidden="true" />
            </CloseTrigger>
          ) : null}
        </Content>
      </Positioner>
    </Root>
  )
}

export const Popover = Object.assign(PopoverBase, {
  Root,
  Trigger,
  Positioner,
  Content,
  Title,
  Description,
  CloseTrigger,
})
