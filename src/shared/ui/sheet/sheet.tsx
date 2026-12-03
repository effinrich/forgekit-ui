import type { ReactNode } from "react"
import { Dialog as ArkDialog } from "@ark-ui/react/dialog"
import { ark } from "@ark-ui/react/factory"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const sheetRecipe = sva({
  slots: [
    "trigger",
    "backdrop",
    "positioner",
    "content",
    "handle",
    "header",
    "title",
    "description",
    "body",
    "footer",
    "closeTrigger",
  ],
  base: {
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "2",
      h: "9",
      px: "3.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
    backdrop: {
      position: "fixed",
      inset: "0",
      zIndex: "50",
      bg: "bg.backdrop",
      '&[data-state="open"]': { animation: "overlayFadeIn 180ms ease-out" },
      '&[data-state="closed"]': { animation: "overlayFadeOut 150ms ease-in forwards" },
      "&[hidden]": { display: "none" },
    },
    positioner: {
      position: "fixed",
      inset: "0",
      zIndex: "55",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      pointerEvents: "none",
    },
    content: {
      position: "relative",
      pointerEvents: "auto",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      maxW: "xl",
      maxH: "85vh",
      bg: "bg.panel",
      borderTopWidth: "1px",
      borderLeftWidth: "1px",
      borderRightWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      borderTopRadius: "lg",
      boxShadow: "elevated",
      overflow: "hidden",
      '&[data-state="open"]': {
        animation: "drawerSlideInBottom 240ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      '&[data-state="closed"]': {
        animation: "drawerSlideOutBottom 180ms cubic-bezier(0.4, 0, 1, 1) forwards",
      },
      "&[hidden]": { display: "none" },
    },
    handle: {
      mx: "auto",
      mt: "2.5",
      mb: "1",
      w: "10",
      h: "1",
      borderRadius: "full",
      bg: "border.strong",
      flexShrink: 0,
    },
    header: {
      px: "5",
      pt: "3",
      pb: "3",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
    },
    title: {
      fontFamily: "heading",
      fontSize: "md",
      fontWeight: "600",
      color: "fg.strong",
      margin: "0",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      mt: "1",
      margin: "0",
    },
    body: {
      flex: "1",
      overflowY: "auto",
      p: "5",
      fontSize: "sm",
      color: "fg.default",
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "2",
      px: "5",
      py: "3.5",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default",
      bg: "bg.subtle",
    },
    closeTrigger: {
      position: "absolute",
      top: "3.5",
      right: "4",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "7",
      w: "7",
      borderRadius: "sm",
      border: "none",
      bg: "transparent",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "4", h: "4" })

const { withRootProvider, withContext } = createSlotRecipeContext(sheetRecipe)

const Root = withRootProvider(ArkDialog.Root)
const Trigger = withContext(ArkDialog.Trigger, "trigger")
const Backdrop = withContext(ArkDialog.Backdrop, "backdrop")
const Positioner = withContext(ArkDialog.Positioner, "positioner")
const Content = withContext(ArkDialog.Content, "content")
const Handle = withContext(ark.div, "handle")
const Header = withContext(ark.div, "header")
const Title = withContext(ArkDialog.Title, "title")
const Description = withContext(ArkDialog.Description, "description")
const Body = withContext(ark.div, "body")
const Footer = withContext(ark.div, "footer")
const CloseTrigger = withContext(ArkDialog.CloseTrigger, "closeTrigger")

export type SheetRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SheetProps {
  /** Optional trigger content rendered inside `<Sheet.Trigger>`. */
  trigger?: ReactNode
  /** Bottom sheet heading. */
  title?: ReactNode
  /** Bottom sheet subtitle. */
  description?: ReactNode
  /** Sheet body content. */
  children?: ReactNode
  /** Optional footer bar actions. */
  footer?: ReactNode
  /** Renders the top grabber pill handle. @default true */
  showHandle?: boolean
  /** Renders the close button in the top-right corner. @default true */
  showCloseButton?: boolean
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state toggles. */
  onOpenChange?: (open: boolean) => void
}

function SheetBase({
  trigger,
  title,
  description,
  children,
  footer,
  showHandle = true,
  showCloseButton = true,
  open,
  defaultOpen,
  onOpenChange,
}: SheetProps) {
  return (
    <Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
    >
      {trigger ? <Trigger>{trigger}</Trigger> : null}
      <Backdrop />
      <Positioner>
        <Content>
          {showHandle ? <Handle aria-hidden="true" /> : null}
          {title || description ? (
            <Header>
              {title ? <Title>{title}</Title> : null}
              {description ? <Description>{description}</Description> : null}
            </Header>
          ) : null}
          <Body>{children}</Body>
          {footer ? <Footer>{footer}</Footer> : null}
          {showCloseButton ? (
            <CloseTrigger aria-label="Close sheet">
              <X className={iconSm} aria-hidden="true" />
            </CloseTrigger>
          ) : null}
        </Content>
      </Positioner>
    </Root>
  )
}

export const Sheet = Object.assign(SheetBase, {
  Root,
  Trigger,
  Backdrop,
  Positioner,
  Content,
  Handle,
  Header,
  Title,
  Description,
  Body,
  Footer,
  CloseTrigger,
})
