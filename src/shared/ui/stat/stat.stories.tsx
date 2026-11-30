import type { Meta, StoryObj } from '@storybook/react-vite';
import { TrendingUp } from 'lucide-react';
import { expect, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Stat } from './stat';

const meta: Meta = {
  title: 'DesignSystem/DataDisplay/Stat',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const MetricGridWithTrends: Story = {
  render: () => (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '3',
        maxW: 'md',
      })}
    >
      <Stat.Root>
        <Stat.Label>Components</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>70</Stat.ValueText>
          <Stat.Trend data-trend="up">
            <TrendingUp className={css({ h: '3', w: '3' })} aria-hidden="true" />
            +14
          </Stat.Trend>
        </Stat.ValueRow>
        <Stat.HelpText>Pure Ark UI v5 + Panda v2</Stat.HelpText>
      </Stat.Root>
      <Stat.Root variant="subtle">
        <Stat.Label>CSS Diagnostics</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>0</Stat.ValueText>
          <Stat.Unit>warnings</Stat.Unit>
        </Stat.ValueRow>
        <Stat.HelpText>Static cssgen extraction</Stat.HelpText>
      </Stat.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Components')).toBeInTheDocument();
    await expect(canvas.getByText('70')).toBeInTheDocument();
    await expect(canvas.getByText('+14')).toBeInTheDocument();
  },
};
