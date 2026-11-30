import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { RadioGroup } from './radio-group';

const meta: Meta = {
  title: 'DesignSystem/Form/RadioGroup',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const OPTIONS = [
  { value: 'obsidian-dark', label: 'Obsidian Dark Semantic Theme' },
  { value: 'alabaster-light', label: 'Alabaster High-Contrast Light' },
];

export const SelectArchitectureOption: Story = {
  render: () => (
    <RadioGroup.Root defaultValue="obsidian-dark">
      <RadioGroup.Label>Default Theme Mode</RadioGroup.Label>
      {OPTIONS.map((opt) => (
        <RadioGroup.Item key={opt.value} value={opt.value}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{opt.label}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const light = canvas.getByRole('radio', { name: 'Alabaster High-Contrast Light' });
    await expect(light).not.toBeChecked();
    await userEvent.click(canvas.getByText('Alabaster High-Contrast Light'));
    await expect(light).toBeChecked();
  },
};
