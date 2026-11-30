import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sparkles, X } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Banner } from './banner';

const meta: Meta = {
  title: 'DesignSystem/Overlay/Banner',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function DismissibleBannerDemo() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <output className={css({ fontFamily: 'mono', fontSize: 'xs', color: 'fg.muted' })}>
        Banner dismissed
      </output>
    );
  }

  return (
    <Banner.Root tone="success" aria-label="Release announcement">
      <div className={css({ display: 'flex', alignItems: 'center', gap: '2.5', flex: '1' })}>
        <Banner.Icon>
          <Sparkles className={css({ h: '4', w: '4' })} aria-hidden="true" />
        </Banner.Icon>
        <Banner.Content>
          <Banner.Title>ForgeKit UI v0.1</Banner.Title>
          <Banner.Description>
            84 pure Ark UI v5 + Panda CSS v2 components ready.
          </Banner.Description>
        </Banner.Content>
      </div>
      <Banner.Actions>
        <Banner.CloseTrigger
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => setVisible(false)}
        >
          <X className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
        </Banner.CloseTrigger>
      </Banner.Actions>
    </Banner.Root>
  );
}

export const DismissibleSystemBanner: Story = {
  render: () => <DismissibleBannerDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('ForgeKit UI v0.1')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss announcement' }));
    await expect(canvas.getByText('Banner dismissed')).toBeInTheDocument();
  },
};
