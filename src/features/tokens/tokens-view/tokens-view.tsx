import { css } from 'styled-system/css';
import {
  PALETTE_GROUPS,
  SEMANTIC_COLOR_TOKENS,
  TYPOGRAPHY_SCALE,
} from '../../../preset/tokens-metadata';
import { Code, Heading, Table, Tabs, Text } from '../../../shared/ui';

const rootStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '6',
});

const headerStyles = css({
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  alignItems: { base: 'flex-start', md: 'flex-end' },
  justifyContent: 'space-between',
  gap: '4',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.default',
  pb: '5',
});

const metaRowStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '3',
  fontFamily: 'mono',
  fontSize: 'xs',
  color: 'fg.muted',
  fontVariantNumeric: 'tabular-nums',
});

const swatchBase = css({
  display: 'inline-block',
  h: '5',
  w: '9',
  borderRadius: 'sm',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'border.strong',
  verticalAlign: 'middle',
});

const SEMANTIC_SWATCH_CLASSES: Record<string, string> = {
  'bg.canvas': css({ bg: 'bg.canvas' }),
  'bg.panel': css({ bg: 'bg.panel' }),
  'bg.subtle': css({ bg: 'bg.subtle' }),
  'bg.muted': css({ bg: 'bg.muted' }),
  'fg.strong': css({ bg: 'fg.strong' }),
  'fg.default': css({ bg: 'fg.default' }),
  'fg.muted': css({ bg: 'fg.muted' }),
  'border.default': css({ bg: 'border.default' }),
  'border.strong': css({ bg: 'border.strong' }),
  'accent.default': css({ bg: 'accent.default' }),
  'accent.subtle': css({ bg: 'accent.subtle' }),
  'status.warning': css({ bg: 'status.warning' }),
  'status.danger': css({ bg: 'status.danger' }),
};

const PALETTE_SWATCH_CLASSES: Record<string, string> = {
  'obsidian.950': css({ bg: 'obsidian.950' }),
  'obsidian.900': css({ bg: 'obsidian.900' }),
  'obsidian.850': css({ bg: 'obsidian.850' }),
  'obsidian.800': css({ bg: 'obsidian.800' }),
  'obsidian.700': css({ bg: 'obsidian.700' }),
  'obsidian.600': css({ bg: 'obsidian.600' }),
  'obsidian.400': css({ bg: 'obsidian.400' }),
  'obsidian.100': css({ bg: 'obsidian.100' }),
  'obsidian.50': css({ bg: 'obsidian.50' }),
  'alabaster.0': css({ bg: 'alabaster.0' }),
  'alabaster.50': css({ bg: 'alabaster.50' }),
  'alabaster.100': css({ bg: 'alabaster.100' }),
  'alabaster.200': css({ bg: 'alabaster.200' }),
  'alabaster.300': css({ bg: 'alabaster.300' }),
  'alabaster.400': css({ bg: 'alabaster.400' }),
  'alabaster.600': css({ bg: 'alabaster.600' }),
  'alabaster.700': css({ bg: 'alabaster.700' }),
  'alabaster.900': css({ bg: 'alabaster.900' }),
  'emerald.400': css({ bg: 'emerald.400' }),
  'emerald.500': css({ bg: 'emerald.500' }),
  'emerald.700': css({ bg: 'emerald.700' }),
  'emerald.800': css({ bg: 'emerald.800' }),
  'amber.500': css({ bg: 'amber.500' }),
  'amber.700': css({ bg: 'amber.700' }),
  'crimson.500': css({ bg: 'crimson.500' }),
  'crimson.700': css({ bg: 'crimson.700' }),
  'sky.700': css({ bg: 'sky.700' }),
};

const paletteGroupStack = css({ display: 'flex', flexDirection: 'column', gap: '6' });
const paletteGrid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(3, minmax(0, 1fr))',
    lg: 'repeat(5, minmax(0, 1fr))',
  },
  gap: '3',
  mt: '3',
});

const paletteCard = css({
  borderRadius: 'md',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'border.default',
  bg: 'bg.panel',
  overflow: 'hidden',
});

const paletteChip = css({
  h: '12',
  w: 'full',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.default',
});

const paletteMeta = css({
  p: '2.5',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5',
});

const paletteName = css({
  fontFamily: 'mono',
  fontSize: 'xs',
  fontWeight: '500',
  color: 'fg.strong',
});

