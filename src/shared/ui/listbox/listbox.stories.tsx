import { useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Listbox, createListCollection } from "./listbox";

const meta: Meta = {
  title: "DesignSystem/Form/Listbox",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

function MultiSelectListboxDemo() {
  const collection = useMemo(
    () =>
      createListCollection({
        items: [
          { label: "Obsidian Dark", value: "obsidian", group: "Themes" },
          { label: "Alabaster Light", value: "light", group: "Themes" },
          { label: "Strict Tokens", value: "strict", group: "Guards" },
          { label: "Zero Inline Styles", value: "no-inline", group: "Guards" },
        ],
      }),
    [],
  );

  return (
    <div className={css({ maxW: "xs" })}>
      <Listbox.Root collection={collection} selectionMode="multiple" defaultValue={["obsidian"]}>
        <Listbox.Label>Active Preset Features</Listbox.Label>
        <Listbox.Content>
          <Listbox.ItemGroup>
            <Listbox.ItemGroupLabel>Preset Modules</Listbox.ItemGroupLabel>
            {collection.items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                <Listbox.ItemText>{item.label}</Listbox.ItemText>
                <Listbox.ItemIndicator>
                  <Check className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
                </Listbox.ItemIndicator>
              </Listbox.Item>
            ))}
          </Listbox.ItemGroup>
        </Listbox.Content>
      </Listbox.Root>
    </div>
  );
}

export const MultiSelectGroupedListbox: Story = {
  render: () => <MultiSelectListboxDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const strictOption = canvas.getByRole("option", { name: "Strict Tokens" });
    await expect(strictOption).toHaveAttribute("aria-selected", "false");
    await userEvent.click(strictOption);
    await waitFor(() => {
      expect(strictOption).toHaveAttribute("aria-selected", "true");
    });
  },
};
