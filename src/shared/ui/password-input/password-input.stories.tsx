import type { Meta, StoryObj } from '@storybook/react-vite';
import { Eye, EyeOff } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { PasswordInput } from './password-input';

const meta: Meta = {
  title: 'DesignSystem/Form/PasswordInput',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const TogglePasswordVisibility: Story = {
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <PasswordInput.Root>
        <PasswordInput.Label>Publish Token</PasswordInput.Label>
        <PasswordInput.Control>
          <PasswordInput.Input defaultValue="npm_obsidian_v2" />
          <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
            <PasswordInput.Indicator
              fallback={<EyeOff className={css({ h: '4', w: '4' })} aria-hidden="true" />}
            >
              <Eye className={css({ h: '4', w: '4' })} aria-hidden="true" />
            </PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Publish Token');
    await expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle password visibility' }));
    await waitFor(() => {
      expect(input).toHaveAttribute('type', 'text');
    });
  },
};
