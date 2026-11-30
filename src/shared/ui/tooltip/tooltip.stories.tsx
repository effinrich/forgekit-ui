import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Tooltip } from "./tooltip";

const meta: Meta = {
  title: "DesignSystem/Overlay/Tooltip",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const HoverToReveal: Story = {
  render: () => (
    <Tooltip.Root openDelay={0} closeDelay={0}>
      <Tooltip.Trigger>Static Extraction</Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content>Zero runtime style injection via Panda CSS v2</Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Static Extraction" });
    await userEvent.hover(trigger);
    await expect(
      await canvas.findByText("Zero runtime style injection via Panda CSS v2"),
    ).toBeVisible();
  },
};
