import type { ReactNode } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { css } from 'styled-system/css';
import {
  Avatar,
  Button,
  Card,
  Carousel,
  EmptyState,
  JsonTreeView,
  Marquee,
  Progress,
  ScrollArea,
  Skeleton,
  Spinner,
  Splitter,
  Stat,
  Table,
  Timeline,
  Timer,
} from '../../ui';

const boxMd = css({ w: 'full', maxW: 'lg' });
const cardGrid = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
  gap: '3',
  w: 'full',
});
const rowGap = css({ display: 'flex', alignItems: 'center', gap: '3' });
const stackSm = css({ display: 'flex', flexDirection: 'column', gap: '2', w: 'full', maxW: 'sm' });
const betweenRow = css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between' });
const codeAccent = css({ fontFamily: 'mono', fontSize: '2xs', color: 'accent.hover' });
const mutedCopy = css({ mt: '1', fontSize: 'xs', color: 'fg.muted' });
const slideTitle = css({ fontSize: 'sm', fontWeight: '600', color: 'fg.strong', mt: '1' });
const scrollRow = css({
  fontFamily: 'mono',
  fontSize: 'xs',
  color: 'fg.default',
  py: '1.5',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.default',
  _last: { borderBottomWidth: '0' },
});
const iconXs = css({ h: '3', w: '3' });
const iconSm = css({ h: '3.5', w: '3.5' });
const iconMd = css({ h: '5', w: '5' });

const slides = [
  { title: 'Zero-Runtime Extraction', detail: 'Panda CSS v2 compiles recipes at build time.' },
  { title: 'Ark UI v5 Machines', detail: 'Keyboard navigation and focus traps via Zag.js.' },
  { title: 'Dual-Theme Semantics', detail: 'Obsidian dark and Alabaster high-contrast light.' },
];

const tokenJson = {
  brand: 'ForgeKit UI',
  components: 84,
  inlineStyles: 0,
  themes: { obsidian: '#090C10', light: '#F8FAFC' },
};

const marqueeTokens = [
  'bg.canvas',
  'bg.panel',
  'fg.strong',
  'accent.default',
  'status.emerald.fg',
  'border.subtle',
];

