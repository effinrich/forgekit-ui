import type { ReactNode } from "react"
import { Dialog as ArkDialog } from "@ark-ui/react/dialog"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const dialogRecipe = sva({
  slots: ["backdrop", "positioner", "content", "title", "description", "closeTrigger", "trigger"],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      px: "3.5",
      py: "2",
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
    backdrop: {
      position: "fixed",
      inset: "0",
      bg: "bg.backdrop",
      zIndex: 50,
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    positioner: {
      position: "fixed",
      inset: "0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      p: "4",
      zIndex: 51,
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    content: {
      position: "relative",
      width: "100%",
      maxW: "md",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "5",
      color: "fg.default",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    title: {
      fontFamily: "heading",
      fontSize: "md",
      fontWeight: "600",
      color: "fg.strong",
      mb: "1.5",
    },
    description: {
      fontSize: "sm",
      color: "fg.muted",
      mb: "4",
    },
    closeTrigger: {
      position: "absolute",
      top: "3",
      right: "3",
      p: "1.5",
      borderRadius: "sm",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "4", h: "4" })
const footerRow = css({
  mt: "5",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "2",
})

const { withRootProvider, withContext } = createSlotRecipeContext(dialogRecipe)

const Root = withRootProvider(ArkDialog.Root)
const Trigger = withContext(ArkDialog.Trigger, "trigger")
const Backdrop = withContext(ArkDialog.Backdrop, "backdrop")
const Positioner = withContext(ArkDialog.Positioner, "positioner")
const Content = withContext(ArkDialog.Content, "content")
const Title = withContext(ArkDialog.Title, "title")
const Description = withContext(ArkDialog.Description, "description")
const CloseTrigger = withContext(ArkDialog.CloseTrigger, "closeTrigger")

export type DialogRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface DialogProps {
  /** Optional trigger content rendered inside `<Dialog.Trigger>`. */
  trigger?: ReactNode
  /** Modal heading text. */
  title?: ReactNode
  /** Supporting subtitle rendered under the heading. */
  description?: ReactNode
  /** Modal body content. */
  children?: ReactNode
  /** Optional footer actions rendered at the bottom of the dialog. */
  footer?: ReactNode
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state toggles. */
  onOpenChange?: (open: boolean) => void
  /** Renders the top-right close button. @default true */
  showCloseButton?: boolean
  /** Allows closing when clicking the backdrop. @default true */
  closeOnInteractOutside?: boolean
}

function DialogBase({
  trigger,
  title,
  description,
  children,
  footer,
  open,
  defaultOpen,
  onOpenChange,
  showCloseButton = true,
  closeOnInteractOutside = true,
}: DialogProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
      closeOnInteractOutside={closeOnInteractOutside}
    >
      {trigger ? <Trigger>{trigger}</Trigger> : null}
      <Backdrop />
      <Positioner>
        <Content>
          {title ? <Title>{title}</Title> : null}
          {description ? <Description>{description}</Description> : null}
          {children}
          {footer ? <div className={footerRow}>{footer}</div> : null}
          {showCloseButton ? (
            <CloseTrigger aria-label="Close dialog">
              <X className={iconSm} aria-hidden="true" />
            </CloseTrigger>
          ) : null}
        </Content>
      </Positioner>
    </Root>
  )
}

export const Dialog = Object.assign(DialogBase, {
  Root,
  Trigger,
  Backdrop,
  Positioner,
  Content,
  Title,
  Description,
  CloseTrigger,
})
