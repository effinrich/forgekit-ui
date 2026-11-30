import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown, ChevronUp } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { NumberInput } from "./number-input";

const meta: Meta = {
  title: "DesignSystem/Form/NumberInput",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const IncrementAndDecrement: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <NumberInput.Root defaultValue="42" min={1} max={100}>
        <NumberInput.Label>Library Components</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <div className={css({ display: "grid", gridTemplateRows: "repeat(2, minmax(0, 1fr))" })}>
            <NumberInput.IncrementTrigger aria-label="Increment">
              <ChevronUp className={css({ h: "3", w: "3" })} aria-hidden="true" />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger aria-label="Decrement">
              <ChevronDown className={css({ h: "3", w: "3" })} aria-hidden="true" />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("spinbutton");
    await expect(input).toHaveValue("42");
    await userEvent.click(canvas.getByRole("button", { name: "Increment" }));
    await waitFor(async () => {
      await expect(input).toHaveValue("43");
    });
    await userEvent.click(canvas.getByRole("button", { name: "Decrement" }));
    await waitFor(async () => {
      await expect(input).toHaveValue("42");
    });
  },
};
