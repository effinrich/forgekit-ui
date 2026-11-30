import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { ToggleGroup } from './toggle-group';

const meta: Meta = {
  title: 'DesignSystem/Form/ToggleGroup',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const ToggleAlignmentOptions: Story = {
  render: () => (
    <ToggleGroup.Root defaultValue={['left']}>
      <ToggleGroup.Item value="left" aria-label="Align left">
        <AlignLeft className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="center" aria-label="Align center">
        <AlignCenter className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="right" aria-label="Align right">
        <AlignRight className={css({ h: '4', w: '4' })} aria-hidden="true" />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const centerBtn = canvas.getByRole('radio', { name: 'Align center' });
    await userEvent.click(centerBtn);
    await waitFor(() => {
      expect(centerBtn).toHaveAttribute('aria-checked', 'true');
    });
  },
};
