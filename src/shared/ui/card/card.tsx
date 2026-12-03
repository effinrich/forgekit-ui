import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const cardRecipe = sva({
  slots: ["root", "media", "header", "title", "description", "body", "footer"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      borderRadius: "md",
      overflow: "hidden",
      transition: "border-color 150ms ease, background-color 150ms ease, transform 150ms ease",
    },
    media: {
      width: "100%",
      overflow: "hidden",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
      bg: "bg.subtle",
    },
    header: {
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
    },
    title: {
      fontFamily: "heading",
      fontSize: "sm",
      fontWeight: "600",
      color: "fg.strong",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      mt: "1",
    },
    body: {
      fontSize: "sm",
      color: "fg.default",
      flex: "1",
    },
    footer: {
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "border.default",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "2",
    },
  },
  variants: {
    variant: {
      outline: {
        root: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
        },
      },
      subtle: {
        root: {
          bg: "bg.subtle",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "transparent",
        },
      },
      elevated: {
        root: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          boxShadow: "elevated",
        },
      },
      interactive: {
        root: {
          bg: "bg.panel",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          cursor: "pointer",
          _hover: {
            borderColor: "accent.default",
            bg: "bg.subtle",
          },
          _focusWithin: {
            outline: "2px solid",
            outlineColor: "accent.default",
            outlineOffset: "2px",
          },
        },
      },
    },
    size: {
      sm: {
        header: { p: "3" },
        body: { p: "3" },
        footer: { px: "3", py: "2.5" },
      },
      md: {
        header: { p: "4" },
        body: { p: "4" },
        footer: { px: "4", py: "3" },
      },
      lg: {
        header: { p: "5" },
        body: { p: "5" },
        footer: { px: "5", py: "3.5" },
      },
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(cardRecipe)

const Root = withProvider("article", "root")
const Media = withContext("div", "media")
const Header = withContext("header", "header")
const Title = withContext("h3", "title")
const Description = withContext("p", "description")
const Body = withContext("div", "body")
const Footer = withContext("footer", "footer")

export type CardRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface CardProps {
  /** Heading rendered inside the card header. */
  title?: ReactNode
  /** Supporting subtitle rendered below the card title. */
  description?: ReactNode
  /** Optional top media banner slot. */
  media?: ReactNode
  /** Main card body content. */
  children?: ReactNode
  /** Optional footer slot for actions or metadata. */
  footer?: ReactNode
  /** Surface emphasis style. @default "outline" */
  variant?: "outline" | "subtle" | "elevated" | "interactive"
  /** Internal spacing scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Optional click handler for interactive cards. */
  onClick?: () => void
}

function CardBase({
  title,
  description,
  media,
  children,
  footer,
  variant = "outline",
  size = "md",
  onClick,
}: CardProps) {
  return (
    <Root variant={variant} size={size} onClick={onClick}>
      {media ? <Media>{media}</Media> : null}
      {title || description ? (
        <Header>
          {title ? <Title>{title}</Title> : null}
          {description ? <Description>{description}</Description> : null}
        </Header>
      ) : null}
      {children !== undefined && children !== null ? <Body>{children}</Body> : null}
      {footer ? <Footer>{footer}</Footer> : null}
    </Root>
  )
}

export const Card = Object.assign(CardBase, {
  Root,
  Media,
  Header,
  Title,
  Description,
  Body,
  Footer,
})
