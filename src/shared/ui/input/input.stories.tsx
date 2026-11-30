import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Input } from './input';

const meta: Meta<typeof Input> = {
  title: 'DesignSystem/Form/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search design tokens...',
    'aria-label': 'Token search',
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const TypeIntoInput: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Token search');
    await expect(input.getAttribute('style')).toBeNull();
    await userEvent.type(input, 'accent.default');
    await expect(input).toHaveValue('accent.default');
  },
};
