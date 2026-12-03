import { QrCode as ArkQrCode } from "@ark-ui/react/qr-code"
import { Download } from "lucide-react"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const qrCodeRecipe = sva({
  slots: ["root", "frame", "pattern", "overlay", "downloadTrigger"],
  base: {
    root: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "2.5",
    },
    frame: {
      position: "relative",
      display: "block",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "2.5",
    },
    pattern: {
      fill: "fg.strong",
    },
    overlay: {
      position: "absolute",
      inset: "0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
    },
    downloadTrigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      px: "3",
      py: "1.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.default",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
  },
  variants: {
    size: {
      sm: { frame: { w: "24", h: "24" } },
      md: { frame: { w: "32", h: "32" } },
      lg: { frame: { w: "44", h: "44" } },
    },
  },
  defaultVariants: {
    size: "md",
  },
})

const { withProvider, withContext } = createSlotRecipeContext(qrCodeRecipe)

const Root = withProvider(ArkQrCode.Root, "root")
const Frame = withContext(ArkQrCode.Frame, "frame")
const Pattern = withContext(ArkQrCode.Pattern, "pattern")
const Overlay = withContext(ArkQrCode.Overlay, "overlay")
const DownloadTrigger = withContext(ArkQrCode.DownloadTrigger, "downloadTrigger")

export type QrCodeRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface QrCodeProps {
  /** String or URL encoded into the QR code matrix. */
  value: string
  /** Rendered QR frame dimensions. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Optional QR error-correction encoding options. */
  encoding?: ArkQrCode.RootProps["encoding"]
  /** Optional centered overlay badge or brand mark. */
  overlay?: ReactNode
  /** When set, renders a download trigger saving the QR code as a PNG with this filename. */
  downloadFileName?: string
  /** Label for the optional download button. @default "Download PNG" */
  downloadLabel?: ReactNode
}

function QrCodeBase({
  value,
  size = "md",
  encoding,
  overlay,
  downloadFileName,
  downloadLabel = "Download PNG",
}: QrCodeProps) {
  return (
    <Root value={value} encoding={encoding} size={size}>
      <Frame>
        <Pattern />
        {overlay ? <Overlay>{overlay}</Overlay> : null}
      </Frame>
      {downloadFileName ? (
        <DownloadTrigger fileName={downloadFileName} mimeType="image/png">
          <Download size={14} aria-hidden="true" />
          {downloadLabel}
        </DownloadTrigger>
      ) : null}
    </Root>
  )
}

export const QrCode = Object.assign(QrCodeBase, {
  Root,
  Frame,
  Pattern,
  Overlay,
  DownloadTrigger,
  Context: ArkQrCode.Context,
})
