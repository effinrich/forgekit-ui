export interface SemanticTokenEntry {
  token: string;
  cssVar: string;
  obsidianValue: string;
  lightValue: string;
  usage: string;
  swatchKind: 'bg' | 'fg' | 'border';
}

export interface PaletteSwatch {
  token: string;
  hex: string;
}

export interface PaletteGroup {
  name: string;
  description: string;
  swatches: PaletteSwatch[];
}

export const SEMANTIC_COLOR_TOKENS: SemanticTokenEntry[] = [
  {
    token: 'bg.canvas',
    cssVar: '--colors-bg-canvas',
    obsidianValue: 'obsidian.950 (#090C10)',
    lightValue: 'alabaster.50 (#F8FAFC)',
    usage: 'Primary viewport & shell background',
    swatchKind: 'bg',
  },
  {
    token: 'bg.panel',
    cssVar: '--colors-bg-panel',
    obsidianValue: 'obsidian.900 (#11161D)',
    lightValue: 'alabaster.0 (#FFFFFF)',
    usage: 'Cards, tables, inputs, popovers, dialogs',
    swatchKind: 'bg',
  },
  {
    token: 'bg.subtle',
    cssVar: '--colors-bg-subtle',
    obsidianValue: 'obsidian.850 (#161D26)',
    lightValue: 'alabaster.100 (#F1F5F9)',
    usage: 'Hover surfaces, secondary controls, tracks',
    swatchKind: 'bg',
  },
  {
    token: 'bg.muted',
    cssVar: '--colors-bg-muted',
    obsidianValue: 'obsidian.800 (#1C2430)',
    lightValue: 'alabaster.200 (#E2E8F0)',
    usage: 'Skeleton placeholders & pressed states',
    swatchKind: 'bg',
  },
  {
    token: 'fg.strong',
    cssVar: '--colors-fg-strong',
    obsidianValue: 'obsidian.50 (#F0F6FC)',
    lightValue: 'alabaster.950 (#090C10)',
    usage: 'Headings, card titles, primary metrics',
    swatchKind: 'fg',
  },
  {
    token: 'fg.default',
    cssVar: '--colors-fg-default',
    obsidianValue: 'obsidian.100 (#E6EDF3)',
    lightValue: 'alabaster.900 (#0F172A)',
    usage: 'Body copy, table cells, control labels',
    swatchKind: 'fg',
  },
  {
    token: 'fg.muted',
    cssVar: '--colors-fg-muted',
    obsidianValue: 'obsidian.400 (#8B949E)',
    lightValue: 'alabaster.700 (#334155)',
    usage: 'Descriptions, table headers, secondary metadata',
    swatchKind: 'fg',
  },
  {
    token: 'border.default',
    cssVar: '--colors-border-default',
    obsidianValue: 'obsidian.700 (#222B36)',
    lightValue: 'alabaster.300 (#CBD5E1)',
    usage: '1px structural hairlines on panels and rows',
    swatchKind: 'border',
  },
  {
    token: 'border.strong',
    cssVar: '--colors-border-strong',
    obsidianValue: 'obsidian.600 (#303C4B)',
    lightValue: 'alabaster.400 (#94A3B8)',
    usage: 'Interactive borders on hover and handles',
    swatchKind: 'border',
  },
  {
    token: 'accent.default',
    cssVar: '--colors-accent-default',
    obsidianValue: 'emerald.500 (#10B981)',
    lightValue: 'emerald.700 (#047857)',
    usage: 'Primary CTA fill, focus ring, checked indicators',
    swatchKind: 'bg',
  },
  {
    token: 'accent.subtle',
    cssVar: '--colors-accent-subtle',
    obsidianValue: 'rgba(16, 185, 129, 0.14)',
    lightValue: 'rgba(4, 120, 87, 0.10)',
    usage: 'Success alert background & active highlights',
    swatchKind: 'bg',
  },
  {
    token: 'status.warning',
    cssVar: '--colors-status-warning',
    obsidianValue: 'amber.500 (#D97706)',
    lightValue: 'amber.700 (#B45309)',
    usage: 'Warning borders, badges, and alert icons',
    swatchKind: 'bg',
  },
  {
    token: 'status.danger',
    cssVar: '--colors-status-danger',
    obsidianValue: 'crimson.500 (#DC2626)',
    lightValue: 'crimson.700 (#B91C1C)',
    usage: 'Destructive actions and validation errors',
    swatchKind: 'bg',
  },
];

export const PALETTE_GROUPS: PaletteGroup[] = [
  {
    name: 'Obsidian (Dark Surfaces & Inks)',
    description: 'Cool low-saturation neutral ramp for Obsidian dark mode.',
    swatches: [
      { token: 'obsidian.950', hex: '#090C10' },
      { token: 'obsidian.900', hex: '#11161D' },
      { token: 'obsidian.850', hex: '#161D26' },
      { token: 'obsidian.800', hex: '#1C2430' },
      { token: 'obsidian.700', hex: '#222B36' },
      { token: 'obsidian.600', hex: '#303C4B' },
      { token: 'obsidian.400', hex: '#8B949E' },
      { token: 'obsidian.100', hex: '#E6EDF3' },
      { token: 'obsidian.50', hex: '#F0F6FC' },
    ],
  },
  {
    name: 'Alabaster (High-Contrast Light)',
    description: 'Crisp cool-neutral ramp meeting WCAG AAA contrast on white surfaces.',
    swatches: [
      { token: 'alabaster.0', hex: '#FFFFFF' },
      { token: 'alabaster.50', hex: '#F8FAFC' },
      { token: 'alabaster.100', hex: '#F1F5F9' },
      { token: 'alabaster.200', hex: '#E2E8F0' },
      { token: 'alabaster.300', hex: '#CBD5E1' },
      { token: 'alabaster.400', hex: '#94A3B8' },
      { token: 'alabaster.600', hex: '#475569' },
      { token: 'alabaster.700', hex: '#334155' },
      { token: 'alabaster.900', hex: '#0F172A' },
    ],
  },
  {
    name: 'Semantic Accents & Status',
    description: 'High-intent emerald primary accent plus amber, crimson, and sky status ramps.',
    swatches: [
      { token: 'emerald.400', hex: '#34D399' },
      { token: 'emerald.500', hex: '#10B981' },
      { token: 'emerald.700', hex: '#047857' },
      { token: 'emerald.800', hex: '#065F46' },
      { token: 'amber.500', hex: '#D97706' },
      { token: 'amber.700', hex: '#B45309' },
      { token: 'crimson.500', hex: '#DC2626' },
      { token: 'crimson.700', hex: '#B91C1C' },
      { token: 'sky.700', hex: '#1D4ED8' },
    ],
  },
];

export const TYPOGRAPHY_SCALE = [
  {
    token: 'display',
    family: 'Plus Jakarta Sans',
    role: 'Headings & Section Titles',
    size: '1.5rem / 700',
  },
  {
    token: 'sans',
    family: 'Public Sans',
    role: 'UI Copy & Control Labels',
    size: '0.875rem / 400',
  },
  {
    token: 'mono',
    family: 'JetBrains Mono',
    role: 'Tokens, Code & Tabular Metrics',
    size: '0.75rem / 500',
  },
] as const;
