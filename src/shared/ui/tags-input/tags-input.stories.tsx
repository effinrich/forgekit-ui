import type { Meta, StoryObj } from "@storybook/react-vite";
import { X } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "styled-system/css";
import { TagsInput } from "./tags-input";

const meta: Meta = {
  title: "DesignSystem/Form/TagsInput",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const AddAndRemoveTags: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <TagsInput.Root defaultValue={["ark-ui", "panda-v2"]}>
        <TagsInput.Context>
          {(api) => (
            <>
              <TagsInput.Label>Design System Tags</TagsInput.Label>
              <TagsInput.Control>
                {api.value.map((value, index) => (
                  <TagsInput.Item key={index} index={index} value={value}>
                    <TagsInput.ItemPreview>
                      <TagsInput.ItemText>{value}</TagsInput.ItemText>
                      <TagsInput.ItemDeleteTrigger aria-label={`Remove ${value}`}>
                        <X className={css({ h: "3", w: "3" })} aria-hidden="true" />
                      </TagsInput.ItemDeleteTrigger>
                    </TagsInput.ItemPreview>
                    <TagsInput.ItemInput />
                  </TagsInput.Item>
                ))}
                <TagsInput.Input placeholder="Add tag..." />
              </TagsInput.Control>
              <TagsInput.HiddenInput />
            </>
          )}
        </TagsInput.Context>
      </TagsInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("Add tag...");
    await userEvent.type(input, "oxlint{Enter}");
    await waitFor(() => {
      expect(canvas.getByText("oxlint")).toBeInTheDocument();
    });
  },
};
