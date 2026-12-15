 import { css } from "styled-system/css"

export const fallbackStyles = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "3",
  minH: "40vh",
  w: "full",
  py: "8"
})

export const titleStyles = css({
  fontFamily: "display",
  fontSize: "lg",
  fontWeight: "700",
  color: "fg.strong",
  letterSpacing: "-0.02em"
})

export const messageStyles = css({
  fontSize: "sm",
  color: "fg.muted",
  maxW: "40rem",
  lineHeight: "1.5"
})

export const resetButtonStyles = css({
  display: "inline-flex",
  alignItems: "center",
  h: "10",
  px: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.default",
  cursor: "pointer",
  transition: "background-color 140ms ease, border-color 140ms ease",
  _hover: {
    borderColor: "border.strong",
    bg: "bg.subtle"
  },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})
