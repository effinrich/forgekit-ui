import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  ThemeBuilderConfig,
  TypographyPresetId,
} from '../types/design-system';

export interface NeutralRamp {
  id: NeutralPresetId;
  label: string;
  description: string;
  dark: {
    canvas: string;
    panel: string;
    subtle: string;
    muted: string;
    borderSubtle: string;
    borderDefault: string;
    borderStrong: string;
    fgStrong: string;
    fgDefault: string;
    fgMuted: string;
    fgSubtle: string;
  };
  light: {
    canvas: string;
    panel: string;
    subtle: string;
    muted: string;
    borderSubtle: string;
    borderDefault: string;
    borderStrong: string;
    fgStrong: string;
    fgDefault: string;
    fgMuted: string;
    fgSubtle: string;
  };
}

export interface AccentPreset {
  id: Exclude<AccentPresetId, 'custom'>;
  label: string;
  swatch: string;
  dark: { default: string; hover: string; subtle: string; fg: string };
  light: { default: string; hover: string; subtle: string; fg: string };
}

export interface RadiusScalePreset {
  id: RadiusScaleId;
  label: string;
  values: { xs: string; sm: string; md: string; lg: string };
}

export interface TypographyPreset {
  id: TypographyPresetId;
  label: string;
  pairLabel: string;
  display: string;
  sans: string;
  mono: string;
}

export const DEFAULT_THEME_CONFIG: ThemeBuilderConfig = {
  neutral: 'obsidian',
  accent: 'emerald',
  customAccentHex: '#10B981',
  radius: 'md',
  typography: 'obsidian',
  applyGlobally: false,
  packageName: '@forgekit/ui',
  includeLightTheme: true,
  enforceZeroInlineStyles: true,
};

