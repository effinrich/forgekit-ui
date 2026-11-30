import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Kbd } from "./kbd";

const meta: Meta<typeof Kbd> = {
  title: "DesignSystem/Primitives/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  args: {
    children: "Cmd + K",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Kbd>;

export const ShortcutKey: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText("Cmd + K");
    await expect(el).toBeInTheDocument();
    await expect(el.getAttribute("style")).toBeNull();
  },
};
