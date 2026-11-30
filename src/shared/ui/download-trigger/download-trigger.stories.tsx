import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { DownloadTrigger } from "./download-trigger";

const meta: Meta = {
  title: "DesignSystem/Primitives/DownloadTrigger",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const SAMPLE_JSON = JSON.stringify({ preset: "obsidianPreset", components: 84 }, null, 2);

export const ExportPresetJson: Story = {
  render: () => (
    <div className={css({ display: "flex", alignItems: "center", gap: "3" })}>
      <DownloadTrigger
        variant="solid"
        size="sm"
        data={SAMPLE_JSON}
        fileName="obsidian-preset.json"
        mimeType="application/json"
      >
        <Download className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
        <span>Export JSON</span>
      </DownloadTrigger>
      <DownloadTrigger
        variant="outline"
        size="sm"
        data="/* Obsidian Tokens */"
        fileName="tokens.css"
        mimeType="text/css"
      >
        <Download className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
        <span>Export CSS</span>
      </DownloadTrigger>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Export JSON" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Export CSS" })).toBeInTheDocument();
  },
};
