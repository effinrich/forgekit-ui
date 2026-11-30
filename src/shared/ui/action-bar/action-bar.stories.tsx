import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Trash2, X } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Button } from '../button/button';
import { ActionBar } from './action-bar';

const meta: Meta = {
  title: 'DesignSystem/Navigation/ActionBar',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function BulkSelectionBarDemo() {
  const [selectedCount, setSelectedCount] = useState(3);

  if (selectedCount === 0) {
    return (
      <output className={css({ fontFamily: 'mono', fontSize: 'xs', color: 'fg.muted' })}>
        Selection cleared
      </output>
    );
  }

  return (
    <ActionBar.Root role="toolbar" aria-label="Bulk component actions">
      <ActionBar.SelectionBadge>{selectedCount} selected</ActionBar.SelectionBadge>
      <ActionBar.Separator aria-hidden="true" />
      <ActionBar.Actions>
        <Button variant="outline" size="sm">
          <Copy className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          Duplicate
        </Button>
        <Button variant="danger" size="sm" onClick={() => setSelectedCount(0)}>
          <Trash2 className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          Delete
        </Button>
      </ActionBar.Actions>
      <ActionBar.Separator aria-hidden="true" />
      <ActionBar.CloseTrigger
        type="button"
        aria-label="Clear selection"
        onClick={() => setSelectedCount(0)}
      >
        <X className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
      </ActionBar.CloseTrigger>
    </ActionBar.Root>
  );
}

export const ContextualBulkActions: Story = {
  render: () => <BulkSelectionBarDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('3 selected')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Clear selection' }));
    await expect(canvas.getByText('Selection cleared')).toBeInTheDocument();
  },
};
