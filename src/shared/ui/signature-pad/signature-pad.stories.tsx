import type { Meta, StoryObj } from "@storybook/react-vite";
import { RotateCcw } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { SignaturePad } from "./signature-pad";

const meta: Meta = {
  title: "DesignSystem/Form/SignaturePad",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const VectorApprovalSignature: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <SignaturePad.Root>
        <SignaturePad.Label>Design Sign-Off</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger aria-label="Clear signature">
            <RotateCcw className={css({ h: "3", w: "3" })} aria-hidden="true" />
            <span>Clear</span>
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Design Sign-Off")).toBeInTheDocument();
    await expect(canvas.getByRole("application", { name: "signature pad" })).toBeInTheDocument();
  },
};
