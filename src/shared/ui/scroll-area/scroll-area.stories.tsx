import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { ScrollArea } from './scroll-area';

const meta: Meta = {
  title: 'DesignSystem/DataDisplay/ScrollArea',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const tokens = [
  'bg.canvas',
  'bg.panel',
  'bg.subtle',
  'bg.muted',
  'fg.strong',
  'fg.default',
  'fg.muted',
  'border.default',
  'border.strong',
  'accent.default',
  'accent.hover',
];

export const ScrollableTokenList: Story = {
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <ScrollArea.Root>
        <ScrollArea.Viewport>
          <ScrollArea.Content>
            <div className={css({ display: 'flex', flexDirection: 'column', gap: '2' })}>
              {tokens.map((token) => (
                <div
                  key={token}
                  className={css({
                    fontFamily: 'mono',
                    fontSize: 'xs',
                    color: 'fg.default',
                    py: '1',
                    borderBottomWidth: '1px',
                    borderBottomStyle: 'solid',
                    borderBottomColor: 'border.default',
                  })}
                >
                  {token}
                </div>
              ))}
            </div>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('bg.canvas')).toBeInTheDocument();
    await expect(canvas.getByText('accent.hover')).toBeInTheDocument();
  },
};
