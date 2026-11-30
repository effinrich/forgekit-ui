import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { CatalogView } from "./catalog-view";

const meta: Meta<typeof CatalogView> = {
  title: "Studio/CatalogView",
  component: CatalogView,
};

export default meta;
type Story = StoryObj<typeof CatalogView>;

export const BrowseAndFilterCategories: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { name: "Component Library" })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: /Form Controls/i }));
    await expect(canvas.getByText("Preset Namespace")).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: /Data Display/i }));
    await expect(canvas.getByText("Panda CSS v2 Extraction")).toBeInTheDocument();

    const searchInput = canvas.getByRole("textbox", { name: /Filter components/i });
    await userEvent.type(searchInput, "Table");
    await expect(canvas.getByRole("heading", { name: "Table" })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: /Clear component filter/i }));
    await expect(canvas.getByText("Panda CSS v2 Extraction")).toBeInTheDocument();
  },
};
