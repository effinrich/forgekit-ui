import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { QrCode } from "./qr-code";

const meta: Meta = {
  title: "DesignSystem/Primitives/QrCode",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const SemanticThemeQrCode: Story = {
  render: () => (
    <QrCode.Root value="https://obsidian-ui.dev/preset" size="md">
      <QrCode.Frame aria-label="Obsidian UI Preset QR Code">
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.DownloadTrigger fileName="obsidian-preset.svg" mimeType="image/svg+xml">
        <Download className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
        <span>Export SVG</span>
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByLabelText("Obsidian UI Preset QR Code");
    await expect(frame).toBeInTheDocument();
    await expect(frame.querySelector("path")).not.toBeNull();
    await expect(canvas.getByRole("button", { name: "Export SVG" })).toBeInTheDocument();
  },
};
