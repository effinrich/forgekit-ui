import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Volume2, VolumeX } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Toggle } from "./toggle";

const meta: Meta = {
  title: "DesignSystem/Primitives/Toggle",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const StatefulToggleButton: Story = {
  render: () => (
    <div className={css({ display: "flex", alignItems: "center", gap: "3" })}>
      <Toggle.Root variant="outline" aria-label="Mute notifications">
        <Toggle.Indicator
          fallback={<Volume2 className={css({ h: "4", w: "4" })} aria-hidden="true" />}
        >
          <VolumeX className={css({ h: "4", w: "4" })} aria-hidden="true" />
        </Toggle.Indicator>
        <span>Mute</span>
      </Toggle.Root>
      <Toggle.Root variant="subtle" defaultPressed aria-label="Bookmark preset">
        <Bookmark className={css({ h: "4", w: "4" })} aria-hidden="true" />
        <span>Pinned</span>
      </Toggle.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const muteBtn = canvas.getByRole("button", { name: "Mute notifications" });
    await expect(muteBtn).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(muteBtn);
    await waitFor(() => {
      expect(muteBtn).toHaveAttribute("aria-pressed", "true");
    });
  },
};
