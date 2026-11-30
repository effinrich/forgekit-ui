import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Skeleton } from "./skeleton";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Skeleton",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const PlaceholderStack: Story = {
  render: () => (
    <div className={css({ display: "flex", flexDirection: "column", gap: "2", maxW: "xs" })}>
      <Skeleton height="md" width="half" />
      <Skeleton height="sm" width="full" />
      <Skeleton height="sm" width="quarter" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hiddenNodes = canvasElement.querySelectorAll('[aria-hidden="true"]');
    await expect(hiddenNodes.length).toBe(3);
  },
};
