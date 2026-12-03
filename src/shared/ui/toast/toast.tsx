import {
  Toast as ArkToast,
  Toaster,
  createToaster,
  type CreateToasterReturn,
} from "@ark-ui/react/toast"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const toastRecipe = sva({
  slots: ["root", "title", "description", "actionTrigger", "closeTrigger"],
  base: {
    root: {
      position: "relative",
      minW: "300px",
      maxW: "sm",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "3.5",
      pr: "8",
      color: "fg.default",
      '&[data-type="success"]': { borderColor: "accent.default" },
      '&[data-type="error"]': { borderColor: "status.danger" },
      '&[data-type="warning"]': { borderColor: "status.warning" },
    },
    title: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
    },
    description: {
      fontSize: "xs",
      color: "fg.muted",
      mt: "1",
    },
    actionTrigger: {
      mt: "2",
      px: "2.5",
      py: "1",
      fontSize: "xs",
      fontWeight: "600",
      borderRadius: "sm",
      bg: "bg.subtle",
      color: "accent.hover",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      cursor: "pointer",
    },
    closeTrigger: {
      position: "absolute",
      top: "2",
      right: "2",
      p: "1",
      borderRadius: "sm",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(toastRecipe)

const Root = withProvider(ArkToast.Root, "root")
const Title = withContext(ArkToast.Title, "title")
const Description = withContext(ArkToast.Description, "description")
const ActionTrigger = withContext(ArkToast.ActionTrigger, "actionTrigger")
const CloseTrigger = withContext(ArkToast.CloseTrigger, "closeTrigger")

export type ToastRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ToastProps {
  /** Toaster controller created via `createToaster(...)`. */
  toaster: CreateToasterReturn
}

function ToastBase({ toaster }: ToastProps) {
  return (
    <Toaster toaster={toaster}>
      {(toast) => (
        <Root key={toast.id}>
          {toast.title ? <Title>{toast.title}</Title> : null}
          {toast.description ? <Description>{toast.description}</Description> : null}
          {toast.action ? <ActionTrigger>{toast.action.label}</ActionTrigger> : null}
          <CloseTrigger aria-label="Dismiss notification">
            <X className={iconSm} aria-hidden="true" />
          </CloseTrigger>
        </Root>
      )}
    </Toaster>
  )
}

export { Toaster, createToaster }

export const Toast = Object.assign(ToastBase, {
  Root,
  Title,
  Description,
  ActionTrigger,
  CloseTrigger,
})
