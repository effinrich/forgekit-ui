import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";
import { IconButton } from "./icon-button";

const meta: Meta<typeof IconButton> = {
  title: "DesignSystem/Primitives/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: {
    "aria-label": "Add component recipe",
    onClick: fn(),
    children: <Plus className={css({ h: "4", w: "4" })} aria-hidden="true" />,
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const ClickAccessibleIconButton: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Add component recipe" });
    await expect(btn.getAttribute("style")).toBeNull();
    await userEvent.click(btn);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
