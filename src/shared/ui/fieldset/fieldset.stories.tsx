import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Field } from "../field/field";
import { Fieldset } from "./fieldset";

const meta: Meta = {
  title: "DesignSystem/Form/Fieldset",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const GroupedFormFields: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <Fieldset.Root>
        <Fieldset.Legend>Preset Metadata</Fieldset.Legend>
        <Fieldset.HelperText>
          Defines exported package name and semantic token prefix.
        </Fieldset.HelperText>
        <Field.Root>
          <Field.Label>Preset Name</Field.Label>
          <Field.Input defaultValue="forgekit-ui" />
        </Field.Root>
      </Fieldset.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Preset Metadata")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Preset Name")).toHaveValue("forgekit-ui");
  },
};
