import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Splitter } from "./splitter";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Splitter",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const HorizontalSplit: Story = {
  render: () => (
    <Splitter.Root panels={[{ id: "tokens" }, { id: "recipes" }]} defaultSize={[50, 50]}>
      <Splitter.Panel id="tokens">Semantic Token Config</Splitter.Panel>
      <Splitter.ResizeTrigger id="tokens:recipes" aria-label="Resize panels" />
      <Splitter.Panel id="recipes">Extracted Recipe Output</Splitter.Panel>
    </Splitter.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Semantic Token Config")).toBeVisible();
    await expect(canvas.getByText("Extracted Recipe Output")).toBeVisible();
    await expect(canvas.getByRole("separator", { name: "Resize panels" })).toBeVisible();
  },
};
