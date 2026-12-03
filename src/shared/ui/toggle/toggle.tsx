import { Toggle as ArkToggle } from "@ark-ui/react/toggle"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const toggleRecipe = sva({
  slots: ["root", "indicator"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "2",
      borderRadius: "md",
      fontWeight: "600",
      fontFamily: "sans",
      cursor: "pointer",
      transitionProperty: "background-color, border-color, color",
      transitionDuration: "150ms",
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
      _disabled: { opacity: "0.45", cursor: "not-allowed" },
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  variants: {
    variant: {
      outline: {
        root: {
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "border.default",
          bg: "bg.panel",
          color: "fg.default",
          _hover: { bg: "bg.subtle", borderColor: "border.strong" },
          '&[data-state="on"]': {
            bg: "accent.subtle",
            borderColor: "accent.default",
            color: "accent.hover",
          },
        },
      },
      subtle: {
        root: {
          border: "none",
          bg: "bg.subtle",
          color: "fg.muted",
          _hover: { color: "fg.strong" },
          '&[data-state="on"]': {
            bg: "accent.default",
            color: "accent.fg",
          },
        },
      },
      ghost: {
        root: {
          border: "none",
          bg: "transparent",
          color: "fg.muted",
          _hover: { bg: "bg.subtle", color: "fg.strong" },
          '&[data-state="on"]': {
            bg: "accent.subtle",
            color: "accent.hover",
          },
        },
      },
    },
    size: {
      sm: { root: { h: "8", px: "2.5", fontSize: "xs" } },
      md: { root: { h: "9", px: "3.5", fontSize: "sm" } },
      lg: { root: { h: "10", px: "4", fontSize: "sm" } },
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(toggleRecipe)

const Root = withProvider(ArkToggle.Root, "root")
const Indicator = withContext(ArkToggle.Indicator, "indicator")

export type ToggleRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ToggleProps {
  /** Controlled pressed state. */
  pressed?: boolean
  /** Initial pressed state for uncontrolled usage. @default false */
  defaultPressed?: boolean
  /** Callback fired when the pressed state changes. */
  onPressedChange?: (pressed: boolean) => void
  /** Disables interaction when true. @default false */
  disabled?: boolean
  /** Visual style variant. @default "outline" */
  variant?: "outline" | "subtle" | "ghost"
  /** Toggle height and padding scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Optional indicator content rendered when pressed. */
  pressedIndicator?: ReactNode
  /** Optional indicator content rendered when unpressed. */
  fallbackIndicator?: ReactNode
  /** Accessible label for icon-only toggles. */
  ariaLabel?: string
  /** Button content. */
  children?: ReactNode
}

function ToggleBase({
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  variant = "outline",
  size = "md",
  pressedIndicator,
  fallbackIndicator,
  ariaLabel,
  children,
}: ToggleProps) {
  return (
    <Root
      pressed={pressed}
      defaultPressed={defaultPressed}
      onPressedChange={onPressedChange}
      disabled={disabled}
      variant={variant}
      size={size}
      aria-label={ariaLabel}
    >
      {pressedIndicator !== undefined || fallbackIndicator !== undefined ? (
        <Indicator fallback={fallbackIndicator}>{pressedIndicator}</Indicator>
      ) : null}
      {children}
    </Root>
  )
}

export const Toggle = Object.assign(ToggleBase, {
  Root,
  Indicator,
  Context: ArkToggle.Context,
})
