import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Text } from "./text";

const meta: Meta<typeof Text> = {
  title: "DesignSystem/Primitives/Text",
  component: Text,
  tags: ["autodocs"],
  args: {
    children: "Static atomic CSS extracted via Rust/Oxc with zero runtime style attributes.",
    size: "sm",
    tone: "muted",
    truncate: true,
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const TruncatedText: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText(/Static atomic CSS extracted/i);
    await expect(el).toHaveAttribute("data-truncate", "");
    await expect(el.getAttribute("style")).toBeNull();
  },
};
