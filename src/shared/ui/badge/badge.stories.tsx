import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Badge } from './badge';

const meta: Meta<typeof Badge> = {
  title: 'DesignSystem/Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Panda v2.6',
    tone: 'emerald',
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const EmeraldTone: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText('Panda v2.6');
    await expect(badge).toBeInTheDocument();
    await expect(badge.getAttribute('style')).toBeNull();
  },
};
