import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, ChevronDown } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Combobox, Highlight, createListCollection } from "./combobox";

const meta: Meta = {
  title: "DesignSystem/Form/Combobox",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const allItems = [
  { label: "Accordion", value: "accordion" },
  { label: "AlertDialog", value: "alert-dialog" },
  { label: "CommandPalette", value: "command-palette" },
  { label: "DatePicker", value: "date-picker" },
  { label: "SearchSelect", value: "search-select" },
];

function AutocompleteDemo() {
  const [query, setQuery] = useState("");
  const filtered = allItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const collection = createListCollection({ items: filtered });

  return (
    <div className={css({ maxW: "xs" })}>
      <Combobox.Root
        collection={collection}
        onInputValueChange={(details) => setQuery(details.inputValue)}
      >
        <Combobox.Label>Autocomplete Component</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="Type to filter..." />
          <Combobox.Trigger aria-label="Open options">
            <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
          </Combobox.Trigger>
        </Combobox.Control>
        <Combobox.Positioner>
          <Combobox.Content>
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  <Combobox.ItemText>
                    <Highlight query={query} text={item.label} ignoreCase />
                  </Combobox.ItemText>
                  <Combobox.ItemIndicator>
                    <Check className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))
            ) : (
              <Combobox.Empty>No matching components</Combobox.Empty>
            )}
          </Combobox.Content>
        </Combobox.Positioner>
      </Combobox.Root>
    </div>
  );
}

export const AutocompleteWithHighlighting: Story = {
  render: () => <AutocompleteDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", { name: /Autocomplete Component/i });
    await userEvent.click(input);
    await userEvent.type(input, "Command");
    const option = await canvas.findByRole("option", { name: "CommandPalette" });
    await userEvent.click(option);
    await waitFor(() => {
      expect(input).toHaveValue("CommandPalette");
    });
  },
};
