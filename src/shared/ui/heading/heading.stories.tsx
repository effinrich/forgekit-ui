import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Heading } from "./heading";

const meta: Meta<typeof Heading> = {
  title: "DesignSystem/Primitives/Heading",
  component: Heading,
  tags: ["autodocs"],
  args: {
    children: "Panda CSS v2 Token Scale",
    size: "lg",
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const LargeHeading: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { name: "Panda CSS v2 Token Scale" });
    await expect(heading).toBeInTheDocument();
    await expect(heading.getAttribute("style")).toBeNull();
  },
};
