import { ColorPicker as ArkColorPicker, parseColor } from "@ark-ui/react/color-picker"
import type { ReactNode } from "react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const colorPickerRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "trigger",
    "positioner",
    "content",
    "area",
    "areaBackground",
    "areaThumb",
    "channelSlider",
    "channelSliderTrack",
    "channelSliderThumb",
    "channelInput",
    "transparencyGrid",
    "swatchGroup",
    "swatchTrigger",
    "swatch",
    "valueSwatch",
    "valueText",
    "view",
  ],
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
      display: "flex",
      alignItems: "center",
      gap: "2",
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      h: "9",
      px: "2.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.strong",
      fontSize: "xs",
      fontFamily: "mono",
      cursor: "pointer",
      _hover: { borderColor: "border.strong", bg: "bg.subtle" },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
    positioner: {
      zIndex: "40",
    },
    content: {
      display: "flex",
      flexDirection: "column",
      gap: "3",
      w: "64",
      p: "3",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      boxShadow: "elevated",
      "&[hidden]": { display: "none" },
    },
    area: {
      position: "relative",
      h: "32",
      width: "100%",
      borderRadius: "sm",
      overflow: "hidden",
      cursor: "crosshair",
    },
    areaBackground: {
      width: "100%",
      height: "100%",
      borderRadius: "sm",
    },
    areaThumb: {
      w: "3.5",
      h: "3.5",
      borderRadius: "full",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "#FFFFFF",
      boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.5)",
      transform: "translate(-50%, -50%)",
    },
    channelSlider: {
      position: "relative",
      width: "100%",
      borderRadius: "full",
    },
    channelSliderTrack: {
      h: "3",
      width: "100%",
      borderRadius: "full",
    },
    channelSliderThumb: {
      w: "4",
      h: "4",
      borderRadius: "full",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "#FFFFFF",
      boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.45)",
      transform: "translate(-50%, -50%)",
    },
    channelInput: {
      h: "8",
      px: "2.5",
      width: "100%",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      color: "fg.strong",
      fontSize: "xs",
      fontFamily: "mono",
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "1px",
      },
    },
    transparencyGrid: {
      borderRadius: "sm",
    },
    swatchGroup: {
      display: "flex",
      flexWrap: "wrap",
      gap: "2",
    },
    swatchTrigger: {
      p: "0",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "transparent",
      cursor: "pointer",
      overflow: "hidden",
      _hover: { borderColor: "border.strong" },
      '&[data-state="checked"]': {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "1px",
      },
    },
    swatch: {
      display: "block",
      w: "6",
      h: "6",
      borderRadius: "xs",
    },
    valueSwatch: {
      display: "inline-block",
      w: "4",
      h: "4",
      borderRadius: "xs",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
    },
    valueText: {
      fontFamily: "mono",
      fontSize: "xs",
      color: "fg.strong",
    },
    view: {
      display: "flex",
      alignItems: "center",
      gap: "2",
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(colorPickerRecipe)

const Root = withProvider(ArkColorPicker.Root, "root")
const Label = withContext(ArkColorPicker.Label, "label")
const Control = withContext(ArkColorPicker.Control, "control")
const Trigger = withContext(ArkColorPicker.Trigger, "trigger")
const Positioner = withContext(ArkColorPicker.Positioner, "positioner")
const Content = withContext(ArkColorPicker.Content, "content")
const Area = withContext(ArkColorPicker.Area, "area")
const AreaBackground = withContext(ArkColorPicker.AreaBackground, "areaBackground")
const AreaThumb = withContext(ArkColorPicker.AreaThumb, "areaThumb")
const ChannelSlider = withContext(ArkColorPicker.ChannelSlider, "channelSlider")
const ChannelSliderTrack = withContext(ArkColorPicker.ChannelSliderTrack, "channelSliderTrack")
const ChannelSliderThumb = withContext(ArkColorPicker.ChannelSliderThumb, "channelSliderThumb")
const ChannelInput = withContext(ArkColorPicker.ChannelInput, "channelInput")
const TransparencyGrid = withContext(ArkColorPicker.TransparencyGrid, "transparencyGrid")
const SwatchGroup = withContext(ArkColorPicker.SwatchGroup, "swatchGroup")
const SwatchTrigger = withContext(ArkColorPicker.SwatchTrigger, "swatchTrigger")
const Swatch = withContext(ArkColorPicker.Swatch, "swatch")
const ValueSwatch = withContext(ArkColorPicker.ValueSwatch, "valueSwatch")
const ValueText = withContext(ArkColorPicker.ValueText, "valueText")
const View = withContext(ArkColorPicker.View, "view")

export type ColorPickerRootProps = NoInlineStyle<ComponentProps<typeof Root>>

const DEFAULT_SWATCHES = ["#10B981", "#047857", "#F59E0B", "#EF4444", "#38BDF8"] as const

export interface ColorPickerProps {
  /** Controlled CSS/hex color string. */
  value?: string
  /** Initial CSS/hex color string for uncontrolled usage. @default "#10B981" */
  defaultValue?: string
  /** Callback fired when the selected color changes. */
  onValueChange?: (hex: string) => void
  /** Optional label displayed above the control. */
  label?: ReactNode
  /** Preset swatch hex colors displayed in the picker popover. */
  swatches?: readonly string[]
  /** Render the editable hex input alongside the swatch trigger. @default true */
  showInput?: boolean
  /** Disables interaction when true. @default false */
  disabled?: boolean
  /** Form field name for the hidden input. */
  name?: string
}

function ColorPickerBase({
  value,
  defaultValue = "#10B981",
  onValueChange,
  label,
  swatches = DEFAULT_SWATCHES,
  showInput = true,
  disabled,
  name,
}: ColorPickerProps) {
  return (
    <Root
      value={value ? parseColor(value) : undefined}
      defaultValue={parseColor(defaultValue)}
      disabled={disabled}
      name={name}
      onValueChange={onValueChange ? (details) => onValueChange(details.valueAsString) : undefined}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Trigger aria-label="Pick color">
          <ValueSwatch />
          <ValueText />
        </Trigger>
        {showInput ? <ChannelInput channel="hex" aria-label="Hex color value" /> : null}
      </Control>
      <Positioner>
        <Content>
          <Area>
            <AreaBackground />
            <AreaThumb />
          </Area>
          <ChannelSlider channel="hue">
            <ChannelSliderTrack />
            <ChannelSliderThumb />
          </ChannelSlider>
          {swatches.length > 0 ? (
            <SwatchGroup>
              {swatches.map((hex) => (
                <SwatchTrigger key={hex} value={hex} aria-label={`Select ${hex}`}>
                  <Swatch value={hex} />
                </SwatchTrigger>
              ))}
            </SwatchGroup>
          ) : null}
        </Content>
      </Positioner>
      <ArkColorPicker.HiddenInput />
    </Root>
  )
}

export const ColorPicker = Object.assign(ColorPickerBase, {
  Root,
  Label,
  Control,
  Trigger,
  Positioner,
  Content,
  Area,
  AreaBackground,
  AreaThumb,
  ChannelSlider,
  ChannelSliderTrack,
  ChannelSliderThumb,
  ChannelInput,
  TransparencyGrid,
  SwatchGroup,
  SwatchTrigger,
  Swatch,
  ValueSwatch,
  ValueText,
  View,
  HiddenInput: ArkColorPicker.HiddenInput,
  Context: ArkColorPicker.Context,
})

export { parseColor }
