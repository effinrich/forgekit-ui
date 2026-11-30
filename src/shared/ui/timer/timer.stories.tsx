import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pause, Play, RotateCcw } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Timer } from "./timer";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Timer",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const DeploymentCountdownTimer: Story = {
  render: () => (
    <Timer.Root countdown startMs={90 * 1000}>
      <Timer.Area>
        <Timer.Item type="minutes" />
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
      </Timer.Area>
      <Timer.Control>
        <Timer.ActionTrigger action="start">
          <Play className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
          <span>Start</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause">
          <Pause className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
          <span>Pause</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="resume">
          <Play className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
          <span>Resume</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">
          <RotateCcw className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
          <span>Reset</span>
        </Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("01")).toBeInTheDocument();
    await expect(canvas.getByText("30")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Start" }));
    await waitFor(() => {
      expect(canvas.getByRole("button", { name: "Pause" })).toBeVisible();
    });
    await userEvent.click(canvas.getByRole("button", { name: "Pause" }));
  },
};
