import { ark } from "@ark-ui/react/factory"
import { cva } from "styled-system/css"
import { styled, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const containerRecipe = cva({
  base: {
    w: "full",
    mx: "auto",
    boxSizing: "border-box",
    "&[data-center-content]": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
  },
  variants: {
    size: {
      sm: { maxW: "40rem" },
      md: { maxW: "48rem" },
      lg: { maxW: "64rem" },
      xl: { maxW: "75rem" },
      "2xl": { maxW: "90rem" },
      full: { maxW: "full" },
    },
    padding: {
      none: { px: "0", py: "0" },
      sm: { px: { base: "4", md: "5" }, py: { base: "4", md: "5" } },
      md: { px: { base: "4", sm: "6", lg: "8" }, py: { base: "6", md: "8" } },
      lg: { px: { base: "5", sm: "8", lg: "10" }, py: { base: "8", md: "12" } },
    },
  },
  defaultVariants: {
    size: "xl",
    padding: "md",
  },
})

const StyledContainer = styled(ark.div, containerRecipe)

export type ContainerProps = NoInlineStyle<ComponentProps<typeof StyledContainer>> & {
  centerContent?: boolean
}

export function Container({ centerContent, ...props }: ContainerProps) {
  return <StyledContainer data-center-content={centerContent ? "" : undefined} {...props} />
}
