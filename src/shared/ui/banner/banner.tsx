import type { ReactNode } from "react"
import { ark } from "@ark-ui/react/factory"
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const bannerRecipe = sva({
  slots: ["root", "icon", "content", "title", "description", "actions", "closeTrigger"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "3",
      width: "100%",
      px: "4",
      py: "2.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      fontSize: "xs",
      color: "fg.default",
    },
    icon: {
      display: "inline-flex",
      alignItems: "center",
      flexShrink: 0,
    },
    content: {
      display: "flex",
      alignItems: "baseline",
      flexWrap: "wrap",
      gap: "2",
      flex: "1",
      minW: "0",
    },
    title: {
      fontWeight: "600",
      color: "fg.strong",
      fontSize: "xs",
      margin: "0",
    },
    description: {
      color: "fg.muted",
      fontSize: "xs",
      margin: "0",
    },
    actions: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      flexShrink: 0,
    },
    closeTrigger: {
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
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "1px",
      },
    },
  },
  variants: {
    tone: {
      neutral: {
        root: { bg: "bg.panel", borderColor: "border.default" },
        icon: { color: "fg.muted" },
      },
      info: {
        root: { bg: "bg.subtle", borderColor: "border.strong" },
        icon: { color: "accent.hover" },
      },
      success: {
        root: { bg: "status.emerald.bg", borderColor: "status.emerald.border" },
        icon: { color: "status.emerald.fg" },
      },
      warning: {
        root: { bg: "status.amber.bg", borderColor: "status.amber.border" },
        icon: { color: "status.amber.fg" },
      },
      danger: {
        root: { bg: "status.crimson.bg", borderColor: "status.crimson.border" },
        icon: { color: "status.crimson.fg" },
      },
    },
  },
  defaultVariants: {
    tone: "info",
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(bannerRecipe)

const Root = withProvider(ark.aside, "root")
const Icon = withContext(ark.span, "icon")
const Content = withContext(ark.div, "content")
const Title = withContext(ark.p, "title")
const Description = withContext(ark.p, "description")
const Actions = withContext(ark.div, "actions")
const CloseTrigger = withContext(ark.button, "closeTrigger")

export type BannerRootProps = NoInlineStyle<ComponentProps<typeof Root>>
export type BannerTone = "neutral" | "info" | "success" | "warning" | "danger"

export interface BannerProps {
  /** Short banner headline. */
  title?: ReactNode
  /** Supporting inline description. */
  description?: ReactNode
  /** Visual severity tone. @default "info" */
  tone?: BannerTone
  /** Custom leading icon; pass `null` to omit. */
  icon?: ReactNode | null
  /** Action buttons or links pinned to the trailing edge. */
  actions?: ReactNode
  /** When provided, renders a dismiss button that invokes this callback. */
  onDismiss?: () => void
  /** Additional Panda CSS class name. */
  className?: string
}

function renderBannerIcon(tone: BannerTone): ReactNode {
  switch (tone) {
    case "success":
      return <CheckCircle2 className={iconSm} aria-hidden="true" />
    case "warning":
      return <AlertTriangle className={iconSm} aria-hidden="true" />
    case "danger":
      return <AlertCircle className={iconSm} aria-hidden="true" />
    default:
      return <Info className={iconSm} aria-hidden="true" />
  }
}

function BannerBase({
  title,
  description,
  tone = "info",
  icon,
  actions,
  onDismiss,
  className,
}: BannerProps) {
  return (
    <Root tone={tone} className={className}>
      {icon !== null ? <Icon>{icon ?? renderBannerIcon(tone)}</Icon> : null}
      <Content>
        {title ? <Title>{title}</Title> : null}
        {description ? <Description>{description}</Description> : null}
      </Content>
      {actions || onDismiss ? (
        <Actions>
          {actions}
          {onDismiss ? (
            <CloseTrigger type="button" onClick={onDismiss} aria-label="Dismiss banner">
              <X className={iconSm} aria-hidden="true" />
            </CloseTrigger>
          ) : null}
        </Actions>
      ) : null}
    </Root>
  )
}

export const Banner = Object.assign(BannerBase, {
  Root,
  Icon,
  Content,
  Title,
  Description,
  Actions,
  CloseTrigger,
})
