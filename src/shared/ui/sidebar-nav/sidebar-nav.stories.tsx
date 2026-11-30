import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { SidebarNav } from "./sidebar-nav";

const meta: Meta = {
  title: "DesignSystem/Navigation/SidebarNav",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const GroupedSectionNavigation: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <SidebarNav.Root aria-label="Documentation sections">
        <SidebarNav.Group>
          <SidebarNav.GroupLabel>Foundations</SidebarNav.GroupLabel>
          <SidebarNav.List>
            <SidebarNav.Item>
              <SidebarNav.Link href="#tokens" aria-current="page">
                <span>Design Tokens</span>
                <SidebarNav.Badge>36</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
            <SidebarNav.Item>
              <SidebarNav.Link href="#typography">
                <span>Typography</span>
                <SidebarNav.Badge>8</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
          </SidebarNav.List>
        </SidebarNav.Group>
        <SidebarNav.Group>
          <SidebarNav.GroupLabel>Library</SidebarNav.GroupLabel>
          <SidebarNav.List>
            <SidebarNav.Item>
              <SidebarNav.Link href="#components">
                <span>Components</span>
                <SidebarNav.Badge>84</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
          </SidebarNav.List>
        </SidebarNav.Group>
      </SidebarNav.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("navigation", { name: "Documentation sections" }),
    ).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: /Design Tokens/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};
