import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Textarea } from './textarea';

const meta: Meta<typeof Textarea> = {
  title: 'DesignSystem/Form/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    placeholder: 'Paste recipe notes...',
    'aria-label': 'Recipe notes',
    resizeMode: 'vertical',
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const TypeNotes: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvas.getByLabelText('Recipe notes');
    await expect(area).toHaveAttribute('data-resize', 'vertical');
    await userEvent.type(area, 'Migrated defineParts to slots.');
    await expect(area).toHaveValue('Migrated defineParts to slots.');
  },
};
