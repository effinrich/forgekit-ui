import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Link } from "./link";

const meta: Meta<typeof Link> = {
  title: "DesignSystem/Primitives/Link",
  component: Link,
  tags: ["autodocs"],
  args: {
    href: "#/docs/getting-started",
    children: "Read ForgeKit Getting Started Guide",
    current: true,
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const CurrentLink: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Read ForgeKit Getting Started Guide" });
    await expect(link).toHaveAttribute("data-current", "");
    await expect(link.getAttribute("style")).toBeNull();
  },
};
