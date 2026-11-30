import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Separator } from './separator';

const meta: Meta = {
  title: 'DesignSystem/Primitives/Separator',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const OrientationsAndLabel: Story = {
  render: () => (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '4', maxW: 'md' })}>
      <Separator.Root tone="default">
        <Separator.Line />
      </Separator.Root>
      <Separator.Root tone="strong">
        <Separator.Line />
        <Separator.Label>Semantic Boundary</Separator.Label>
        <Separator.Line />
      </Separator.Root>
      <div className={css({ display: 'flex', alignItems: 'center', gap: '3', h: '6' })}>
        <span className={css({ fontSize: 'xs', color: 'fg.muted' })}>Tokens</span>
        <Separator.Root orientation="vertical" tone="default">
          <Separator.Line />
        </Separator.Root>
        <span className={css({ fontSize: 'xs', color: 'fg.muted' })}>Recipes</span>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Semantic Boundary')).toBeInTheDocument();
    await expect(canvas.getAllByRole('separator').length).toBeGreaterThanOrEqual(3);
  },
};
