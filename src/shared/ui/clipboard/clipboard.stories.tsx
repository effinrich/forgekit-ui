import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, Copy } from "lucide-react";
import { expect, spyOn, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Clipboard } from "./clipboard";

const meta: Meta = {
  title: "DesignSystem/Primitives/Clipboard",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const CopyCommandToClipboard: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <Clipboard.Root value="npm install @ark-ui/react @pandacss/dev">
        <Clipboard.Label>Install Dependencies</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input readOnly />
          <Clipboard.Trigger aria-label="Copy install command">
            <Clipboard.Indicator
              copied={
                <>
                  <Check
                    className={css({ h: "3.5", w: "3.5", color: "accent.hover" })}
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              }
            >
              <Copy className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
              <span>Copy</span>
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const writeTextSpy = spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    try {
      const trigger = canvas.getByRole("button", { name: "Copy install command" });
      await expect(canvas.getByLabelText("Install Dependencies")).toHaveValue(
        "npm install @ark-ui/react @pandacss/dev",
      );
      await userEvent.click(trigger);
      await waitFor(() => {
        expect(writeTextSpy).toHaveBeenCalledWith("npm install @ark-ui/react @pandacss/dev");
        expect(canvas.getByText("Copied")).toBeVisible();
      });
    } finally {
      writeTextSpy.mockRestore();
    }
  },
};
