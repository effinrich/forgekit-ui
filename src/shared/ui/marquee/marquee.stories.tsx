import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Marquee } from "./marquee";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Marquee",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const TOKENS = [
  "bg.canvas",
  "bg.panel",
  "fg.strong",
  "accent.default",
  "border.strong",
  "shadows.elevated",
];

export const SemanticTokenTicker: Story = {
  render: () => (
    <div className={css({ maxW: "lg" })}>
      <Marquee.Root pauseOnInteraction>
        <Marquee.Edge side="start" />
        <Marquee.Viewport>
          <Marquee.Content>
            {TOKENS.map((token) => (
              <Marquee.Item key={token}>{token}</Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
        <Marquee.Edge side="end" />
      </Marquee.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("region", { name: "Marquee content" })).toBeInTheDocument();
    await expect(canvas.getAllByText("accent.default").length).toBeGreaterThanOrEqual(1);
  },
};
