import { css } from 'styled-system/css';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { X } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { Popover } from './popover';

const meta: Meta = {
  title: 'DesignSystem/Overlay/Popover',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const TogglePopover: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger>Token Reference</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Title>Semantic Tokens</Popover.Title>
          <Popover.Description>
            Obsidian canvas #090C10 paired with emerald #10B981 interactive states.
          </Popover.Description>
          <Popover.CloseTrigger aria-label="Close popover">
            <X className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          </Popover.CloseTrigger>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Token Reference' }));
    await expect(await canvas.findByText('Semantic Tokens')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Close popover' }));
  },
};
