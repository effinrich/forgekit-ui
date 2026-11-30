import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-system/css';
import { Carousel } from './carousel';

const meta: Meta = {
  title: 'DesignSystem/DataDisplay/Carousel',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const SLIDES = [
  {
    title: 'Zero-Runtime Extraction',
    detail: 'Panda CSS v2 compiles recipes into atomic CSS layers ahead of time.',
  },
  {
    title: 'Zag.js State Machines',
    detail: 'Ark UI v5 handles keyboard navigation, focus traps, and ARIA contracts.',
  },
  {
    title: 'Dual-Theme Semantics',
    detail: 'Obsidian dark and Alabaster high-contrast light resolve via CSS custom properties.',
  },
];

export const SlideDeckNavigation: Story = {
  render: () => (
    <div className={css({ maxW: 'md' })}>
      <Carousel.Root slideCount={SLIDES.length} defaultPage={0}>
        <Carousel.ItemGroup>
          {SLIDES.map((slide, index) => (
            <Carousel.Item key={slide.title} index={index}>
              <p className={css({ fontFamily: 'mono', fontSize: '2xs', color: 'accent.hover' })}>
                SLIDE 0{index + 1}
              </p>
              <h3
                className={css({ fontSize: 'md', fontWeight: '600', color: 'fg.strong', mt: '1' })}
              >
                {slide.title}
              </h3>
              <p className={css({ fontSize: 'xs', color: 'fg.muted', mt: '1.5' })}>
                {slide.detail}
              </p>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger aria-label="Previous slide">
            <ChevronLeft className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
            <span>Prev</span>
          </Carousel.PrevTrigger>
          <Carousel.IndicatorGroup>
            {SLIDES.map((slide, index) => (
              <Carousel.Indicator
                key={slide.title}
                index={index}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger aria-label="Next slide">
            <span>Next</span>
            <ChevronRight className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
          </Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const secondIndicator = canvas.getByRole('button', { name: 'Go to slide 2' });
    await userEvent.click(secondIndicator);
    await waitFor(() => {
      expect(secondIndicator).toHaveAttribute('data-current', '');
    });
  },
};
