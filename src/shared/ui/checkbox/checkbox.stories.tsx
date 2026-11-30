import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { Checkbox } from "./checkbox";

const meta: Meta = {
  title: "DesignSystem/Form/Checkbox",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const ToggleCheckbox: Story = {
  render: () => (
    <Checkbox.Root>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Check className={css({ h: "3", w: "3" })} aria-hidden="true" />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Enforce Omit&lt;..., &apos;style&apos;&gt;</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(canvas.getByText(/Enforce Omit/i));
    await expect(checkbox).toBeChecked();
  },
};
