import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Progress } from "./progress";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Progress",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const DeterminateProgress: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <Progress.Root value={84} min={0} max={100}>
        <div
          className={css({
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          })}
        >
          <Progress.Label>Recipe Coverage</Progress.Label>
          <Progress.ValueText />
        </div>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuenow", "84");
  },
};