export const NEUTRAL_PRESETS: NeutralRamp[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    description: 'Signature deep blue-charcoal dark paired with crisp Alabaster light.',
    dark: {
      canvas: '#090C10',
      panel: '#11161D',
      subtle: '#161D26',
      muted: '#1C2430',
      borderSubtle: '#1C2430',
      borderDefault: '#222B36',
      borderStrong: '#303C4B',
      fgStrong: '#F0F6FC',
      fgDefault: '#E6EDF3',
      fgMuted: '#8B949E',
      fgSubtle: '#526071',
    },
    light: {
      canvas: '#F8FAFC',
      panel: '#FFFFFF',
      subtle: '#F1F5F9',
      muted: '#E2E8F0',
      borderSubtle: '#E2E8F0',
      borderDefault: '#CBD5E1',
      borderStrong: '#94A3B8',
      fgStrong: '#090C10',
      fgDefault: '#0F172A',
      fgMuted: '#334155',
      fgSubtle: '#475569',
    },
  },
  {
    id: 'slate',
    label: 'Slate',
    description: 'Cool architectural blue-gray surfaces tuned for dense developer workspaces.',
    dark: {
      canvas: '#0B1120',
      panel: '#0F172A',
      subtle: '#1E293B',
      muted: '#273549',
      borderSubtle: '#1E293B',
      borderDefault: '#334155',
      borderStrong: '#475569',
      fgStrong: '#F8FAFC',
      fgDefault: '#E2E8F0',
      fgMuted: '#94A3B8',
      fgSubtle: '#64748B',
    },
    light: {
      canvas: '#F8FAFC',
      panel: '#FFFFFF',
      subtle: '#F1F5F9',
      muted: '#E2E8F0',
      borderSubtle: '#E2E8F0',
      borderDefault: '#CBD5E1',
      borderStrong: '#94A3B8',
      fgStrong: '#020617',
      fgDefault: '#0F172A',
      fgMuted: '#334155',
      fgSubtle: '#64748B',
    },
  },
  {
    id: 'zinc',
    label: 'Zinc',
    description: 'Achromatic graphite neutrals with zero hue tint for clinical focus.',
    dark: {
      canvas: '#09090B',
      panel: '#121215',
      subtle: '#18181B',
      muted: '#27272A',
      borderSubtle: '#1F1F23',
      borderDefault: '#27272A',
      borderStrong: '#3F3F46',
      fgStrong: '#FAFAFA',
      fgDefault: '#E4E4E7',
      fgMuted: '#A1A1AA',
      fgSubtle: '#71717A',
    },
    light: {
      canvas: '#FAFAFA',
      panel: '#FFFFFF',
      subtle: '#F4F4F5',
      muted: '#E4E4E7',
      borderSubtle: '#E4E4E7',
      borderDefault: '#D4D4D8',
      borderStrong: '#A1A1AA',
      fgStrong: '#09090B',
      fgDefault: '#18181B',
      fgMuted: '#3F3F46',
      fgSubtle: '#52525B',
    },
  },
  {
    id: 'stone',
    label: 'Stone',
    description: 'Subtle warm mineral neutrals calibrated for long-form technical docs.',
    dark: {
      canvas: '#0C0A09',
      panel: '#161311',
      subtle: '#1C1917',
      muted: '#292524',
      borderSubtle: '#221E1C',
      borderDefault: '#292524',
      borderStrong: '#44403C',
      fgStrong: '#FAFAF9',
      fgDefault: '#E7E5E4',
      fgMuted: '#A8A29E',
      fgSubtle: '#78716C',
    },
    light: {
      canvas: '#FAFAF9',
      panel: '#FFFFFF',
      subtle: '#F5F5F4',
      muted: '#E7E5E4',
      borderSubtle: '#E7E5E4',
      borderDefault: '#D6D3D1',
      borderStrong: '#A8A29E',
      fgStrong: '#0C0A09',
      fgDefault: '#1C1917',
      fgMuted: '#44403C',
      fgSubtle: '#57534E',
    },
  },
];

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'emerald',
    label: 'Emerald',
    swatch: '#10B981',
    dark: {
      default: '#10B981',
      hover: '#34D399',
      subtle: 'rgba(16, 185, 129, 0.14)',
      fg: '#06130E',
    },
    light: {
      default: '#047857',
      hover: '#065F46',
      subtle: 'rgba(4, 120, 87, 0.10)',
      fg: '#FFFFFF',
    },
  },
  {
    id: 'cobalt',
    label: 'Cobalt',
    swatch: '#2563EB',
    dark: {
      default: '#3B82F6',
      hover: '#60A5FA',
      subtle: 'rgba(59, 130, 246, 0.15)',
      fg: '#040B1A',
    },
    light: {
      default: '#1D4ED8',
      hover: '#1E40AF',
      subtle: 'rgba(29, 78, 216, 0.10)',
      fg: '#FFFFFF',
    },
  },
  {
    id: 'amber',
    label: 'Amber',
    swatch: '#D97706',
    dark: {
      default: '#F59E0B',
      hover: '#FBBF24',
      subtle: 'rgba(245, 158, 11, 0.15)',
      fg: '#170E02',
    },
    light: {
      default: '#B45309',
      hover: '#92400E',
      subtle: 'rgba(180, 83, 9, 0.10)',
      fg: '#FFFFFF',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    swatch: '#E11D48',
    dark: {
      default: '#F43F5E',
      hover: '#FB7185',
      subtle: 'rgba(244, 63, 94, 0.15)',
      fg: '#1A040A',
    },
    light: {
      default: '#BE123C',
      hover: '#9F1239',
      subtle: 'rgba(190, 18, 60, 0.10)',
      fg: '#FFFFFF',
    },
  },
  {
    id: 'violet',
    label: 'Violet',
    swatch: '#7C3AED',
    dark: {
      default: '#8B5CF6',
      hover: '#A78BFA',
      subtle: 'rgba(139, 92, 246, 0.16)',
      fg: '#0E051F',
    },
    light: {
      default: '#6D28D9',
      hover: '#5B21B6',
      subtle: 'rgba(109, 40, 217, 0.10)',
      fg: '#FFFFFF',
    },
  },
];

export const RADIUS_PRESETS: RadiusScalePreset[] = [
  { id: 'none', label: 'Sharp (0px)', values: { xs: '0px', sm: '0px', md: '0px', lg: '0px' } },
  { id: 'sm', label: 'Compact (4px)', values: { xs: '2px', sm: '3px', md: '4px', lg: '6px' } },
  { id: 'md', label: 'Balanced (6px)', values: { xs: '2px', sm: '4px', md: '6px', lg: '8px' } },
  { id: 'lg', label: 'Soft (10px)', values: { xs: '4px', sm: '6px', md: '10px', lg: '14px' } },
];

