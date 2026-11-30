import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Code } from "./code";

const meta: Meta<typeof Code> = {
  title: "DesignSystem/Primitives/Code",
  component: Code,
  tags: ["autodocs"],
  args: {
    children: "panda codegen --clean",
    variant: "outline",
  },
};

export default meta;
type Story = StoryObj<typeof Code>;

export const InlineCommand: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText("panda codegen --clean");
    await expect(el).toBeInTheDocument();
    await expect(el.getAttribute("style")).toBeNull();
  },
};
