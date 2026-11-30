import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { expect, within } from "storybook/test";
import { Alert } from "./alert";

const meta: Meta = {
  title: "DesignSystem/Overlay/Alert",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Tones: Story = {
  render: () => (
    <div className={css({ display: "flex", flexDirection: "column", gap: "3", maxW: "md" })}>
      <Alert.Root tone="success" role="alert">
        <Alert.Icon>
          <CheckCircle2 className={css({ h: "4", w: "4" })} aria-hidden="true" />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Zero inline styles</Alert.Title>
          <Alert.Description>
            All 42 primitives enforce Omit&lt;P, &apos;style&apos;&gt;.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
      <Alert.Root tone="warning">
        <Alert.Icon>
          <TriangleAlert className={css({ h: "4", w: "4" })} aria-hidden="true" />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Preflight disabled</Alert.Title>
          <Alert.Description>
            Panda runs with preflight: false alongside Tailwind v4.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent("Zero inline styles");
    await expect(canvas.getByText("Preflight disabled")).toBeVisible();
  },
};
