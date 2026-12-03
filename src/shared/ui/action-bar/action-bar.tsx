import type { ReactNode } from "react"
import { ark } from "@ark-ui/react/factory"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const actionBarRecipe = sva({
  slots: ["root", "selectionBadge", "separator", "actions", "closeTrigger"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
      maxW: "full",
      gap: "2.5",
      px: "3.5",
      py: "2",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.strong",
      bg: "bg.panel",
      boxShadow: "elevated",
      color: "fg.default",
    },
    selectionBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      px: "2",
      py: "0.5",
      borderRadius: "sm",
      bg: "accent.subtle",
      color: "accent.hover",
      fontFamily: "mono",
      fontSize: "xs",
      fontWeight: "600",
      fontVariantNumeric: "tabular-nums",
    },
    separator: {
      w: "1px",
      h: "5",
      bg: "border.default",
      flexShrink: 0,
    },
    actions: {
      display: "inline-flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1.5",
    },
    closeTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "7",
      w: "7",
      borderRadius: "sm",
      border: "none",
      bg: "transparent",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(actionBarRecipe)

const Root = withProvider(ark.div, "root")
const SelectionBadge = withContext(ark.span, "selectionBadge")
const Separator = withContext(ark.span, "separator")
const Actions = withContext(ark.div, "actions")
const CloseTrigger = withContext(ark.button, "closeTrigger")

export type ActionBarRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ActionBarProps {
  /** Number of selected records (or custom selection label). */
  selectionLabel: ReactNode
  /** Bulk action buttons rendered inside the action bar. */
  children: ReactNode
  /** Controls visibility; returns `null` when `false`. @default true */
  open?: boolean
  /** Callback invoked when the clear-selection close button is clicked. */
  onClose?: () => void
  /** Additional Panda CSS class name. */
  className?: string
}

function ActionBarBase({
  selectionLabel,
  children,
  open = true,
  onClose,
  className,
}: ActionBarProps) {
  if (!open) return null
  return (
    <Root role="toolbar" aria-label="Selection actions" className={className}>
      <SelectionBadge>{selectionLabel}</SelectionBadge>
      <Separator aria-hidden="true" />
      <Actions>{children}</Actions>
      {onClose ? (
        <CloseTrigger type="button" onClick={onClose} aria-label="Clear selection">
          <X className={iconSm} aria-hidden="true" />
        </CloseTrigger>
      ) : null}
    </Root>
  )
}

export const ActionBar = Object.assign(ActionBarBase, {
  Root,
  SelectionBadge,
  Separator,
  Actions,
  CloseTrigger,
})
