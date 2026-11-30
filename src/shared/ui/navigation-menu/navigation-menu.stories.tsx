import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { NavigationMenu } from "./navigation-menu";

const meta: Meta = {
  title: "DesignSystem/Navigation/NavigationMenu",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const OpenDropdownNavSection: Story = {
  render: () => (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="components">
          <NavigationMenu.Trigger>
            <span>Components</span>
            <ChevronDown className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#forms">Form Controls</NavigationMenu.Link>
            <NavigationMenu.Link href="#overlays">Overlays &amp; Dialogs</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="tokens">
          <NavigationMenu.Link href="#tokens">Tokens</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Components" });
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(canvas.getByRole("link", { name: "Form Controls" })).toBeVisible();
    });
  },
};
