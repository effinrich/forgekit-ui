import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { HoverCard } from "./hover-card";

const meta: Meta = {
  title: "DesignSystem/Overlay/HoverCard",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const PreviewOnHover: Story = {
  render: () => (
    <HoverCard.Root openDelay={0} closeDelay={0}>
      <HoverCard.Trigger asChild>
        <a href="#ark-ui">@ark-ui/react</a>
      </HoverCard.Trigger>
      <HoverCard.Positioner>
        <HoverCard.Content>
          <p className={css({ fontSize: "xs", fontWeight: "600", color: "fg.strong" })}>
            Ark UI v5
          </p>
          <p className={css({ mt: "1", fontSize: "xs", color: "fg.muted" })}>
            Headless state-machine primitives backed by Zag.js.
          </p>
        </HoverCard.Content>
      </HoverCard.Positioner>
    </HoverCard.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByRole("link", { name: "@ark-ui/react" }));
    await expect(await canvas.findByText("Ark UI v5")).toBeVisible();
  },
};
