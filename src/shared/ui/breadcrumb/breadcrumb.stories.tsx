import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronRight } from 'lucide-react';
import { expect, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Breadcrumb } from './breadcrumb';

const meta: Meta = {
  title: 'DesignSystem/Navigation/Breadcrumb',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const HierarchicalTrail: Story = {
  render: () => (
    <Breadcrumb.Root aria-label="Breadcrumb">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#studio">Studio</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#components">Components</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.CurrentPage aria-current="page">Breadcrumb</Breadcrumb.CurrentPage>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    await expect(canvas.getByText('Breadcrumb')).toHaveAttribute('aria-current', 'page');
  },
};
