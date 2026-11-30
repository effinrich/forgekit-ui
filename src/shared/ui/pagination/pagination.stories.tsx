import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Pagination } from "./pagination";

const meta: Meta = {
  title: "DesignSystem/Navigation/Pagination",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const NavigatePages: Story = {
  render: () => (
    <Pagination.Root count={50} pageSize={10} siblingCount={1} defaultPage={1}>
      <Pagination.PrevTrigger>Prev</Pagination.PrevTrigger>
      <Pagination.Context>
        {(pagination) =>
          pagination.pages.map((page, index) =>
            page.type === "page" ? (
              <Pagination.Item key={index} {...page}>
                {page.value}
              </Pagination.Item>
            ) : (
              <Pagination.Ellipsis key={index} index={index}>
                &#8230;
              </Pagination.Ellipsis>
            ),
          )
        }
      </Pagination.Context>
      <Pagination.NextTrigger>Next</Pagination.NextTrigger>
    </Pagination.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page2 = canvas.getByRole("button", { name: "page 2" });
    await userEvent.click(page2);
    await expect(page2).toHaveAttribute("aria-current", "page");
  },
};
