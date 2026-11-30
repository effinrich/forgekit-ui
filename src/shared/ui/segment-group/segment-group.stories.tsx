import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { SegmentGroup } from "./segment-group";

const options = [
  { label: "All", value: "all" },
  { label: "Primitives", value: "primitives" },
  { label: "Overlays", value: "overlays" },
];

const meta: Meta = {
  title: "DesignSystem/Navigation/SegmentGroup",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const SelectSegment: Story = {
  render: () => (
    <SegmentGroup.Root defaultValue="all">
      <SegmentGroup.Indicator />
      {options.map((option) => (
        <SegmentGroup.Item key={option.value} value={option.value}>
          <SegmentGroup.ItemText>{option.label}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
    </SegmentGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const overlaysRadio = canvas.getByRole("radio", { name: "Overlays" });
    await expect(overlaysRadio).not.toBeChecked();
    await userEvent.click(canvas.getByText("Overlays"));
    await expect(overlaysRadio).toBeChecked();
  },
};
