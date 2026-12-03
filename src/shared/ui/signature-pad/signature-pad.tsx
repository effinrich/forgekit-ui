import { SignaturePad as ArkSignaturePad } from "@ark-ui/react/signature-pad"
import { RotateCcw } from "lucide-react"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const signaturePadRecipe = sva({
  slots: ["root", "label", "control", "segment", "guide", "clearTrigger"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "100%",
    },
    label: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.default",
    },
    control: {
      position: "relative",
      h: "32",
      width: "100%",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      overflow: "hidden",
      cursor: "crosshair",
      touchAction: "none",
    },
    segment: {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      fill: "fg.strong",
    },
    guide: {
      position: "absolute",
      left: "4",
      right: "4",
      bottom: "6",
      borderBottomWidth: "1px",
      borderBottomStyle: "dashed",
      borderBottomColor: "border.strong",
      pointerEvents: "none",
    },
    clearTrigger: {
      position: "absolute",
      top: "2",
      right: "2",
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
      px: "2",
      py: "1",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.muted",
      fontSize: "2xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "fg.strong" },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(signaturePadRecipe)

const Root = withProvider(ArkSignaturePad.Root, "root")
const Label = withContext(ArkSignaturePad.Label, "label")
const Control = withContext(ArkSignaturePad.Control, "control")
const Segment = withContext(ArkSignaturePad.Segment, "segment")
const Guide = withContext(ArkSignaturePad.Guide, "guide")
const ClearTrigger = withContext(ArkSignaturePad.ClearTrigger, "clearTrigger")

export type SignaturePadRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SignaturePadProps {
  /** Optional label above the drawing pad. */
  label?: ReactNode
  /** Label for the clear button. @default "Clear" */
  clearLabel?: string
  /** Show the horizontal dashed signature guide line. @default true */
  showGuide?: boolean
  /** Disables drawing when true. @default false */
  disabled?: boolean
  /** Prevents drawing edits when true. @default false */
  readOnly?: boolean
  /** Form field name for the hidden input. */
  name?: string
  /** Callback fired after a stroke completes with SVG path data. */
  onDrawEnd?: (paths: string[]) => void
}

function SignaturePadBase({
  label,
  clearLabel = "Clear",
  showGuide = true,
  disabled,
  readOnly,
  name,
  onDrawEnd,
}: SignaturePadProps) {
  return (
    <Root
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      onDrawEnd={onDrawEnd ? (details) => onDrawEnd(details.paths) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Segment />
        <ClearTrigger aria-label={clearLabel}>
          <RotateCcw size={12} aria-hidden="true" />
          <span>{clearLabel}</span>
        </ClearTrigger>
        {showGuide ? <Guide /> : null}
      </Control>
    </Root>
  )
}

export const SignaturePad = Object.assign(SignaturePadBase, {
  Root,
  Label,
  Control,
  Segment,
  Guide,
  ClearTrigger,
  Context: ArkSignaturePad.Context,
  HiddenInput: ArkSignaturePad.HiddenInput,
})
