import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Toc } from "./toc";

const meta: Meta = {
  title: "DesignSystem/Navigation/Toc",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

const HEADINGS = [
  { value: "overview", depth: 2, label: "Overview" },
  { value: "tokens", depth: 2, label: "Semantic Tokens" },
  { value: "dual-theme", depth: 3, label: "Dual-Theme Conditions" },
  { value: "recipes", depth: 2, label: "Slot Recipes" },
];

export const OnThisPageOutline: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <Toc.Root items={HEADINGS}>
        <Toc.Nav aria-label="On this page">
          <Toc.Title>On This Page</Toc.Title>
          <Toc.List>
            {HEADINGS.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </Toc.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation", { name: /on this page/i })).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Semantic Tokens" })).toHaveAttribute(
      "href",
      "#tokens",
    );
    await expect(canvas.getByRole("link", { name: "Dual-Theme Conditions" })).toBeInTheDocument();
  },
};
