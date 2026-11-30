import type { Meta, StoryObj } from "@storybook/react-vite";
import { Star } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { RatingGroup } from "./rating-group";

const meta: Meta = {
  title: "DesignSystem/Form/RatingGroup",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const InteractiveStarRating: Story = {
  render: () => (
    <RatingGroup.Root count={5} defaultValue={3}>
      <RatingGroup.Label>Recipe Ergonomics Rating</RatingGroup.Label>
      <RatingGroup.Control>
        <RatingGroup.Context>
          {({ items }) =>
            items.map((item) => (
              <RatingGroup.Item key={item} index={item}>
                <RatingGroup.ItemContext>
                  {({ highlighted }) => (
                    <Star
                      className={css({
                        h: "5",
                        w: "5",
                        fill: highlighted ? "currentColor" : "none",
                      })}
                      aria-hidden="true"
                    />
                  )}
                </RatingGroup.ItemContext>
              </RatingGroup.Item>
            ))
          }
        </RatingGroup.Context>
      </RatingGroup.Control>
      <RatingGroup.HiddenInput />
    </RatingGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fiveStars = canvas.getByRole("radio", { name: /5 stars/i });
    await userEvent.click(fiveStars);
    await waitFor(() => {
      expect(fiveStars).toHaveAttribute("aria-checked", "true");
    });
  },
};
