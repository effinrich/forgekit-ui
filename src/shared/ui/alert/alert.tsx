import type { ReactNode } from "react"
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const alertRecipe = sva({
  slots: ["root", "content", "title", "description", "icon"],
  base: {
    root: {
      display: "flex",
      alignItems: "flex-start",
      gap: "3",
      p: "3.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      bg: "bg.panel",
      color: "fg.default",
    },
    icon: {
      flexShrink: 0,
      mt: "0.5",
    },
    content: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
    },
    title: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
    },
  },
  variants: {
    tone: {
      info: {
        root: { borderColor: "border.default" },
        icon: { color: "fg.muted" },
      },
      success: {
        root: { borderColor: "accent.default", bg: "accent.subtle" },
        icon: { color: "accent.hover" },
      },
      warning: {
        root: { borderColor: "status.warning" },
        icon: { color: "status.warning" },
      },
      danger: {
        root: { borderColor: "status.danger" },
        icon: { color: "status.danger" },
      },
    },
  },
  defaultVariants: {
    tone: "info",
  },
})

const iconSm = css({ w: "4", h: "4" })

const { withProvider, withContext } = createSlotRecipeContext(alertRecipe)

const Root = withProvider("section", "root")
const Content = withContext("div", "content")
const Title = withContext("h3", "title")
const Description = withContext("p", "description")
const Icon = withContext("span", "icon")

export type AlertRootProps = NoInlineStyle<ComponentProps<typeof Root>>
export type AlertTone = "info" | "success" | "warning" | "danger"

export interface AlertProps {
  /** Alert headline. */
  title?: ReactNode
  /** Detailed alert message body. */
  description?: ReactNode
  /** Semantic severity tone. @default "info" */
  tone?: AlertTone
  /** Custom leading icon; defaults to a tone-appropriate Lucide icon. Pass `null` to hide. */
  icon?: ReactNode | null
  /** Optional extra content rendered inside the alert body. */
  children?: ReactNode
  /** Additional Panda CSS class name. */
  className?: string
}

function renderAlertIcon(tone: AlertTone): ReactNode {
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

function AlertBase({ title, description, tone = "info", icon, children, className }: AlertProps) {
  return (
    <Root tone={tone} role="alert" className={className}>
      {icon !== null ? <Icon>{icon ?? renderAlertIcon(tone)}</Icon> : null}
      <Content>
        {title ? <Title>{title}</Title> : null}
        {description ? <Description>{description}</Description> : null}
        {children}
      </Content>
    </Root>
  )
}

export const Alert = Object.assign(AlertBase, {
  Root,
  Content,
  Title,
  Description,
  Icon,
})
