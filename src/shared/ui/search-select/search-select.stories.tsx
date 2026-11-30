import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { SearchSelect } from './search-select';

const meta: Meta = {
  title: 'DesignSystem/Form/SearchSelect',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const frameworkOptions = [
  { label: 'Ark UI v5', value: 'ark', description: 'Headless Zag.js state machines' },
  { label: 'Panda CSS v2', value: 'panda', description: 'Zero-runtime static atomic CSS' },
  { label: 'Storybook 11', value: 'storybook', description: 'Component docs & Vitest runner' },
  { label: 'Oxlint', value: 'oxlint', description: 'Rust linter enforcing zero inline styles' },
];

export const SearchInsidePopoverMenu: Story = {
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <SearchSelect
        label="Stack Primitive"
        options={frameworkOptions}
        placeholder="Choose a primitive..."
        searchPlaceholder="Search stack..."
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Stack Primitive' });
    await userEvent.click(trigger);

    const searchInput = await canvas.findByRole('textbox', { name: 'Search stack...' });
    await userEvent.type(searchInput, 'Panda');

    const option = await canvas.findByRole('option', { name: /Panda CSS v2/i });
    await userEvent.click(option);

    await waitFor(() => {
      expect(trigger).toHaveTextContent('Panda CSS v2');
    });
  },
};
