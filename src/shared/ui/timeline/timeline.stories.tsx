import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, Layers, Sparkles } from "lucide-react";
import { expect, within } from "storybook/test";
import { css } from "styled-system/css";
import { Timeline } from "./timeline";

const meta: Meta = {
  title: "DesignSystem/DataDisplay/Timeline",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const ReleaseMilestoneTimeline: Story = {
  render: () => (
    <div className={css({ maxW: "md" })}>
      <Timeline.Root>
        <Timeline.Item>
          <Timeline.Connector>
            <Timeline.Indicator data-tone="emerald">
              <Check className={css({ h: "3", w: "3" })} aria-hidden="true" />
            </Timeline.Indicator>
            <Timeline.Line />
          </Timeline.Connector>
          <Timeline.Content>
            <Timeline.Title>Tier 1 — Core Interactive Primitives</Timeline.Title>
            <Timeline.Description>
              Shipped 56 Ark UI v5 + Panda CSS v2 components with animated drawers.
            </Timeline.Description>
            <Timeline.Meta>v1.0 · 56 components</Timeline.Meta>
          </Timeline.Content>
        </Timeline.Item>

        <Timeline.Item>
          <Timeline.Connector>
            <Timeline.Indicator data-tone="emerald">
              <Layers className={css({ h: "3", w: "3" })} aria-hidden="true" />
            </Timeline.Indicator>
            <Timeline.Line />
          </Timeline.Connector>
          <Timeline.Content>
            <Timeline.Title>Tier 2 — Rich Inspectors &amp; Display</Timeline.Title>
            <Timeline.Description>
              Added ColorPicker, FloatingPanel, Carousel, Stat, and JsonTreeView.
            </Timeline.Description>
            <Timeline.Meta>v2.0 · 70 components</Timeline.Meta>
          </Timeline.Content>
        </Timeline.Item>

        <Timeline.Item>
          <Timeline.Connector>
            <Timeline.Indicator data-tone="amber">
              <Sparkles className={css({ h: "3", w: "3" })} aria-hidden="true" />
            </Timeline.Indicator>
            <Timeline.Line />
          </Timeline.Connector>
          <Timeline.Content>
            <Timeline.Title>Tier 3 — Complete Ark UI v5 Coverage</Timeline.Title>
            <Timeline.Description>
              Added Tour, AngleSlider, DateInput, SignaturePad, ImageCropper, Timer, and Marquee.
            </Timeline.Description>
            <Timeline.Meta>v3.0 · 84 components</Timeline.Meta>
          </Timeline.Content>
        </Timeline.Item>
      </Timeline.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Tier 1 — Core Interactive Primitives")).toBeInTheDocument();
    await expect(canvas.getByText("v3.0 · 84 components")).toBeInTheDocument();
  },
};
