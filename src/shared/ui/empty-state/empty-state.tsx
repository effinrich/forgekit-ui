import { ark } from "@ark-ui/react/factory"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const emptyStateRecipe = sva({
  slots: ["root", "icon", "title", "description", "actions"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      gap: "2.5",
      width: "100%",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "dashed",
      borderColor: "border.default",
      bg: "bg.panel",
    },
    icon: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "10",
      w: "10",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.subtle",
      color: "fg.muted",
    },
    title: {
      fontFamily: "heading",
      fontWeight: "600",
      color: "fg.strong",
      margin: "0",
    },
    description: {
      maxW: "sm",
      fontSize: "xs",
      color: "fg.muted",
      lineHeight: "1.5",
      margin: "0",
    },
    actions: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "2",
      mt: "1.5",
    },
  },
  variants: {
    size: {
      sm: {
        root: { p: "5" },
        title: { fontSize: "sm" },
      },
      md: {
        root: { p: "8" },
        title: { fontSize: "md" },
      },
      lg: {
        root: { p: "12" },
        title: { fontSize: "lg" },
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(emptyStateRecipe)

const Root = withProvider(ark.section, "root")
const Icon = withContext(ark.div, "icon")
const Title = withContext(ark.h3, "title")
const Description = withContext(ark.p, "description")
const Actions = withContext(ark.div, "actions")

export type EmptyStateRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface EmptyStateProps {
  /** Primary empty-state heading. */
  title: ReactNode
  /** Optional supporting explanation text. */
  description?: ReactNode
  /** Optional leading icon rendered inside the bordered badge. */
  icon?: ReactNode
  /** Optional action buttons rendered below the description. */
  actions?: ReactNode
  /** Alternative action children when `actions` is omitted. */
  children?: ReactNode
  /** Padding and heading size scale. @default "md" */
  size?: "sm" | "md" | "lg"
}

function EmptyStateBase({
  title,
  description,
  icon,
  actions,
  children,
  size = "md",
}: EmptyStateProps) {
  const actionContent = actions ?? children
  return (
    <Root size={size}>
      {icon ? <Icon aria-hidden="true">{icon}</Icon> : null}
      <Title>{title}</Title>
      {description ? <Description>{description}</Description> : null}
      {actionContent ? <Actions>{actionContent}</Actions> : null}
    </Root>
  )
}

export const EmptyState = Object.assign(EmptyStateBase, {
  Root,
  Icon,
  Title,
  Description,
  Actions,
})
