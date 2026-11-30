import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AngleSlider } from './angle-slider';

const meta: Meta = {
  title: 'DesignSystem/Form/AngleSlider',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const MARKERS = [0, 45, 90, 135, 180, 225, 270, 315];

export const GradientAngleDial: Story = {
  render: () => (
    <AngleSlider.Root defaultValue={45} step={15}>
      <AngleSlider.Label>Gradient Angle</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.Thumb />
        <AngleSlider.MarkerGroup>
          {MARKERS.map((deg) => (
            <AngleSlider.Marker key={deg} value={deg} />
          ))}
        </AngleSlider.MarkerGroup>
      </AngleSlider.Control>
      <AngleSlider.ValueText />
      <AngleSlider.HiddenInput />
    </AngleSlider.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Gradient Angle' });
    await expect(slider).toHaveAttribute('aria-valuenow', '45');
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => {
      expect(slider).toHaveAttribute('aria-valuenow', '60');
    });
  },
};
