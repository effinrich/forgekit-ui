import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check } from 'lucide-react';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { ContextMenu } from './context-menu';

const meta: Meta = {
  title: 'DesignSystem/Overlay/ContextMenu',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function ContextMenuDemo() {
  const [checked, setChecked] = useState(true);
  const [action, setAction] = useState('None');

  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '2', maxW: 'xs' })}>
      <ContextMenu.Root onSelect={(details) => setAction(details.value)}>
        <ContextMenu.ContextTrigger>Right-click this canvas</ContextMenu.ContextTrigger>
        <ContextMenu.Positioner>
          <ContextMenu.Content>
            <ContextMenu.Item value="copy-token">
              <ContextMenu.ItemText>Copy Token Path</ContextMenu.ItemText>
            </ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.CheckboxItem
              value="show-grid"
              checked={checked}
              onCheckedChange={(next) => setChecked(Boolean(next))}
            >
              <ContextMenu.ItemText>Show Hairline Grid</ContextMenu.ItemText>
              <ContextMenu.ItemIndicator>
                <Check className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
              </ContextMenu.ItemIndicator>
            </ContextMenu.CheckboxItem>
          </ContextMenu.Content>
        </ContextMenu.Positioner>
      </ContextMenu.Root>
      <output className={css({ fontFamily: 'mono', fontSize: 'xs', color: 'fg.muted' })}>
        Action: {action}
      </output>
    </div>
  );
}

export const RightClickAndSelectItem: Story = {
  render: () => <ContextMenuDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvas.getByText('Right-click this canvas');
    fireEvent.contextMenu(area);
    const item = await canvas.findByRole('menuitem', { name: 'Copy Token Path' });
    await userEvent.click(item);
    await waitFor(() => {
      expect(canvas.getByText('Action: copy-token')).toBeInTheDocument();
    });
  },
};
