import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { DocsHomeView } from "./docs-home-view";

const meta: Meta<typeof DocsHomeView> = {
  title: "Features/DocsHomeView",
  component: DocsHomeView,
  args: {
    onNavigate: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof DocsHomeView>;

export const OverviewAndNavigation: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole("heading", { name: /ForgeKit UI — Accessible primitives/i }),
    ).toBeInTheDocument();
    await expect(canvas.getByText("Platform Pillars")).toBeInTheDocument();
    await expect(canvas.getByText("Primitives")).toBeInTheDocument();
    await expect(canvas.getByText("Form Controls")).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: /Open Theme Builder/i }));
    await expect(args.onNavigate).toHaveBeenCalledWith({ kind: "themes" });

    await userEvent.click(canvas.getByRole("button", { name: /AI & MCP Setup/i }));
    await expect(args.onNavigate).toHaveBeenCalledWith({ kind: "ai-mcp" });
  },
};
