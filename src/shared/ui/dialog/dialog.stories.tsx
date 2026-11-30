import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { X } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { Dialog } from "./dialog";

const meta: Meta = {
  title: "DesignSystem/Overlay/Dialog",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const OpenAndCloseDialog: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger>Inspect Cutover Gate</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Panda CSS v2 Cutover Gate</Dialog.Title>
          <Dialog.Description>
            Confirm zero inline styles and passing Storybook interaction suites before publishing.
          </Dialog.Description>
          <Dialog.CloseTrigger aria-label="Close dialog">
            <X className={css({ h: "4", w: "4" })} aria-hidden="true" />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Inspect Cutover Gate" }));
    const dialog = await canvas.findByRole("dialog");
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Close dialog" }));
    await expect(dialog).not.toBeVisible();
  },
};
