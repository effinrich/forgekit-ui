import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Status } from './status';

const meta: Meta = {
  title: 'DesignSystem/Primitives/Status',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const LiveSystemStatuses: Story = {
  render: () => (
    <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '4' })}>
      <Status.Root tone="emerald">
        <Status.Dot>
          <Status.Pulse />
        </Status.Dot>
        <Status.Label>CSSgen Operational</Status.Label>
      </Status.Root>
      <Status.Root tone="amber">
        <Status.Dot />
        <Status.Label>Pending Review</Status.Label>
      </Status.Root>
      <Status.Root tone="crimson">
        <Status.Dot />
        <Status.Label>Lint Violation</Status.Label>
      </Status.Root>
      <Status.Root tone="neutral" size="sm">
        <Status.Dot />
        <Status.Label>Idle</Status.Label>
      </Status.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('CSSgen Operational')).toBeInTheDocument();
    await expect(canvas.getByText('Lint Violation')).toBeInTheDocument();
  },
};
