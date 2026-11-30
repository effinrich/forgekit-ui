import { css } from 'styled-system/css';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Spinner } from './spinner';

const meta: Meta = {
  title: 'DesignSystem/DataDisplay/Spinner',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Sizes: Story = {
  render: () => (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '4' })}>
      <Spinner size="sm" label="Loading recipes" />
      <Spinner size="md" label="Extracting CSS" />
      <Spinner size="lg" label="Building Storybook" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Extracting CSS')).toBeVisible();
  },
};
