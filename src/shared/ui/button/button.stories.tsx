import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'DesignSystem/Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Run Codemod',
    variant: 'solid',
    size: 'md',
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const SolidClickInteraction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Run Codemod' });
    await expect(button.getAttribute('style')).toBeNull();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const LoadingState: Story = {
  args: { loading: true, children: 'Extracting CSS' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Extracting CSS' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('data-loading', '');
  },
};
