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
} from '../../../../shared/ui';

const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' },
  gap: '4',
});

const tileStyles = css({
  borderRadius: 'md',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'border.default',
  bg: 'bg.panel',
  p: '4',
});

const tileHeaderStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  mb: '3',
});

const tileTitleStyles = css({
  fontFamily: 'display',
  fontSize: 'xs',
  fontWeight: '600',
  color: 'fg.strong',
});

const tileMetaStyles = css({
  fontFamily: 'mono',
  fontSize: '2xs',
  color: 'fg.muted',
});

const cardVariantGrid = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
  gap: '3',
});

const stackLgStyles = css({ display: 'flex', flexDirection: 'column', gap: '4' });
const stackSmStyles = css({ display: 'flex', flexDirection: 'column', gap: '2' });
const avatarRowStyles = css({ display: 'flex', alignItems: 'center', gap: '3' });
const betweenStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});
const codeLabelStyles = css({ fontFamily: 'mono', fontSize: '2xs', color: 'accent.hover' });
const copyMutedStyles = css({ mt: '1', fontSize: 'xs', color: 'fg.muted' });
const scrollItemStyles = css({
  fontFamily: 'mono',
  fontSize: 'xs',
  color: 'fg.default',
  py: '1.5',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.default',
  _last: { borderBottomWidth: '0' },
});

const scrollTokens = [
  'bg.canvas',
  'bg.panel',
  'bg.subtle',
  'bg.muted',
  'fg.strong',
  'fg.default',
  'fg.muted',
  'border.default',
  'border.strong',
  'accent.default',
  'shadows.elevated',
];

const carouselSlides = [
  {
    title: 'Zero-Runtime Extraction',
    detail: 'Panda CSS v2 compiles recipes into atomic layers at build time.',
  },
  {
    title: 'Ark UI v5 Machines',
    detail: 'Accessible keyboard navigation and focus trapping powered by Zag.js.',
  },
  {
    title: 'Dual-Theme Semantics',
    detail: 'Obsidian dark and Alabaster high-contrast light resolve via CSS vars.',
  },
];

const sampleTokenJson = {
  preset: 'obsidianPreset',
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
  'shadows.elevated',
];

const iconXsStyles = css({ h: '3', w: '3' });
const iconSmStyles = css({ h: '3.5', w: '3.5' });
const iconMdStyles = css({ h: '5', w: '5' });
const slideTitleStyles = css({ fontSize: 'sm', fontWeight: '600', color: 'fg.strong', mt: '1' });

