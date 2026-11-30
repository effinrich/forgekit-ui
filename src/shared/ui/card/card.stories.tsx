import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Button } from "../button/button";
import { Card } from "./card";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Card",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const gridCss = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "4",
  maxW: "2xl",
});

export const VariantsAndSizes: Story = {
  render: () => (
    <div className={gridCss}>
      <Card.Root variant="outline" size="md">
        <Card.Header>
          <Card.Title>Outline Card</Card.Title>
          <Card.Description>Default 1px structural hairline.</Card.Description>
        </Card.Header>
        <Card.Body>Single-elevation panel adapting to Obsidian and Light themes.</Card.Body>
        <Card.Footer>
          <Button variant="outline" size="sm">
            Inspect
          </Button>
        </Card.Footer>
      </Card.Root>

      <Card.Root variant="subtle" size="sm">
        <Card.Header>
          <Card.Title>Subtle Card</Card.Title>
          <Card.Description>Quiet surface tint without outer hairline.</Card.Description>
        </Card.Header>
        <Card.Body>Ideal for secondary callouts and compact metadata blocks.</Card.Body>
      </Card.Root>

      <Card.Root variant="elevated" size="md">
        <Card.Header>
          <Card.Title>Elevated Card</Card.Title>
          <Card.Description>Dual-theme semantic drop shadow.</Card.Description>
        </Card.Header>
        <Card.Body>Uses semantic shadows.elevated token.</Card.Body>
      </Card.Root>

      <Card.Root variant="interactive" size="md">
        <Card.Header>
          <Card.Title>Interactive Card</Card.Title>
          <Card.Description>Accent hover border and focus-within outline.</Card.Description>
        </Card.Header>
        <Card.Body>Built for selectable presets and catalog tiles.</Card.Body>
      </Card.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Outline Card" })).toBeInTheDocument();
    await expect(canvas.getByRole("heading", { name: "Subtle Card" })).toBeInTheDocument();
    await expect(canvas.getByRole("heading", { name: "Elevated Card" })).toBeInTheDocument();
    await expect(canvas.getByRole("heading", { name: "Interactive Card" })).toBeInTheDocument();
  },
};
