import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { X } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { Button } from "../button/button";
import { Toast, Toaster, createToaster } from "./toast";

const storyToaster = createToaster({
  placement: "bottom-end",
  overlap: true,
  gap: 12,
});

function ToastDemo() {
  return (
    <div className={css({ display: "flex", flexDirection: "column", gap: "4" })}>
      <Button
        variant="solid"
        onClick={() =>
          storyToaster.create({
            title: "Panda CSS extracted",
            description: "Static stylesheet written without runtime overhead.",
            type: "success",
          })
        }
      >
        Trigger Toast
      </Button>
      <Toaster toaster={storyToaster}>
        {(toast) => (
          <Toast.Root key={toast.id}>
            <Toast.Title>{toast.title}</Toast.Title>
            <Toast.Description>{toast.description}</Toast.Description>
            <Toast.CloseTrigger aria-label="Dismiss toast">
              <X className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
            </Toast.CloseTrigger>
          </Toast.Root>
        )}
      </Toaster>
    </div>
  );
}

const meta: Meta = {
  title: "DesignSystem/Overlay/Toast",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const DispatchToast: Story = {
  render: () => <ToastDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Trigger Toast" }));
    await expect(await canvas.findByText("Panda CSS extracted")).toBeVisible();
  },
};