export const DATA_DISPLAY_PREVIEWS: Record<string, () => ReactNode> = {
  card: () => (
    <div className={cardGrid}>
      <Card.Root variant="outline" size="sm">
        <Card.Header>
          <Card.Title>Outline Card</Card.Title>
          <Card.Description>Default hairline container</Card.Description>
        </Card.Header>
        <Card.Body>Static CSS layers with zero runtime styles.</Card.Body>
        <Card.Footer>
          <Button variant="solid" size="sm">
            Verify
          </Button>
        </Card.Footer>
      </Card.Root>
      <Card.Root variant="interactive" size="sm">
        <Card.Header>
          <Card.Title>Interactive Card</Card.Title>
          <Card.Description>Accent hover feedback</Card.Description>
        </Card.Header>
        <Card.Body>Ideal for selectable documentation and preset tiles.</Card.Body>
      </Card.Root>
    </div>
  ),
  table: () => (
    <div className={boxMd}>
      <Table.Root>
        <Table.Head>
          <Table.Row>
            <Table.Header>Group</Table.Header>
            <Table.Header>Count</Table.Header>
            <Table.Header>Inline Styles</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Primitives</Table.Cell>
            <Table.Cell>16</Table.Cell>
            <Table.Cell>0</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Form Controls</Table.Cell>
            <Table.Cell>26</Table.Cell>
            <Table.Cell>0</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Overlays / Nav / Data</Table.Cell>
            <Table.Cell>42</Table.Cell>
            <Table.Cell>0</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </div>
  ),
  avatar: () => (
    <div className={rowGap}>
      <Avatar.Root size="sm">
        <Avatar.Fallback>FK</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="md">
        <Avatar.Fallback>DS</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="lg">
        <Avatar.Fallback>PV</Avatar.Fallback>
      </Avatar.Root>
    </div>
  ),
  progress: () => (
    <div className={boxMd}>
      <Progress.Root value={84} min={0} max={100}>
        <div className={betweenRow}>
          <Progress.Label>Kit Parity</Progress.Label>
          <Progress.ValueText />
        </div>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.Root>
    </div>
  ),
  skeleton: () => (
    <div className={stackSm}>
      <Skeleton height="sm" width="half" />
      <Skeleton height="xs" width="full" />
      <Skeleton height="xs" width="quarter" />
    </div>
  ),
  spinner: () => (
    <div className={rowGap}>
      <Spinner size="sm" label="Loading tokens" />
      <Spinner size="md" label="Extracting CSS" />
      <Spinner size="lg" label="Building Storybook" />
    </div>
  ),
  splitter: () => (
    <div className={boxMd}>
      <Splitter.Root panels={[{ id: 'left' }, { id: 'right' }]} defaultSize={[48, 52]}>
        <Splitter.Panel id="left">
          <p className={codeAccent}>src/preset/index.ts</p>
          <p className={mutedCopy}>Reusable semantic token preset.</p>
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="left:right" aria-label="Resize preview panes" />
        <Splitter.Panel id="right">
          <p className={codeAccent}>src/styles/panda.css</p>
          <p className={mutedCopy}>Statically extracted CSS layers.</p>
        </Splitter.Panel>
      </Splitter.Root>
    </div>
  ),
  'scroll-area': () => (
    <div className={boxMd}>
      <ScrollArea.Root>
        <ScrollArea.Viewport>
          <ScrollArea.Content>
            {[
              'bg.canvas',
              'bg.panel',
              'bg.subtle',
              'fg.strong',
              'fg.default',
              'border.default',
              'accent.default',
              'shadows.elevated',
            ].map((token) => (
              <div key={token} className={scrollRow}>
                {token}
              </div>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    </div>
  ),
  stat: () => (
    <div className={cardGrid}>
      <Stat.Root>
        <Stat.Label>ForgeKit Components</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>84</Stat.ValueText>
          <Stat.Trend data-trend="up">
            <TrendingUp className={iconXs} aria-hidden="true" />
            +14
          </Stat.Trend>
        </Stat.ValueRow>
        <Stat.HelpText>Pure Ark UI v5 + Panda CSS v2</Stat.HelpText>
      </Stat.Root>
      <Stat.Root variant="subtle">
        <Stat.Label>CSS Diagnostics</Stat.Label>
        <Stat.ValueRow>
          <Stat.ValueText>0</Stat.ValueText>
          <Stat.Unit>warnings</Stat.Unit>
        </Stat.ValueRow>
        <Stat.HelpText>Static CSS layers</Stat.HelpText>
      </Stat.Root>
    </div>
  ),
  'empty-state': () => (
    <div className={boxMd}>
      <EmptyState.Root size="sm">
        <EmptyState.Icon>
          <Inbox className={iconMd} aria-hidden="true" />
        </EmptyState.Icon>
        <EmptyState.Title>No custom overrides</EmptyState.Title>
        <EmptyState.Description>
          Open the Theme Builder to generate a custom ForgeKit Panda preset.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button variant="solid" size="sm">
            Create Theme
          </Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    </div>
  ),
  carousel: () => (
    <div className={boxMd}>
      <Carousel.Root slideCount={slides.length} defaultPage={0}>
        <Carousel.ItemGroup>
          {slides.map((slide, index) => (
            <Carousel.Item key={slide.title} index={index}>
              <p className={codeAccent}>SLIDE 0{index + 1}</p>
              <p className={slideTitle}>{slide.title}</p>
              <p className={mutedCopy}>{slide.detail}</p>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger aria-label="Previous slide">
            <ChevronLeft className={iconSm} aria-hidden="true" />
            <span>Prev</span>
          </Carousel.PrevTrigger>
          <Carousel.IndicatorGroup>
            {slides.map((slide, index) => (
              <Carousel.Indicator
                key={slide.title}
                index={index}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger aria-label="Next slide">
            <span>Next</span>
            <ChevronRight className={iconSm} aria-hidden="true" />
          </Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel.Root>
    </div>
  ),
  'json-tree-view': () => (
    <div className={boxMd}>
      <JsonTreeView.Root data={tokenJson} defaultExpandedDepth={2}>
        <JsonTreeView.Tree arrow={<ChevronRight className={iconXs} aria-hidden="true" />} />
      </JsonTreeView.Root>
    </div>
  ),
  timer: () => (
    <Timer.Root countdown startMs={90_000}>
      <Timer.Area>
        <Timer.Item type="minutes" />
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
      </Timer.Area>
      <Timer.Control>
        <Timer.ActionTrigger action="start">
          <Play className={iconXs} aria-hidden="true" />
          <span>Start</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause">
          <Pause className={iconXs} aria-hidden="true" />
          <span>Pause</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="resume">
          <Play className={iconXs} aria-hidden="true" />
          <span>Resume</span>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">
          <RotateCcw className={iconXs} aria-hidden="true" />
          <span>Reset</span>
        </Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  ),
  marquee: () => (
    <div className={boxMd}>
      <Marquee.Root pauseOnInteraction>
        <Marquee.Edge side="start" />
        <Marquee.Viewport>
          <Marquee.Content>
            {marqueeTokens.map((token) => (
              <Marquee.Item key={token}>{token}</Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
        <Marquee.Edge side="end" />
      </Marquee.Root>
    </div>
  ),
  timeline: () => (
    <div className={boxMd}>
      <Timeline.Root>
        <Timeline.Item>
          <Timeline.Connector>
            <Timeline.Indicator data-tone="emerald">
              <Check className={iconXs} aria-hidden="true" />
            </Timeline.Indicator>
            <Timeline.Line data-slot="line" />
          </Timeline.Connector>
          <Timeline.Content>
            <Timeline.Title>84-Component Parity</Timeline.Title>
            <Timeline.Description>
              All interactive Ark UI v5 primitives wrapped.
            </Timeline.Description>
            <Timeline.Meta>v1.3 · 0 inline styles</Timeline.Meta>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item>
          <Timeline.Connector>
            <Timeline.Indicator data-tone="amber">
              <Sparkles className={iconXs} aria-hidden="true" />
            </Timeline.Indicator>
            <Timeline.Line data-slot="line" />
          </Timeline.Connector>
          <Timeline.Content>
            <Timeline.Title>ForgeKit Docs, Theme Builder &amp; MCP</Timeline.Title>
            <Timeline.Description>
              Dedicated component pages, multi-format exporter, and local MCP server.
            </Timeline.Description>
            <Timeline.Meta>v2.0 · ForgeKit UI</Timeline.Meta>
          </Timeline.Content>
        </Timeline.Item>
      </Timeline.Root>
    </div>
  ),
};
