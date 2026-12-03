import type { ReactNode } from "react"
import { Slider as ArkSlider } from "@ark-ui/react/slider"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const sliderRecipe = sva({
  slots: ["root", "label", "valueText", "control", "track", "range", "thumb"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "2", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    valueText: { fontFamily: "mono", fontSize: "xs", color: "accent.hover" },
    control: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      h: "5",
      userSelect: "none",
      touchAction: "none",
    },
    track: {
      flex: "1",
      h: "1.5",
      borderRadius: "full",
      bg: "bg.muted",
      overflow: "hidden",
    },
    range: {
      h: "100%",
      bg: "accent.default",
    },
    thumb: {
      w: "4",
      h: "4",
      borderRadius: "sm",
      bg: "accent.default",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "accent.hover",
      cursor: "grab",
      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
  },
})

const headerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})

const { withProvider, withContext } = createSlotRecipeContext(sliderRecipe)

const Root = withProvider(ArkSlider.Root, "root")
const Label = withContext(ArkSlider.Label, "label")
const ValueText = withContext(ArkSlider.ValueText, "valueText")
const Control = withContext(ArkSlider.Control, "control")
const Track = withContext(ArkSlider.Track, "track")
const Range = withContext(ArkSlider.Range, "range")
const Thumb = withContext(ArkSlider.Thumb, "thumb")

export type SliderRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface SliderProps {
  /** Label rendered above the slider track. */
  label?: ReactNode
  /** Shows the live formatted numeric value beside the label. @default true */
  showValue?: boolean
  /** Controlled slider thumb values (pass 2 values for a range slider). */
  value?: number[]
  /** Uncontrolled initial thumb values. @default [50] */
  defaultValue?: number[]
  /** Called continuously as slider thumb(s) move. */
  onValueChange?: (value: number[]) => void
  /** Called when the user finishes dragging. */
  onValueChangeEnd?: (value: number[]) => void
  /** Minimum numeric value. @default 0 */
  min?: number
  /** Maximum numeric value. @default 100 */
  max?: number
  /** Step increment. @default 1 */
  step?: number
  /** Disables user interaction. */
  disabled?: boolean
  /** Prevents changes while remaining focusable. */
  readOnly?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function SliderBase({
  label,
  showValue = true,
  value,
  defaultValue = [50],
  onValueChange,
  onValueChangeEnd,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  readOnly,
  name,
  className,
}: SliderProps) {
  const thumbCount = Math.max(1, (value ?? defaultValue).length)
  return (
    <Root
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      onValueChangeEnd={onValueChangeEnd ? (details) => onValueChangeEnd(details.value) : undefined}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      className={className}
    >
      {label || showValue ? (
        <div className={headerRow}>
          {label ? <Label>{label}</Label> : <span />}
          {showValue ? <ValueText /> : null}
        </div>
      ) : null}
      <Control>
        <Track>
          <Range />
        </Track>
        {Array.from({ length: thumbCount }, (_, idx) => (
          <Thumb key={idx} index={idx}>
            <ArkSlider.HiddenInput />
          </Thumb>
        ))}
      </Control>
    </Root>
  )
}

export const Slider = Object.assign(SliderBase, {
  Root,
  Label,
  ValueText,
  Control,
  Track,
  Range,
  Thumb,
  HiddenInput: ArkSlider.HiddenInput,
})
