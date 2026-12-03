import { ImageCropper as ArkImageCropper } from "@ark-ui/react/image-cropper"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const imageCropperRecipe = sva({
  slots: ["root", "viewport", "image", "selection", "grid", "handle"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%",
    },
    viewport: {
      position: "relative",
      width: "100%",
      h: "44",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      overflow: "hidden",
      userSelect: "none",
      touchAction: "none",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      pointerEvents: "none",
      userSelect: "none",
    },
    selection: {
      position: "absolute",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "accent.default",
      boxShadow: "0 0 0 9999px rgba(9, 12, 16, 0.55)",
      cursor: "move",
      outline: "none",
      _focusVisible: {
        borderColor: "accent.hover",
      },
    },
    grid: {
      position: "absolute",
      inset: "0",
      borderColor: "rgba(255, 255, 255, 0.35)",
      pointerEvents: "none",
    },
    handle: {
      w: "3",
      h: "3",
      borderRadius: "xs",
      bg: "accent.default",
      borderWidth: "1.5px",
      borderStyle: "solid",
      borderColor: "#FFFFFF",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(imageCropperRecipe)

const Root = withProvider(ArkImageCropper.Root, "root")
const Viewport = withContext(ArkImageCropper.Viewport, "viewport")
const Image = withContext(ArkImageCropper.Image, "image")
const Selection = withContext(ArkImageCropper.Selection, "selection")
const Grid = withContext(ArkImageCropper.Grid, "grid")
const Handle = withContext(ArkImageCropper.Handle, "handle", { forwardProps: ["position"] })

export type ImageCropperRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface ImageCropperProps {
  /** Image source URL to crop. */
  src: string
  /** Accessible alt description for the image. @default "" */
  alt?: string
  /** Optional locked aspect ratio (width / height). */
  aspectRatio?: number
  /** Controlled zoom multiplier. */
  zoom?: number
  /** Initial zoom multiplier. @default 1 */
  defaultZoom?: number
  /** Callback fired when zoom level changes. */
  onZoomChange?: (zoom: number) => void
  /** Shape of the crop selection window. @default "rectangle" */
  cropShape?: "rectangle" | "circle"
  /** Render rule-of-thirds overlay grid lines. @default true */
  showGrid?: boolean
}

function ImageCropperBase({
  src,
  alt = "",
  aspectRatio,
  zoom,
  defaultZoom = 1,
  onZoomChange,
  cropShape = "rectangle",
  showGrid = true,
}: ImageCropperProps) {
  return (
    <Root
      aspectRatio={aspectRatio}
      zoom={zoom}
      defaultZoom={defaultZoom}
      cropShape={cropShape}
      onZoomChange={onZoomChange ? (details) => onZoomChange(details.zoom) : undefined}
    >
      <Viewport>
        <Image src={src} alt={alt} />
        <Selection>
          {showGrid ? (
            <>
              <Grid axis="horizontal" />
              <Grid axis="vertical" />
            </>
          ) : null}
          {ArkImageCropper.handles.map((position) => (
            <Handle key={position} position={position} />
          ))}
        </Selection>
      </Viewport>
    </Root>
  )
}

export const ImageCropper = Object.assign(ImageCropperBase, {
  Root,
  Viewport,
  Image,
  Selection,
  Grid,
  Handle,
  Context: ArkImageCropper.Context,
  handles: ArkImageCropper.handles,
})
