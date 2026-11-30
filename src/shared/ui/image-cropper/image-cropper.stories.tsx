import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { ImageCropper } from "./image-cropper";

const meta: Meta = {
  title: "DesignSystem/Form/ImageCropper",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const SAMPLE_PREVIEW_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090C10"/><stop offset="50%" stop-color="#047857"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="320" cy="180" r="96" fill="none" stroke="#F0F6FC" stroke-opacity="0.35" stroke-width="2"/></svg>',
  );

export const InteractiveCropFrame: Story = {
  render: () => (
    <div className={css({ maxW: "md" })}>
      <ImageCropper.Root defaultZoom={1}>
        <ImageCropper.Viewport>
          <ImageCropper.Image src={SAMPLE_PREVIEW_SVG} alt="Obsidian gradient asset" />
          <ImageCropper.Selection>
            <ImageCropper.Grid axis="horizontal" />
            <ImageCropper.Grid axis="vertical" />
            {ImageCropper.handles.map((position) => (
              <ImageCropper.Handle key={position} position={position} />
            ))}
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByAltText("Obsidian gradient asset")).toBeInTheDocument();
  },
};