const paletteHex = css({
  fontFamily: 'mono',
  fontSize: '2xs',
  color: 'fg.muted',
  fontVariantNumeric: 'tabular-nums',
});

const typeStack = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '4',
});

const typeCard = css({
  borderRadius: 'md',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'border.default',
  bg: 'bg.panel',
  p: '5',
  display: 'flex',
  flexDirection: 'column',
  gap: '2',
});

const typeSampleStyles: Record<string, string> = {
  display: css({ fontFamily: 'display', fontSize: '2xl', fontWeight: '700', color: 'fg.strong' }),
  sans: css({ fontFamily: 'sans', fontSize: 'md', fontWeight: '400', color: 'fg.default' }),
  mono: css({
    fontFamily: 'mono',
    fontSize: 'sm',
    fontWeight: '500',
    color: 'accent.hover',
    fontVariantNumeric: 'tabular-nums',
  }),
};

const tableWrap = css({ overflowX: 'auto' });

export function TokensView() {
  return (
    <div className={rootStyles}>
      <header className={headerStyles}>
        <div>
          <Heading size="xl">Design Tokens &amp; Dual Theme</Heading>
          <Text size="sm" tone="muted">
            Live semantic tokens exported from obsidianPreset. Toggle the header theme switch to
            verify real CSS variable resolution.
          </Text>
        </div>
        <div className={metaRowStyles}>
          <span>{SEMANTIC_COLOR_TOKENS.length} semantic tokens</span>
          <span aria-hidden="true">·</span>
          <span>Obsidian &amp; High-Contrast Light</span>
        </div>
      </header>

      <Tabs.Root defaultValue="semantic">
        <Tabs.List>
          <Tabs.Trigger value="semantic">Semantic Tokens</Tabs.Trigger>
          <Tabs.Trigger value="palettes">Color Scales</Tabs.Trigger>
          <Tabs.Trigger value="typography">Typography</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="semantic">
          <div className={tableWrap}>
            <Table.Root>
              <Table.Head>
                <Table.Row>
                  <Table.Header>Live</Table.Header>
                  <Table.Header>Semantic Token</Table.Header>
                  <Table.Header>Obsidian Dark</Table.Header>
                  <Table.Header>High-Contrast Light</Table.Header>
                  <Table.Header>Role</Table.Header>
                </Table.Row>
              </Table.Head>
              <Table.Body>
                {SEMANTIC_COLOR_TOKENS.map((entry) => (
                  <Table.Row key={entry.token}>
                    <Table.Cell>
                      <span
                        aria-hidden="true"
                        className={`${swatchBase} ${SEMANTIC_SWATCH_CLASSES[entry.token] ?? ''}`}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <Code>{entry.token}</Code>
                    </Table.Cell>
                    <Table.Cell>{entry.obsidianValue}</Table.Cell>
                    <Table.Cell>{entry.lightValue}</Table.Cell>
                    <Table.Cell>{entry.usage}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </div>
        </Tabs.Content>

        <Tabs.Content value="palettes">
          <div className={paletteGroupStack}>
            {PALETTE_GROUPS.map((group) => (
              <section key={group.name}>
                <Heading size="md">{group.name}</Heading>
                <Text size="xs" tone="muted">
                  {group.description}
                </Text>
                <div className={paletteGrid}>
                  {group.swatches.map((swatch) => (
                    <div key={swatch.token} className={paletteCard}>
                      <div
                        className={`${paletteChip} ${PALETTE_SWATCH_CLASSES[swatch.token] ?? ''}`}
                      />
                      <div className={paletteMeta}>
                        <span className={paletteName}>{swatch.token}</span>
                        <span className={paletteHex}>{swatch.hex}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Tabs.Content>

        <Tabs.Content value="typography">
          <div className={typeStack}>
            {TYPOGRAPHY_SCALE.map((entry) => (
              <section key={entry.token} className={typeCard}>
                <div className={metaRowStyles}>
                  <Code>fonts.{entry.token}</Code>
                  <span aria-hidden="true">·</span>
                  <span>{entry.family}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.size}</span>
                </div>
                <p className={typeSampleStyles[entry.token]}>
                  {entry.token === 'mono'
                    ? '0123456789 · --colors-bg-panel · NoInlineStyle<P>'
                    : `${entry.family} — ${entry.role}`}
                </p>
              </section>
            ))}
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
