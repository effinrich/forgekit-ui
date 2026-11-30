import { css } from 'styled-system/css';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Menu } from './menu';

function ActionMenu() {
  const [selected, setSelected] = useState('None');

  return (
    <div className={css({ display: 'flex', alignItems: 'center', gap: '4' })}>
      <Menu.Root onSelect={(details) => setSelected(details.value)}>
        <Menu.Trigger>Build Actions</Menu.Trigger>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel>Verification</Menu.ItemGroupLabel>
              <Menu.Item value="oxlint">Run Oxlint</Menu.Item>
              <Menu.Item value="panda-css">Generate Panda CSS</Menu.Item>
            </Menu.ItemGroup>
            <Menu.Separator />
            <Menu.Item value="storybook">Build Storybook</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
      <output className={css({ fontFamily: 'mono', fontSize: 'xs', color: 'fg.muted' })}>
        Last: {selected}
      </output>
    </div>
  );
}

const meta: Meta = {
  title: 'DesignSystem/Overlay/Menu',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const SelectMenuItem: Story = {
  render: () => <ActionMenu />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Build Actions' }));
    const item = await canvas.findByRole('menuitem', { name: 'Run Oxlint' });
    await userEvent.click(item);
    await expect(canvas.getByRole('status')).toHaveTextContent('Last: oxlint');
  },
};
