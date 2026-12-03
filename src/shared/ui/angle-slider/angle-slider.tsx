import { AngleSlider as ArkAngleSlider } from "@ark-ui/react/angle-slider"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const angleSliderRecipe = sva({
  slots: ["root", "label", "control", "thumb", "markerGroup", "marker", "valueText"],
  base: {
    root: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "2",
    },
    label: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.default",
    },
    control: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      w: "24",
      h: "24",
      borderRadius: "full",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      cursor: "pointer",
      userSelect: "none",
      _hover: { borderColor: "border.strong" },
    },
    thumb: {
      position: "absolute",
      inset: "0",
      borderRadius: "full",
      transform: "rotate(var(--angle))",
      outline: "none",
      _before: {
        content: '""',
        position: "absolute",
        top: "1.5",
        left: "50%",
        transform: "translateX(-50%)",
        w: "1.5",
        h: "4",
        borderRadius: "full",
        bg: "accent.default",
      },
      _focusVisible: {
        boxShadow: "0 0 0 2px var(--colors-accent-default)",
      },
    },
    markerGroup: {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
    },
    marker: {
      position: "absolute",
      inset: "0",
      transform: "rotate(calc(var(--marker-value) * 1deg))",
      _before: {
        content: '""',
        position: "absolute",
        top: "1",
        left: "50%",
        transform: "translateX(-50%)",
        w: "1px",
        h: "1.5",
        bg: "border.strong",
      },
    },
    valueText: {
      fontFamily: "mono",
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.strong",
      fontVariantNumeric: "tabular-nums",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(angleSliderRecipe)

const Root = withProvider(ArkAngleSlider.Root, "root")
const Label = withContext(ArkAngleSlider.Label, "label")
const Control = withContext(ArkAngleSlider.Control, "control")
const Thumb = withContext(ArkAngleSlider.Thumb, "thumb")
const MarkerGroup = withContext(ArkAngleSlider.MarkerGroup, "markerGroup")
const Marker = withContext(ArkAngleSlider.Marker, "marker")
const ValueText = withContext(ArkAngleSlider.ValueText, "valueText")

export type AngleSliderRootProps = NoInlineStyle<ComponentProps<typeof Root>>

const DEFAULT_MARKERS = [0, 45, 90, 135, 180, 225, 270, 315] as const

export interface AngleSliderProps {
  /** Controlled angle value in degrees (0-360). */
  value?: number
  /** Initial angle in degrees for uncontrolled usage. @default 0 */
  defaultValue?: number
  /** Callback fired when the angle changes. */
  onValueChange?: (value: number) => void
  /** Increment step in degrees. @default 1 */
  step?: number
  /** Optional label displayed above the dial. */
  label?: ReactNode
  /** Tick marker degree positions rendered around the dial. @default [0, 45, 90, 135, 180, 225, 270, 315] */
  markers?: readonly number[]
  /** Render the degree value text below the dial. @default true */
  showValueText?: boolean
  /** Disables interaction when true. @default false */
  disabled?: boolean
  /** Form field name for the hidden input. */
  name?: string
}

function AngleSliderBase({
  value,
  defaultValue = 0,
  onValueChange,
  step = 1,
  label,
  markers = DEFAULT_MARKERS,
  showValueText = true,
  disabled,
  name,
}: AngleSliderProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      step={step}
      disabled={disabled}
      name={name}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Thumb />
        <MarkerGroup>
          {markers.map((deg) => (
            <Marker key={deg} value={deg} />
          ))}
        </MarkerGroup>
      </Control>
      {showValueText ? <ValueText /> : null}
      <ArkAngleSlider.HiddenInput />
    </Root>
  )
}

export const AngleSlider = Object.assign(AngleSliderBase, {
  Root,
  Label,
  Control,
  Thumb,
  MarkerGroup,
  Marker,
  ValueText,
  HiddenInput: ArkAngleSlider.HiddenInput,
  Context: ArkAngleSlider.Context,
})
