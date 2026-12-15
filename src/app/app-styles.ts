 import { css } from "styled-system/css"

 export const shellStyles = css({
 display: "flex",
  flexDirection: "column",
  minH: "100vh",
  bg: "bg.canvas",
  color: "fg.default"
})

export const topBarStyles = css({
  position: "sticky",
  top: "0",
  zIndex: "30",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  h: "14",
  px: { base: "4", sm: "6" },
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.canvas"
})

export const topBarLeftStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "3",
  flexShrink: 0
})

export const brandButtonStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  bg: "transparent",
  border: "none",
  p: "0",
  cursor: "pointer",
  whiteSpace: "nowrap",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "3px",
    borderRadius: "sm"
  }
})

export const brandMarkStyles = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "8",
  w: "8",
  borderRadius: "md",
  overflow: "hidden",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  flexShrink: 0
})

export const brandLogoImgStyles = css({
  display: "block",
  h: "full",
  w: "full",
  objectFit: "cover"
})

export const routeFallbackStyles = css({
  minH: "40vh",
  w: "full"
})

export const drawerBrandRowStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2"
})

export const drawerBrandMarkStyles = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "6",
  w: "6",
  borderRadius: "sm",
  overflow: "hidden",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  flexShrink: 0
})

export const brandTitleStyles = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "700",
  color: "fg.strong",
  letterSpacing: "-0.02em",
  whiteSpace: "nowrap"
})

export const topNavStyles = css({
  display: { base: "none", md: "flex" },
  alignItems: "center",
  gap: "1"
})

export const topNavLinkBase = css({
  display: "inline-flex",
  alignItems: "center",
  h: "10",
  px: "3",
  borderRadius: "sm",
  fontSize: "xs",
  fontWeight: "500",
  lineHeight: "1",
  textDecoration: "none",
  whiteSpace: "nowrap",
  flexShrink: 0,
  transition: "background-color 140ms ease, color 140ms ease",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})

export const topNavLinkActive = css({
  bg: "bg.subtle",
  color: "fg.strong",
  fontWeight: "600"
})

export const topNavLinkIdle = css({
  color: "fg.muted",
  _hover: { bg: "bg.subtle", color: "fg.strong" }
})

export const topBarRightStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  flexShrink: 0
})

export const mobileMenuButtonStyles = css({
  display: { base: "inline-flex", lg: "none" },
  alignItems: "center",
  justifyContent: "center",
  p: "1.5",
  borderRadius: "sm",
  color: "fg.muted",
  bg: "transparent",
  border: "none",
  cursor: "pointer",
  _hover: { bg: "bg.subtle", color: "fg.strong" }
})

export const themeToggleStyles = css({
  display: "inline-flex",
  alignItems: "center",
  h: "10",
  gap: "2",
  flexShrink: 0,
  whiteSpace: "nowrap",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  px: "3",
  fontSize: "xs",
  fontWeight: "500",
  lineHeight: "1",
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

export const bodyFrameStyles = css({
  display: "flex",
  flex: "1",
  w: "full",
  maxW: "96rem",
  mx: "auto",
  minH: "calc(100vh - 3.5rem)"
})

export const desktopSidebarStyles = css({
  display: { base: "none", lg: "block" },
  w: "64",
  flexShrink: 0,
  borderRightWidth: "1px",
  borderRightStyle: "solid",
  borderRightColor: "border.default",
  bg: "bg.panel"
})

export const sidebarStickyScrollStyles = css({
  position: "sticky",
  top: "14",
  h: "calc(100vh - 3.5rem)",
  overflowY: "auto"
})

export const mainContentStyles = css({
  flex: "1",
  minW: "0",
  px: { base: "4", sm: "6", lg: "10" },
  py: { base: "6", lg: "8" }
})

export const mainInnerNarrowStyles = css({
  w: "full",
  maxW: "5xl",
  mx: "auto"
})

export const mainInnerWideStyles = css({
  w: "full",
  maxW: "7xl",
  mx: "auto"
})

export const rightTocRailStyles = css({
  display: { base: "none", xl: "block" },
  w: "14rem",
  flexShrink: 0,
  borderLeftWidth: "1px",
  borderLeftStyle: "solid",
  borderLeftColor: "border.default"
})

export const tocStickyStyles = css({
  position: "sticky",
  top: "14",
  p: "5"
})



export const iconMd = css({ h: "4", w: "4", flexShrink: 0 })
export const iconAccent = css({ h: "3.5", w: "3.5", flexShrink: 0, color: "accent.hover" })
export const iconMuted = css({ h: "3.5", w: "3.5", flexShrink: 0, color: "fg.muted" })
