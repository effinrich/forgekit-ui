import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { ColorPicker, parseColor } from "./color-picker";

const meta: Meta = {
  title: "DesignSystem/Form/ColorPicker",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const PRESET_SWATCHES = ["#10B981", "#047857", "#F59E0B", "#EF4444", "#38BDF8"];

export const AccentTokenColorPicker: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <ColorPicker.Root defaultValue={parseColor("#10B981")}>
        <ColorPicker.Label>Accent Semantic Token</ColorPicker.Label>
        <ColorPicker.Control>
          <ColorPicker.Trigger aria-label="Pick accent color">
            <ColorPicker.ValueSwatch />
            <ColorPicker.ValueText />
          </ColorPicker.Trigger>
          <ColorPicker.ChannelInput channel="hex" aria-label="Hex color value" />
        </ColorPicker.Control>
        <ColorPicker.Positioner>
          <ColorPicker.Content>
            <ColorPicker.Area>
              <ColorPicker.AreaBackground />
              <ColorPicker.AreaThumb />
            </ColorPicker.Area>
            <ColorPicker.ChannelSlider channel="hue">
              <ColorPicker.ChannelSliderTrack />
              <ColorPicker.ChannelSliderThumb />
            </ColorPicker.ChannelSlider>
            <ColorPicker.SwatchGroup>
              {PRESET_SWATCHES.map((hex) => (
                <ColorPicker.SwatchTrigger key={hex} value={hex} aria-label={`Select ${hex}`}>
                  <ColorPicker.Swatch value={hex} />
                </ColorPicker.SwatchTrigger>
              ))}
            </ColorPicker.SwatchGroup>
          </ColorPicker.Content>
        </ColorPicker.Positioner>
        <ColorPicker.HiddenInput />
      </ColorPicker.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Accent Semantic Token" });
    await userEvent.click(trigger);
    const amberSwatch = await canvas.findByRole("button", { name: "Select #F59E0B" });
    await userEvent.click(amberSwatch);
    await waitFor(() => {
      expect(canvas.getByRole("textbox", { name: "Hex color value" })).toHaveValue("#F59E0B");
    });
  },
};
