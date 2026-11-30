import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { TokensView } from "./tokens-view";

const meta: Meta<typeof TokensView> = {
  title: "Studio/TokensView",
  component: TokensView,
};

export default meta;
type Story = StoryObj<typeof TokensView>;

export const InspectSemanticAndScaleTokens: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("bg.panel")).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "Color Scales" }));
    await expect(canvas.getByText("obsidian.950")).toBeInTheDocument();
    await expect(canvas.getByText("alabaster.0")).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "Typography" }));
    await expect(
      canvas.getByText("Plus Jakarta Sans — Headings & Section Titles"),
    ).toBeInTheDocument();
  },
};
