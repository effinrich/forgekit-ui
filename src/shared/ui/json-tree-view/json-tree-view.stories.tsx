import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronRight } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { JsonTreeView } from "./json-tree-view";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/JsonTreeView",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const SAMPLE_TOKENS = {
  preset: "obsidianPreset",
  components: 70,
  zeroInlineStyles: true,
  themes: {
    obsidian: "#090C10",
    light: "#F8FAFC",
  },
};

export const InspectTokenTree: Story = {
  render: () => (
    <div className={css({ maxW: "md" })}>
      <JsonTreeView.Root data={SAMPLE_TOKENS} defaultExpandedDepth={2}>
        <JsonTreeView.Tree
          arrow={<ChevronRight className={css({ h: "3", w: "3" })} aria-hidden="true" />}
        />
      </JsonTreeView.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('"obsidianPreset"')).toBeInTheDocument();
    await expect(canvas.getByText('"#090C10"')).toBeInTheDocument();
  },
};
