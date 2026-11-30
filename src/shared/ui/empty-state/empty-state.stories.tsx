import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Button } from "../button/button";
import { EmptyState } from "./empty-state";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/EmptyState",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const DefaultEmptySurface: Story = {
  render: () => (
    <div className={css({ maxW: "md" })}>
      <EmptyState.Root size="md">
        <EmptyState.Icon>
          <Inbox className={css({ h: "5", w: "5" })} aria-hidden="true" />
        </EmptyState.Icon>
        <EmptyState.Title>No custom themes saved</EmptyState.Title>
        <EmptyState.Description>
          Fork the Obsidian preset to define brand-specific accent and surface tokens.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button variant="solid" size="sm">
            Create Preset
          </Button>
          <Button variant="outline" size="sm">
            Import JSON
          </Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "No custom themes saved" }),
    ).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Create Preset" })).toBeInTheDocument();
  },
};
