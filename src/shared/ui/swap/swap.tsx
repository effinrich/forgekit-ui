import { Swap as ArkSwap } from "@ark-ui/react/swap"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const swapRecipe = sva({
  slots: ["root", "indicator"],
  base: {
    root: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
    indicator: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      '&[data-state="open"]': {
        animation: "swapIn 180ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      "&[hidden]": { display: "none" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(swapRecipe)

const Root = withProvider(ArkSwap.Root, "root")
const Indicator = withContext(ArkSwap.Indicator, "indicator")

export type SwapRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SwapProps {
  /** Controls whether `onContent` (true) or `offContent` (false) is active. */
  swap: boolean
  /** Content displayed when `swap` is true. */
  onContent: ReactNode
  /** Content displayed when `swap` is false. */
  offContent: ReactNode
  /** Defer mounting inactive content until first shown. @default false */
  lazyMount?: boolean
  /** Unmount inactive content after transition completes. @default false */
  unmountOnExit?: boolean
}

function SwapBase({ swap, onContent, offContent, lazyMount, unmountOnExit }: SwapProps) {
  return (
    <Root swap={swap} lazyMount={lazyMount} unmountOnExit={unmountOnExit}>
      <Indicator type="on">{onContent}</Indicator>
      <Indicator type="off">{offContent}</Indicator>
    </Root>
  )
}

export const Swap = Object.assign(SwapBase, {
  Root,
  Indicator,
})
