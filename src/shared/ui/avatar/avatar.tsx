import { Avatar as ArkAvatar } from "@ark-ui/react/avatar"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const avatarRecipe = sva({
  slots: ["root", "fallback", "image"],
  base: {
    root: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "md",
      overflow: "hidden",
      bg: "bg.subtle",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      flexShrink: 0,
    },
    fallback: {
      fontFamily: "mono",
      fontWeight: "600",
      color: "accent.hover",
      userSelect: "none",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  variants: {
    size: {
      sm: { root: { w: "7", h: "7" }, fallback: { fontSize: "2xs" } },
      md: { root: { w: "9", h: "9" }, fallback: { fontSize: "xs" } },
      lg: { root: { w: "12", h: "12" }, fallback: { fontSize: "sm" } },
    },
  },
  defaultVariants: {
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(avatarRecipe)

const Root = withProvider(ArkAvatar.Root, "root")
const Fallback = withContext(ArkAvatar.Fallback, "fallback")
const Image = withContext(ArkAvatar.Image, "image")

export type AvatarRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface AvatarProps {
  /** Image source URL. */
  src?: string
  /** Accessible alt text for the avatar image. */
  alt?: string
  /** Person or workspace name used to auto-generate fallback initials. */
  name?: string
  /** Explicit fallback node or initials displayed when image is unavailable. */
  fallback?: ReactNode
  /** Avatar dimensions scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Callback fired when image load status changes. */
  onStatusChange?: (status: "loaded" | "error") => void
}

function initialsFromName(name?: string): string {
  if (!name) return "?"
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase()
}

function AvatarBase({ src, alt, name, fallback, size = "md", onStatusChange }: AvatarProps) {
  return (
    <Root
      size={size}
      onStatusChange={onStatusChange ? (details) => onStatusChange(details.status) : undefined}
    >
      <Fallback>{fallback ?? initialsFromName(name)}</Fallback>
      {src ? <Image src={src} alt={alt ?? name ?? ""} /> : null}
    </Root>
  )
}

export const Avatar = Object.assign(AvatarBase, {
  Root,
  Fallback,
  Image,
})
