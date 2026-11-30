import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Moon, Sun } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { Button } from "../button/button";
import { Swap } from "./swap";

const meta: Meta = {
  title: "DesignSystem/Primitives/Swap",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

function ThemeIconSwapDemo() {
  const [swapped, setSwapped] = useState(false);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setSwapped((prev) => !prev)}
      aria-pressed={swapped}
    >
      <Swap.Root swap={swapped}>
        <Swap.Indicator type="on">
          <Sun className={css({ h: "4", w: "4", color: "status.amber.fg" })} aria-hidden="true" />
        </Swap.Indicator>
        <Swap.Indicator type="off">
          <Moon className={css({ h: "4", w: "4", color: "accent.hover" })} aria-hidden="true" />
        </Swap.Indicator>
      </Swap.Root>
      <span>{swapped ? "Alabaster Light" : "Obsidian Dark"}</span>
    </Button>
  );
}

export const AnimatedIconSwap: Story = {
  render: () => <ThemeIconSwapDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Obsidian Dark" });
    await userEvent.click(btn);
    await waitFor(() => {
      expect(canvas.getByRole("button", { name: "Alabaster Light" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  },
};
