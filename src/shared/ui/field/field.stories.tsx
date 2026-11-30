import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Field } from "./field";

const meta: Meta = {
  title: "DesignSystem/Form/Field",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const InvalidFieldValidation: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <Field.Root invalid>
        <Field.Label>Package Scope</Field.Label>
        <Field.Input placeholder="@acme/ui" />
        <Field.HelperText>Must be valid ESM package scope.</Field.HelperText>
        <Field.ErrorText>Inline style attributes are forbidden.</Field.ErrorText>
      </Field.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Package Scope");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await userEvent.type(input, "@obsidian/ui");
    await expect(input).toHaveValue("@obsidian/ui");
    await expect(canvas.getByText("Inline style attributes are forbidden.")).toBeInTheDocument();
  },
};
