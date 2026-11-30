import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { CommandPalette, type CommandPaletteAction } from "./command-palette";

const meta: Meta = {
  title: "DesignSystem/Overlay/CommandPalette",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const actions: CommandPaletteAction[] = [
  { id: "theme", label: "Toggle Light / Obsidian Theme", group: "Theme", shortcut: "T" },
  { id: "tokens", label: "Open Design Tokens", group: "Studio", shortcut: "G T" },
  { id: "cssgen", label: "Run Panda CSS Extraction", group: "CLI", shortcut: "⌘B" },
];

function CommandPaletteDemo() {
  const [lastRun, setLastRun] = useState("None");
  return (
    <div className={css({ display: "flex", alignItems: "center", gap: "3" })}>
      <CommandPalette actions={actions} onSelectAction={(action) => setLastRun(action.label)} />
      <output className={css({ fontFamily: "mono", fontSize: "xs", color: "fg.muted" })}>
        Ran: {lastRun}
      </output>
    </div>
  );
}

export const SearchAndExecuteCommand: Story = {
  render: () => <CommandPaletteDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Command Palette/i }));
    const search = await canvas.findByRole("textbox", { name: "Search commands" });
    await userEvent.type(search, "Panda");
    const option = await canvas.findByRole("option", { name: /Run Panda CSS Extraction/i });
    await userEvent.click(option);
    await waitFor(() => {
      expect(canvas.getByText("Ran: Run Panda CSS Extraction")).toBeInTheDocument();
    });
  },
};
