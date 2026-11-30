import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Steps } from "./steps";

const phases = [
  { title: "Tokens", description: "Define obsidian & emerald semantic tokens." },
  { title: "Recipes", description: "Author 84 Ark UI v5 + Panda CSS v2 slot recipes." },
  { title: "Verify", description: "Pass Oxlint, TypeScript, and Storybook tests." },
];

const meta: Meta = {
  title: "DesignSystem/Navigation/Steps",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const AdvanceSteps: Story = {
  render: () => (
    <div className={css({ maxW: "lg" })}>
      <Steps.Root count={phases.length}>
        <Steps.List>
          {phases.map((phase, index) => (
            <Steps.Item key={phase.title} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                <span>{phase.title}</span>
              </Steps.Trigger>
              {index < phases.length - 1 ? <Steps.Separator /> : null}
            </Steps.Item>
          ))}
        </Steps.List>
        {phases.map((phase, index) => (
          <Steps.Content key={phase.title} index={index}>
            {phase.description}
          </Steps.Content>
        ))}
        <Steps.CompletedContent>ForgeKit verification complete.</Steps.CompletedContent>
        <div className={css({ display: "flex", alignItems: "center", gap: "2" })}>
          <Steps.PrevTrigger>Back</Steps.PrevTrigger>
          <Steps.NextTrigger>Next</Steps.NextTrigger>
        </div>
      </Steps.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Define obsidian & emerald semantic tokens.")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await expect(
      canvas.getByText("Author 84 Ark UI v5 + Panda CSS v2 slot recipes."),
    ).toBeVisible();
  },
};
