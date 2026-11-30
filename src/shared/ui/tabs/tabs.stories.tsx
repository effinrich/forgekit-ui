import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Tabs } from './tabs';

const meta: Meta = {
  title: 'DesignSystem/Navigation/Tabs',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const SwitchTabs: Story = {
  render: () => (
    <Tabs.Root defaultValue="recipes">
      <Tabs.List>
        <Tabs.Trigger value="recipes">Recipes</Tabs.Trigger>
        <Tabs.Trigger value="tokens">Tokens</Tabs.Trigger>
        <Tabs.Trigger value="a11y">Accessibility</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="recipes">Slot recipes extracted via Panda CSS v2.</Tabs.Content>
      <Tabs.Content value="tokens">Obsidian &amp; emerald semantic token contract.</Tabs.Content>
      <Tabs.Content value="a11y">WAI-ARIA keyboard behavior via Ark UI v5.</Tabs.Content>
    </Tabs.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Slot recipes extracted via Panda CSS v2.')).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Tokens' }));
    await expect(canvas.getByText('Obsidian & emerald semantic token contract.')).toBeVisible();
  },
};
