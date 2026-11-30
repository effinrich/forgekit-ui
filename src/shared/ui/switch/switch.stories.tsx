import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Switch } from './switch';

const meta: Meta = {
  title: 'DesignSystem/Form/Switch',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const ToggleSwitch: Story = {
  render: () => (
    <Switch.Root>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>Use Rust/Oxc compiler</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('checkbox');
    await expect(control).not.toBeChecked();
    await userEvent.click(canvas.getByText('Use Rust/Oxc compiler'));
    await expect(control).toBeChecked();
  },
};
