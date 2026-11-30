import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Editable } from './editable';

const meta: Meta = {
  title: 'DesignSystem/Form/Editable',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const InlineEditAndSave: Story = {
  render: () => (
    <div className={css({ maxW: 'sm' })}>
      <Editable.Root defaultValue="ForgeKit UI">
        <Editable.Label>Design System Title</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
        <Editable.Context>
          {(api) => (
            <Editable.Control>
              {api.editing ? (
                <>
                  <Editable.SubmitTrigger>Save</Editable.SubmitTrigger>
                  <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
                </>
              ) : (
                <Editable.EditTrigger>Edit</Editable.EditTrigger>
              )}
            </Editable.Control>
          )}
        </Editable.Context>
      </Editable.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /edit/i }));
    const input = canvas.getByRole('textbox', { name: 'Design System Title' });
    await userEvent.clear(input);
    await userEvent.type(input, 'ForgeKit v2');
    await userEvent.click(canvas.getByRole('button', { name: /save|submit/i }));
    await waitFor(() => {
      expect(canvas.getByText('ForgeKit v2')).toBeInTheDocument();
    });
  },
};
