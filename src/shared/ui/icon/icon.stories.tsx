import type { Meta, StoryObj } from '@storybook/react-vite';
import { Terminal } from 'lucide-react';
import { expect } from 'storybook/test';
import { Icon } from './icon';

const meta: Meta<typeof Icon> = {
  title: 'DesignSystem/Primitives/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: {
    size: 'md',
    tone: 'accent',
    children: <Terminal />,
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const AccentIcon: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector('svg');
    await expect(svg).not.toBeNull();
  },
};
