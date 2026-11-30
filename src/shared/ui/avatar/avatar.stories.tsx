import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Avatar } from "./avatar";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Avatar",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const FallbackInitials: Story = {
  render: () => (
    <div className={css({ display: "flex", alignItems: "center", gap: "3" })}>
      <Avatar.Root size="sm">
        <Avatar.Fallback>RT</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="md">
        <Avatar.Fallback>DS</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="lg">
        <Avatar.Fallback>PV</Avatar.Fallback>
      </Avatar.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("RT")).toBeVisible();
    await expect(canvas.getByText("PV")).toBeVisible();
  },
};
