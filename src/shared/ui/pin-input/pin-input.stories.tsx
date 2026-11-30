import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { PinInput } from "./pin-input";

const meta: Meta = {
  title: "DesignSystem/Form/PinInput",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const TypePinCode: Story = {
  render: () => (
    <PinInput.Root>
      <PinInput.Label>Release Verification Code</PinInput.Label>
      <PinInput.Control>
        {[0, 1, 2, 3].map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByRole("textbox");
    await expect(inputs).toHaveLength(4);
    await userEvent.type(inputs[0], "2026");
    await expect(inputs[0]).toHaveValue("2");
    await expect(inputs[3]).toHaveValue("6");
  },
};