export function DataDisplayShowcase() {
  return (
    <div className={gridStyles}>
      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Card Variants</h3>
          <span className={tileMetaStyles}>outline · subtle · elevated · interactive</span>
        </div>
        <div className={cardVariantGrid}>
          <Card.Root variant="outline" size="sm">
            <Card.Header>
              <Card.Title>Panda CSS v2 Extraction</Card.Title>
              <Card.Description>Outline variant (default)</Card.Description>
            </Card.Header>
            <Card.Body>Static CSS layers with zero runtime styles.</Card.Body>
            <Card.Footer>
              <Button variant="solid" size="sm">
                Verify
              </Button>
            </Card.Footer>
          </Card.Root>

          <Card.Root variant="subtle" size="sm">
            <Card.Header>
              <Card.Title>Subtle Card</Card.Title>
              <Card.Description>Quiet surface tint</Card.Description>
            </Card.Header>
            <Card.Body>Secondary metadata and side panels.</Card.Body>
          </Card.Root>

          <Card.Root variant="elevated" size="sm">
            <Card.Header>
              <Card.Title>Elevated Card</Card.Title>
              <Card.Description>Semantic shadow token</Card.Description>
            </Card.Header>
            <Card.Body>Adapts elevation across dark and light modes.</Card.Body>
          </Card.Root>

          <Card.Root variant="interactive" size="sm">
            <Card.Header>
              <Card.Title>Interactive Card</Card.Title>
              <Card.Description>Hover &amp; focus-within</Card.Description>
            </Card.Header>
            <Card.Body>Accent border feedback for selectable tiles.</Card.Body>
          </Card.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Table</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>ScrollArea</h3>
          <span className={tileMetaStyles}>Ark ScrollArea</span>
        </div>
        <ScrollArea.Root>
          <ScrollArea.Viewport>
            <ScrollArea.Content>
              {scrollTokens.map((token) => (
                <div key={token} className={scrollItemStyles}>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Avatar, Progress, Skeleton &amp; Spinner</h3>
          <span className={tileMetaStyles}>Ark + cva</span>
        </div>
        <div className={stackLgStyles}>
          <div className={avatarRowStyles}>
            <Avatar.Root size="sm">
              <Avatar.Fallback>RT</Avatar.Fallback>
            </Avatar.Root>
            <Avatar.Root size="md">
              <Avatar.Fallback>DS</Avatar.Fallback>
            </Avatar.Root>
            <Avatar.Root size="lg">
              <Avatar.Fallback>PV</Avatar.Fallback>
            </Avatar.Root>
            <Spinner size="md" label="Verifying tokens" />
          </div>
          <Progress.Root value={100} min={0} max={100}>
            <div className={betweenStyles}>
              <Progress.Label>Component Library Coverage</Progress.Label>
              <Progress.ValueText />
            </div>
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
          <div className={stackSmStyles}>
            <Skeleton height="sm" width="half" />
            <Skeleton height="xs" width="full" />
          </div>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Splitter</h3>
          <span className={tileMetaStyles}>Ark Splitter</span>
        </div>
        <Splitter.Root panels={[{ id: 'left' }, { id: 'right' }]} defaultSize={[48, 52]}>
          <Splitter.Panel id="left">
            <p className={codeLabelStyles}>src/preset/index.ts</p>
            <p className={copyMutedStyles}>Reusable semantic token preset.</p>
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="left:right" aria-label="Resize preview panes" />
          <Splitter.Panel id="right">
            <p className={codeLabelStyles}>src/styles/panda.css</p>
            <p className={copyMutedStyles}>Statically extracted CSS layers.</p>
          </Splitter.Panel>
        </Splitter.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Stat &amp; EmptyState</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <div className={stackLgStyles}>
          <div className={cardVariantGrid}>
            <Stat.Root>
              <Stat.Label>UI Kit Components</Stat.Label>
              <Stat.ValueRow>
                <Stat.ValueText>84</Stat.ValueText>
                <Stat.Trend data-trend="up">
                  <TrendingUp className={iconXsStyles} aria-hidden="true" />
                  +14
                </Stat.Trend>
              </Stat.ValueRow>
              <Stat.HelpText>Tier 3 release complete</Stat.HelpText>
            </Stat.Root>
            <Stat.Root variant="subtle">
              <Stat.Label>CSS Diagnostics</Stat.Label>
              <Stat.ValueRow>
                <Stat.ValueText>0</Stat.ValueText>
                <Stat.Unit>warnings</Stat.Unit>
              </Stat.ValueRow>
              <Stat.HelpText>Pure Panda CSS v2</Stat.HelpText>
            </Stat.Root>
          </div>

          <EmptyState.Root size="sm">
            <EmptyState.Icon>
              <Inbox className={iconMdStyles} aria-hidden="true" />
            </EmptyState.Icon>
            <EmptyState.Title>No custom overrides</EmptyState.Title>
            <EmptyState.Description>
              Extend obsidianPreset to register project-specific brand accents.
            </EmptyState.Description>
            <EmptyState.Actions>
              <Button variant="solid" size="sm">
                Create Override
              </Button>
            </EmptyState.Actions>
          </EmptyState.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Carousel</h3>
          <span className={tileMetaStyles}>Ark Carousel</span>
        </div>
        <Carousel.Root slideCount={carouselSlides.length} defaultPage={0}>
          <Carousel.ItemGroup>
            {carouselSlides.map((slide, index) => (
              <Carousel.Item key={slide.title} index={index}>
                <p className={codeLabelStyles}>SLIDE 0{index + 1}</p>
                <p className={slideTitleStyles}>{slide.title}</p>
                <p className={copyMutedStyles}>{slide.detail}</p>
              </Carousel.Item>
            ))}
          </Carousel.ItemGroup>
          <Carousel.Control>
            <Carousel.PrevTrigger aria-label="Previous feature slide">
              <ChevronLeft className={iconSmStyles} aria-hidden="true" />
              <span>Prev</span>
            </Carousel.PrevTrigger>
            <Carousel.IndicatorGroup>
              {carouselSlides.map((slide, index) => (
                <Carousel.Indicator
                  key={slide.title}
                  index={index}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </Carousel.IndicatorGroup>
            <Carousel.NextTrigger aria-label="Next feature slide">
              <span>Next</span>
              <ChevronRight className={iconSmStyles} aria-hidden="true" />
            </Carousel.NextTrigger>
          </Carousel.Control>
        </Carousel.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>JsonTreeView</h3>
          <span className={tileMetaStyles}>Ark JsonTreeView</span>
        </div>
        <JsonTreeView.Root data={sampleTokenJson} defaultExpandedDepth={2}>
          <JsonTreeView.Tree arrow={<ChevronRight className={iconXsStyles} aria-hidden="true" />} />
        </JsonTreeView.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Timer &amp; Marquee</h3>
          <span className={tileMetaStyles}>Ark UI v5</span>
        </div>
        <div className={stackLgStyles}>
          <Timer.Root countdown startMs={90_000}>
            <Timer.Area>
              <Timer.Item type="minutes" />
              <Timer.Separator>:</Timer.Separator>
              <Timer.Item type="seconds" />
            </Timer.Area>
            <Timer.Control>
              <Timer.ActionTrigger action="start">
                <Play className={iconXsStyles} aria-hidden="true" />
                <span>Start</span>
              </Timer.ActionTrigger>
              <Timer.ActionTrigger action="pause">
                <Pause className={iconXsStyles} aria-hidden="true" />
                <span>Pause</span>
              </Timer.ActionTrigger>
              <Timer.ActionTrigger action="resume">
                <Play className={iconXsStyles} aria-hidden="true" />
                <span>Resume</span>
              </Timer.ActionTrigger>
              <Timer.ActionTrigger action="reset">
                <RotateCcw className={iconXsStyles} aria-hidden="true" />
                <span>Reset</span>
              </Timer.ActionTrigger>
            </Timer.Control>
          </Timer.Root>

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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Timeline</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <Timeline.Root>
          <Timeline.Item>
            <Timeline.Connector>
              <Timeline.Indicator data-tone="emerald">
                <Check className={iconXsStyles} aria-hidden="true" />
              </Timeline.Indicator>
              <Timeline.Line data-slot="line" />
            </Timeline.Connector>
            <Timeline.Content>
              <Timeline.Title>Tier 1 — Core Form &amp; Overlay Pack</Timeline.Title>
              <Timeline.Description>
                Expanded kit to 56 primitives with CommandPalette, SearchSelect, and Drawer motion.
              </Timeline.Description>
              <Timeline.Meta>v1.1 · 56 components</Timeline.Meta>
            </Timeline.Content>
          </Timeline.Item>
          <Timeline.Item>
            <Timeline.Connector>
              <Timeline.Indicator data-tone="emerald">
                <Check className={iconXsStyles} aria-hidden="true" />
              </Timeline.Indicator>
              <Timeline.Line data-slot="line" />
            </Timeline.Connector>
            <Timeline.Content>
              <Timeline.Title>Tier 2 — Data &amp; Picker Pack</Timeline.Title>
              <Timeline.Description>
                Added ColorPicker, RatingGroup, FloatingPanel, Carousel, and JsonTreeView.
              </Timeline.Description>
              <Timeline.Meta>v1.2 · 70 components</Timeline.Meta>
            </Timeline.Content>
          </Timeline.Item>
          <Timeline.Item>
            <Timeline.Connector>
              <Timeline.Indicator data-tone="amber">
                <Sparkles className={iconXsStyles} aria-hidden="true" />
              </Timeline.Indicator>
              <Timeline.Line data-slot="line" />
            </Timeline.Connector>
            <Timeline.Content>
              <Timeline.Title>Tier 3 — Full Ark UI v5 Parity</Timeline.Title>
              <Timeline.Description>
                Completed all 84 primitives including Tour, Sheet, SignaturePad, and ImageCropper.
              </Timeline.Description>
              <Timeline.Meta>v1.3 · 84 components</Timeline.Meta>
            </Timeline.Content>
          </Timeline.Item>
        </Timeline.Root>
      </section>
    </div>
  );
}
