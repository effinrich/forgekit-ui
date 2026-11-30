import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { AiMcpView } from "./ai-mcp-view";

const meta: Meta<typeof AiMcpView> = {
  title: "Features/AiMcpView",
  component: AiMcpView,
};

export default meta;
type Story = StoryObj<typeof AiMcpView>;

export const UpstreamMcpAndGeneratedArtifacts: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole("heading", { name: /AI, Skills & MCP Hub/i }),
    ).toBeInTheDocument();
    await expect(canvas.getByText("npx skills add effinrich/forgekit-ui")).toBeInTheDocument();
    await expect(canvas.getByText("npx -y @ark-ui/mcp")).toBeInTheDocument();
    await expect(canvas.getByRole("cell", { name: "list_components" })).toBeInTheDocument();
    await expect(canvas.getByRole("cell", { name: "validate_snippet" })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "Cursor" }));
    await expect(canvas.getByText(/\.cursor\/mcp\.json/i)).toBeInTheDocument();

    await expect(canvas.getByText(/\/registry\.json · forgekit:\/\/registry/i)).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "llms.txt" }));
    await expect(canvas.getByText(/\/llms\.txt · forgekit:\/\/llms/i)).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "llms-full.txt" }));
    await expect(canvas.getByText(/Full 84-component API & token manual/i)).toBeInTheDocument();
  },
};
