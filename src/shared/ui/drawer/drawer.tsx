import type { ReactNode } from "react"
import { Dialog as ArkDialog } from "@ark-ui/react/dialog"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const drawerRecipe = sva({
  slots: [
    "trigger",
    "backdrop",
    "positioner",
    "content",
    "header",
    "body",
    "footer",
    "title",
    "description",
    "closeTrigger",
  ],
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
      transition: "background-color 140ms ease, border-color 140ms ease",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
    backdrop: {
      position: "fixed",
      inset: "0",
      bg: "bg.backdrop",
      zIndex: 50,
      '&[data-state="open"]': {
        animation: "overlayFadeIn 200ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      '&[data-state="closed"]': {
        animation: "overlayFadeOut 160ms cubic-bezier(0.4, 0, 1, 1) forwards",
      },
      "&[hidden]": { display: "none" },
    },
    positioner: {
      position: "fixed",
      inset: "0",
      display: "flex",
      zIndex: 51,
      pointerEvents: "none",
      "&[hidden]": { display: "none" },
    },
    content: {
      position: "relative",
      pointerEvents: "auto",
      display: "flex",
      flexDirection: "column",
      bg: "bg.panel",
      borderColor: "border.default",
      color: "fg.default",
      boxShadow: "elevated",
      p: "5",
      willChange: "transform",
      "&[hidden]": { display: "none" },
    },
    header: {
      mb: "4",
      pb: "3",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
    },
    body: {
      flex: "1",
      overflowY: "auto",
      fontSize: "sm",
      color: "fg.default",
    },
    footer: {
      mt: "4",
      pt: "3",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "2",
    },
    title: {
      fontFamily: "heading",
      fontSize: "md",
      fontWeight: "600",
      color: "fg.strong",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      mt: "1",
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
  variants: {
    placement: {
      right: {
        positioner: { justifyContent: "flex-end", alignItems: "stretch" },
        content: {
          width: "100%",
          height: "100%",
          borderLeftWidth: "1px",
          borderLeftStyle: "solid",
          '&[data-state="open"]': {
            animation: "drawerSlideInRight 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          },
          '&[data-state="closed"]': {
            animation: "drawerSlideOutRight 180ms cubic-bezier(0.4, 0, 1, 1) forwards",
          },
        },
      },
      left: {
        positioner: { justifyContent: "flex-start", alignItems: "stretch" },
        content: {
          width: "100%",
          height: "100%",
          borderRightWidth: "1px",
          borderRightStyle: "solid",
          '&[data-state="open"]': {
            animation: "drawerSlideInLeft 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          },
          '&[data-state="closed"]': {
            animation: "drawerSlideOutLeft 180ms cubic-bezier(0.4, 0, 1, 1) forwards",
          },
        },
      },
      top: {
        positioner: { alignItems: "flex-start", justifyContent: "stretch" },
        content: {
          width: "100%",
          maxH: "75vh",
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          '&[data-state="open"]': {
            animation: "drawerSlideInTop 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          },
          '&[data-state="closed"]': {
            animation: "drawerSlideOutTop 180ms cubic-bezier(0.4, 0, 1, 1) forwards",
          },
        },
      },
      bottom: {
        positioner: { alignItems: "flex-end", justifyContent: "stretch" },
        content: {
          width: "100%",
          maxH: "75vh",
          borderTopWidth: "1px",
          borderTopStyle: "solid",
          '&[data-state="open"]': {
            animation: "drawerSlideInBottom 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          },
          '&[data-state="closed"]': {
            animation: "drawerSlideOutBottom 180ms cubic-bezier(0.4, 0, 1, 1) forwards",
          },
        },
      },
    },
    size: {
      sm: { content: { maxW: "xs" } },
      md: { content: { maxW: "sm" } },
      lg: { content: { maxW: "lg" } },
    },
  },
  compoundVariants: [
    {
      placement: ["top", "bottom"],
      size: ["sm", "md", "lg"],
      css: { content: { maxW: "100%" } },
    },
  ],
  defaultVariants: {
    placement: "right",
    size: "md",
  },
})

const iconSm = css({ w: "4", h: "4" })

const { withRootProvider, withContext } = createSlotRecipeContext(drawerRecipe)

const Root = withRootProvider(ArkDialog.Root)
const Trigger = withContext(ArkDialog.Trigger, "trigger")
const Backdrop = withContext(ArkDialog.Backdrop, "backdrop")
const Positioner = withContext(ArkDialog.Positioner, "positioner")
const Content = withContext(ArkDialog.Content, "content")
const Header = withContext("header", "header")
const Body = withContext("div", "body")
const Footer = withContext("footer", "footer")
const Title = withContext(ArkDialog.Title, "title")
const Description = withContext(ArkDialog.Description, "description")
const CloseTrigger = withContext(ArkDialog.CloseTrigger, "closeTrigger")

export type DrawerRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface DrawerProps {
  /** Optional trigger content rendered inside `<Drawer.Trigger>`. */
  trigger?: ReactNode
  /** Drawer header title. */
  title?: ReactNode
  /** Drawer header subtitle. */
  description?: ReactNode
  /** Scrollable drawer body content. */
  children?: ReactNode
  /** Optional footer actions pinned to the bottom. */
  footer?: ReactNode
  /** Viewport edge the drawer slides in from. @default "right" */
  placement?: "right" | "left" | "top" | "bottom"
  /** Panel width preset for left/right drawers. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Controlled open state. */
  open?: boolean
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Renders the top-right close button. @default true */
  showCloseButton?: boolean
}

function DrawerBase({
  trigger,
  title,
  description,
  children,
  footer,
  placement = "right",
  size = "md",
  open,
  defaultOpen,
  onOpenChange,
  showCloseButton = true,
}: DrawerProps) {
  return (
    <Root
      placement={placement}
      size={size}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (details) => onOpenChange(details.open) : undefined}
    >
      {trigger ? <Trigger>{trigger}</Trigger> : null}
      <Backdrop />
      <Positioner>
        <Content>
          {title || description ? (
            <Header>
              {title ? <Title>{title}</Title> : null}
              {description ? <Description>{description}</Description> : null}
            </Header>
          ) : null}
          <Body>{children}</Body>
          {footer ? <Footer>{footer}</Footer> : null}
          {showCloseButton ? (
            <CloseTrigger aria-label="Close drawer">
              <X className={iconSm} aria-hidden="true" />
            </CloseTrigger>
          ) : null}
        </Content>
      </Positioner>
    </Root>
  )
}

export const Drawer = Object.assign(DrawerBase, {
  Root,
  Trigger,
  Backdrop,
  Positioner,
  Content,
  Header,
  Body,
  Footer,
  Title,
  Description,
  CloseTrigger,
})
