import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, ChevronDown } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Select, createListCollection } from "./select";

const meta: Meta = {
  title: "DesignSystem/Form/Select",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const groupedItems = [
  { label: "Obsidian Dark", value: "obsidian", group: "Themes" },
  { label: "High-Contrast Light", value: "light", group: "Themes" },
  { label: "Panda CSS v2", value: "panda-v2", group: "Engine" },
  { label: "Ark UI v5", value: "ark-v5", group: "Engine" },
];

const collection = createListCollection({ items: groupedItems });

export const GroupedSelectMenu: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <Select.Root collection={collection} size="md">
        <Select.Label>Preset Target</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Select preset target..." />
            <Select.Indicator>
              <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
            </Select.Indicator>
          </Select.Trigger>
          <Select.ClearTrigger>Clear</Select.ClearTrigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {["Themes", "Engine"].map((groupName) => (
              <Select.ItemGroup key={groupName}>
                <Select.ItemGroupLabel>{groupName}</Select.ItemGroupLabel>
                {groupedItems
                  .filter((item) => item.group === groupName)
                  .map((item) => (
                    <Select.Item key={item.value} item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator>
                        <Check className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
              </Select.ItemGroup>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect />
      </Select.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox", { name: /Preset Target/i });
    await userEvent.click(trigger);
    const option = await canvas.findByRole("option", { name: "Panda CSS v2" });
    await userEvent.click(option);
    await waitFor(() => {
      expect(trigger).toHaveTextContent("Panda CSS v2");
    });
  },
};