export const TYPOGRAPHY_PRESETS: TypographyPreset[] = [
  {
    id: 'obsidian',
    label: 'Obsidian Default',
    pairLabel: 'Plus Jakarta Sans + Public Sans',
    display: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
    sans: "'Public Sans', ui-sans-serif, system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  {
    id: 'editorial',
    label: 'Editorial Grotesque',
    pairLabel: 'Bricolage Grotesque + DM Sans',
    display: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif",
    sans: "'DM Sans', ui-sans-serif, system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  {
    id: 'technical',
    label: 'Technical Mono-First',
    pairLabel: 'Manrope + Public Sans',
    display: "'Manrope', ui-sans-serif, system-ui, sans-serif",
    sans: "'Public Sans', ui-sans-serif, system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
];

function parseHexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => `${ch}${ch}`)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = Number.parseInt(normalized, 16);
  if (Number.isNaN(num)) {
    return [16, 185, 129];
  }
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [clampByte(r), clampByte(g), clampByte(b)]
      .map((channel) => channel.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(r: number, g: number, b: number): number {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function deriveCustomAccent(hex: string): AccentPreset['dark'] & {
  light: AccentPreset['light'];
} {
  const [r, g, b] = parseHexToRgb(hex);
  const darkDefault = rgbToHex(r, g, b);
  const darkHover = rgbToHex(r + (255 - r) * 0.22, g + (255 - g) * 0.22, b + (255 - b) * 0.22);
  const lightDefault = rgbToHex(r * 0.72, g * 0.72, b * 0.72);
  const lightHover = rgbToHex(r * 0.58, g * 0.58, b * 0.58);
  const darkFg = relativeLuminance(r, g, b) > 0.32 ? '#090C10' : '#FFFFFF';
  const [lr, lg, lb] = parseHexToRgb(lightDefault);
  const lightFg = relativeLuminance(lr, lg, lb) > 0.42 ? '#090C10' : '#FFFFFF';

  return {
    default: darkDefault,
    hover: darkHover,
    subtle: `rgba(${r}, ${g}, ${b}, 0.15)`,
    fg: darkFg,
    light: {
      default: lightDefault,
      hover: lightHover,
      subtle: `rgba(${lr}, ${lg}, ${lb}, 0.10)`,
      fg: lightFg,
    },
  };
}

export function resolveThemeTokens(config: ThemeBuilderConfig) {
  const neutral =
    NEUTRAL_PRESETS.find((preset) => preset.id === config.neutral) ?? NEUTRAL_PRESETS[0];
  const radius = RADIUS_PRESETS.find((preset) => preset.id === config.radius) ?? RADIUS_PRESETS[2];
  const typography =
    TYPOGRAPHY_PRESETS.find((preset) => preset.id === config.typography) ?? TYPOGRAPHY_PRESETS[0];

  const accentResolved =
    config.accent === 'custom'
      ? (() => {
          const derived = deriveCustomAccent(config.customAccentHex);
          return {
            dark: {
              default: derived.default,
              hover: derived.hover,
              subtle: derived.subtle,
              fg: derived.fg,
            },
            light: derived.light,
          };
        })()
      : (() => {
          const match =
            ACCENT_PRESETS.find((preset) => preset.id === config.accent) ?? ACCENT_PRESETS[0];
          return { dark: match.dark, light: match.light };
        })();

  return { neutral, accent: accentResolved, radius, typography };
}

export function buildThemeOverrideCss(
  config: ThemeBuilderConfig,
  scope: 'preview' | 'global'
): string {
  const { neutral, accent, radius, typography } = resolveThemeTokens(config);
  const darkSelector =
    scope === 'global'
      ? ':root, [data-theme="obsidian"]'
      : '[data-theme-preview="true"], [data-theme="obsidian"] [data-theme-preview="true"]';
  const lightSelector =
    scope === 'global'
      ? '[data-theme="light"], .light'
      : '[data-theme="light"] [data-theme-preview="true"], .light [data-theme-preview="true"]';

  return `${darkSelector} {
  --colors-bg-canvas: ${neutral.dark.canvas};
  --colors-bg-panel: ${neutral.dark.panel};
  --colors-bg-subtle: ${neutral.dark.subtle};
  --colors-bg-muted: ${neutral.dark.muted};
  --colors-border-subtle: ${neutral.dark.borderSubtle};
  --colors-border-default: ${neutral.dark.borderDefault};
  --colors-border-strong: ${neutral.dark.borderStrong};
  --colors-fg-strong: ${neutral.dark.fgStrong};
  --colors-fg-default: ${neutral.dark.fgDefault};
  --colors-fg-muted: ${neutral.dark.fgMuted};
  --colors-fg-subtle: ${neutral.dark.fgSubtle};
  --colors-accent-default: ${accent.dark.default};
  --colors-accent-hover: ${accent.dark.hover};
  --colors-accent-subtle: ${accent.dark.subtle};
  --colors-accent-fg: ${accent.dark.fg};
  --radii-xs: ${radius.values.xs};
  --radii-sm: ${radius.values.sm};
  --radii-md: ${radius.values.md};
  --radii-lg: ${radius.values.lg};
  --fonts-display: ${typography.display};
  --fonts-heading: ${typography.display};
  --fonts-sans: ${typography.sans};
  --fonts-mono: ${typography.mono};
}

${lightSelector} {
  --colors-bg-canvas: ${neutral.light.canvas};
  --colors-bg-panel: ${neutral.light.panel};
  --colors-bg-subtle: ${neutral.light.subtle};
  --colors-bg-muted: ${neutral.light.muted};
  --colors-border-subtle: ${neutral.light.borderSubtle};
  --colors-border-default: ${neutral.light.borderDefault};
  --colors-border-strong: ${neutral.light.borderStrong};
  --colors-fg-strong: ${neutral.light.fgStrong};
  --colors-fg-default: ${neutral.light.fgDefault};
  --colors-fg-muted: ${neutral.light.fgMuted};
  --colors-fg-subtle: ${neutral.light.fgSubtle};
  --colors-accent-default: ${accent.light.default};
  --colors-accent-hover: ${accent.light.hover};
  --colors-accent-subtle: ${accent.light.subtle};
  --colors-accent-fg: ${accent.light.fg};
}`;
}

export function getPresetSlug(packageName: string): string {
  const trimmed = packageName.trim();
  if (!trimmed || trimmed === '@forgekit/ui') {
    return 'forgekit';
  }
  const normalized = trimmed
    .toLowerCase()
    .replace(/^@/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'forgekit';
}

function formatSemanticColorValue(dark: string, light: string, includeLight: boolean): string {
  if (!includeLight) {
    return `{ value: '${dark}' }`;
  }
  return `{ value: { base: '${dark}', _light: '${light}' } }`;
}

export function exportPandaPresetTs(config: ThemeBuilderConfig): string {
  const { neutral, accent, radius, typography } = resolveThemeTokens(config);
  const pkg = config.packageName.trim() || '@forgekit/ui';
  const slug = getPresetSlug(pkg);
  const includeLight = config.includeLightTheme;
  const contractNote = config.enforceZeroInlineStyles
    ? `\n// Contract: Zero inline styles (pair with NoInlineStyle<P> + Oxlint react/forbid-dom-props)`
    : '';
  const conditionsBlock = includeLight
    ? `  conditions: {
    extend: {
      light: '[data-theme="light"] &, .light &',
      dark: '[data-theme="obsidian"] &, .dark &',
    },
  },`
    : `  conditions: {
    extend: {
      dark: '[data-theme="obsidian"] &, .dark &',
    },
  },`;

  return `// Package: ${pkg}${contractNote}
import { definePreset } from '@pandacss/dev';

export const forgekitPreset = definePreset({
  name: '${slug}-${neutral.id}-${config.accent}',
${conditionsBlock}
  theme: {
    extend: {
      tokens: {
        fonts: {
          display: { value: "${typography.display}" },
          heading: { value: "${typography.display}" },
          sans: { value: "${typography.sans}" },
          mono: { value: "${typography.mono}" },
        },
        radii: {
          xs: { value: '${radius.values.xs}' },
          sm: { value: '${radius.values.sm}' },
          md: { value: '${radius.values.md}' },
          lg: { value: '${radius.values.lg}' },
          full: { value: '9999px' },
        },
      },
      semanticTokens: {
        colors: {
          bg: {
            canvas: ${formatSemanticColorValue(neutral.dark.canvas, neutral.light.canvas, includeLight)},
            panel: ${formatSemanticColorValue(neutral.dark.panel, neutral.light.panel, includeLight)},
            subtle: ${formatSemanticColorValue(neutral.dark.subtle, neutral.light.subtle, includeLight)},
            muted: ${formatSemanticColorValue(neutral.dark.muted, neutral.light.muted, includeLight)},
          },
          fg: {
            strong: ${formatSemanticColorValue(neutral.dark.fgStrong, neutral.light.fgStrong, includeLight)},
            default: ${formatSemanticColorValue(neutral.dark.fgDefault, neutral.light.fgDefault, includeLight)},
            muted: ${formatSemanticColorValue(neutral.dark.fgMuted, neutral.light.fgMuted, includeLight)},
            subtle: ${formatSemanticColorValue(neutral.dark.fgSubtle, neutral.light.fgSubtle, includeLight)},
          },
          border: {
            subtle: ${formatSemanticColorValue(neutral.dark.borderSubtle, neutral.light.borderSubtle, includeLight)},
            default: ${formatSemanticColorValue(neutral.dark.borderDefault, neutral.light.borderDefault, includeLight)},
            strong: ${formatSemanticColorValue(neutral.dark.borderStrong, neutral.light.borderStrong, includeLight)},
          },
          accent: {
            default: ${formatSemanticColorValue(accent.dark.default, accent.light.default, includeLight)},
            hover: ${formatSemanticColorValue(accent.dark.hover, accent.light.hover, includeLight)},
            subtle: ${formatSemanticColorValue(accent.dark.subtle, accent.light.subtle, includeLight)},
            fg: ${formatSemanticColorValue(accent.dark.fg, accent.light.fg, includeLight)},
          },
        },
      },
    },
  },
});
`;
}

export function exportCssVariables(config: ThemeBuilderConfig): string {
  const pkg = config.packageName.trim() || '@forgekit/ui';
  const fullCss = buildThemeOverrideCss(config, 'global');
  const cssBody = config.includeLightTheme ? fullCss : fullCss.split('\n\n[data-theme="light"]')[0];
  const contractHeader = config.enforceZeroInlineStyles
    ? ' · Zero inline style contract enabled'
    : '';
  return `/* ${pkg} — Generated CSS Custom Properties${contractHeader} */\n${cssBody}\n`;
}

export function exportDtcgJson(config: ThemeBuilderConfig): string {
  const { neutral, accent, radius, typography } = resolveThemeTokens(config);
  const pkg = config.packageName.trim() || '@forgekit/ui';
  const obsidianColors = {
    bg: {
      canvas: { $type: 'color', $value: neutral.dark.canvas },
      panel: { $type: 'color', $value: neutral.dark.panel },
      subtle: { $type: 'color', $value: neutral.dark.subtle },
      muted: { $type: 'color', $value: neutral.dark.muted },
    },
    fg: {
      strong: { $type: 'color', $value: neutral.dark.fgStrong },
      default: { $type: 'color', $value: neutral.dark.fgDefault },
      muted: { $type: 'color', $value: neutral.dark.fgMuted },
      subtle: { $type: 'color', $value: neutral.dark.fgSubtle },
    },
    border: {
      subtle: { $type: 'color', $value: neutral.dark.borderSubtle },
      default: { $type: 'color', $value: neutral.dark.borderDefault },
      strong: { $type: 'color', $value: neutral.dark.borderStrong },
    },
    accent: {
      default: { $type: 'color', $value: accent.dark.default },
      hover: { $type: 'color', $value: accent.dark.hover },
      subtle: { $type: 'color', $value: accent.dark.subtle },
      fg: { $type: 'color', $value: accent.dark.fg },
    },
  };
  const lightColors = {
    bg: {
      canvas: { $type: 'color', $value: neutral.light.canvas },
      panel: { $type: 'color', $value: neutral.light.panel },
      subtle: { $type: 'color', $value: neutral.light.subtle },
      muted: { $type: 'color', $value: neutral.light.muted },
    },
    fg: {
      strong: { $type: 'color', $value: neutral.light.fgStrong },
      default: { $type: 'color', $value: neutral.light.fgDefault },
      muted: { $type: 'color', $value: neutral.light.fgMuted },
      subtle: { $type: 'color', $value: neutral.light.fgSubtle },
    },
    border: {
      subtle: { $type: 'color', $value: neutral.light.borderSubtle },
      default: { $type: 'color', $value: neutral.light.borderDefault },
      strong: { $type: 'color', $value: neutral.light.borderStrong },
    },
    accent: {
      default: { $type: 'color', $value: accent.light.default },
      hover: { $type: 'color', $value: accent.light.hover },
      subtle: { $type: 'color', $value: accent.light.subtle },
      fg: { $type: 'color', $value: accent.light.fg },
    },
  };
  const dtcg = {
    $schema: 'https://design-tokens.github.io/community-group/format/',
    forgekit: {
      meta: {
        packageName: pkg,
        neutral: neutral.id,
        accent: config.accent,
        radius: radius.id,
        typography: typography.id,
        includeLightTheme: config.includeLightTheme,
        enforceZeroInlineStyles: config.enforceZeroInlineStyles,
      },
      color: config.includeLightTheme
        ? { obsidian: obsidianColors, light: lightColors }
        : { obsidian: obsidianColors },
      radius: {
        xs: { $type: 'dimension', $value: radius.values.xs },
        sm: { $type: 'dimension', $value: radius.values.sm },
        md: { $type: 'dimension', $value: radius.values.md },
        lg: { $type: 'dimension', $value: radius.values.lg },
      },
      fontFamily: {
        display: { $type: 'fontFamily', $value: typography.display },
        sans: { $type: 'fontFamily', $value: typography.sans },
        mono: { $type: 'fontFamily', $value: typography.mono },
      },
    },
  };
  return `${JSON.stringify(dtcg, null, 2)}\n`;
}
