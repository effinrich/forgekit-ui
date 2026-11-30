import type { Meta, StoryObj } from '@storybook/react-vite';
import { X } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Button } from '../button/button';
import { Drawer } from './drawer';

const meta: Meta = {
  title: 'DesignSystem/Overlay/Drawer',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const AnimatedRightDrawer: Story = {
  render: () => (
    <Drawer.Root placement="right" size="md">
      <Drawer.Trigger>Open Animated Drawer</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Animated Slide-Over</Drawer.Title>
            <Drawer.Description>
              Slides smoothly via GPU-composited transform keyframes.
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            Supports right, left, top, and bottom placements plus sm, md, and lg sizes.
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.CloseTrigger aria-label="Close drawer">
              <X className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </Drawer.CloseTrigger>
            <Button variant="solid" size="sm">
              Apply
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open Animated Drawer' }));
    const dialog = await canvas.findByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(getComputedStyle(dialog).animationName).toBe('drawerSlideInRight');
    await userEvent.click(canvas.getByRole('button', { name: 'Close drawer' }));
    await waitFor(() => {
      expect(dialog).not.toBeVisible();
    });
  },
};
