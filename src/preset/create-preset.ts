import { definePreset } from "@pandacss/dev"
import { DEFAULT_THEME_CONFIG, resolveThemeTokens } from "../shared/theme/theme-presets"
import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  TypographyPresetId,
} from "../shared/types/design-system"

export interface ForgekitPresetOptions {
  /** Preset name reported to Panda CSS. Defaults to `forgekit-${neutral}-${accent}`. */
  name?: string
  /** Neutral surface and foreground ramp. Defaults to `"obsidian"`. */
  neutral?: NeutralPresetId
  /** Primary accent palette. Defaults to `"emerald"`. */
  accent?: AccentPresetId
  /** Hex value used when `accent` is `"custom"`. Defaults to `"#10B981"`. */
  customAccentHex?: string
  /** Border radius token scale. Defaults to `"md"`. */
  radius?: RadiusScaleId
  /** Font family pairing for display, heading, sans, and mono tokens. Defaults to `"obsidian"`. */
  typography?: TypographyPresetId
  /** Emit `[data-theme="light"]` / `.light` semantic token overrides. Defaults to `true`. */
  includeLightTheme?: boolean
}

function semanticColor(dark: string, light: string, includeLightTheme: boolean) {
  if (!includeLightTheme) {
    return { value: dark }
  }
  return { value: { base: dark, _light: light } }
}

export function createForgekitPreset(options: ForgekitPresetOptions = {}) {
  const neutralId = options.neutral ?? DEFAULT_THEME_CONFIG.neutral
  const accentId = options.accent ?? DEFAULT_THEME_CONFIG.accent
  const customAccentHex = options.customAccentHex ?? DEFAULT_THEME_CONFIG.customAccentHex
  const radiusId = options.radius ?? DEFAULT_THEME_CONFIG.radius
  const typographyId = options.typography ?? DEFAULT_THEME_CONFIG.typography
  const includeLightTheme = options.includeLightTheme ?? DEFAULT_THEME_CONFIG.includeLightTheme

  const { neutral, accent, radius, typography } = resolveThemeTokens({
    ...DEFAULT_THEME_CONFIG,
    neutral: neutralId,
    accent: accentId,
    customAccentHex,
    radius: radiusId,
    typography: typographyId,
    includeLightTheme,
  })

  const presetName =
    options.name ??
    (neutralId === "obsidian" && accentId === "emerald"
      ? "forgekit-ui"
      : `forgekit-${neutralId}-${accentId}`)

  return definePreset({
    name: presetName,
    conditions: {
      extend: includeLightTheme
        ? {
            light: '[data-theme="light"] &, .light &',
            dark: '[data-theme="obsidian"] &, .dark &',
          }
        : {
            dark: '[data-theme="obsidian"] &, .dark &',
          },
    },
    theme: {
      extend: {
        breakpoints: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1536px",
        },
        tokens: {
          colors: {
            obsidian: {
              950: { value: "#090C10" },
              900: { value: "#11161D" },
              850: { value: "#161D26" },
              800: { value: "#1C2430" },
              700: { value: "#222B36" },
              600: { value: "#303C4B" },
              500: { value: "#738190" },
              400: { value: "#8B949E" },
              300: { value: "#9CA7B5" },
              200: { value: "#C9D1D9" },
              100: { value: "#E6EDF3" },
              50: { value: "#F0F6FC" },
            },
            alabaster: {
              0: { value: "#FFFFFF" },
              50: { value: "#F8FAFC" },
              100: { value: "#F1F5F9" },
              200: { value: "#E2E8F0" },
              300: { value: "#CBD5E1" },
              400: { value: "#94A3B8" },
              600: { value: "#475569" },
              700: { value: "#334155" },
              900: { value: "#0F172A" },
              950: { value: "#090C10" },
            },
            emerald: {
              400: { value: "#34D399" },
              500: { value: "#10B981" },
              600: { value: "#059669" },
              700: { value: "#047857" },
              800: { value: "#065F46" },
              950: { value: "#06130E" },
            },
            amber: {
              400: { value: "#F59E0B" },
              500: { value: "#D97706" },
              700: { value: "#B45309" },
              800: { value: "#92400E" },
            },
            crimson: {
              400: { value: "#F87171" },
              500: { value: "#DC2626" },
              700: { value: "#B91C1C" },
              800: { value: "#991B1B" },
            },
            sky: {
              300: { value: "#93C5FD" },
              700: { value: "#1D4ED8" },
            },
          },
          fonts: {
            display: { value: typography.display },
            heading: { value: typography.display },
            sans: { value: typography.sans },
            mono: { value: typography.mono },
          },
          radii: {
            xs: { value: radius.values.xs },
            sm: { value: radius.values.sm },
            md: { value: radius.values.md },
            lg: { value: radius.values.lg },
            full: { value: "9999px" },
          },
          spacing: {
            0: { value: "0rem" },
            0.5: { value: "0.125rem" },
            1: { value: "0.25rem" },
            1.5: { value: "0.375rem" },
            2: { value: "0.5rem" },
            2.5: { value: "0.625rem" },
            3: { value: "0.75rem" },
            3.5: { value: "0.875rem" },
            4: { value: "1rem" },
            5: { value: "1.25rem" },
            6: { value: "1.5rem" },
            7: { value: "1.75rem" },
            8: { value: "2rem" },
            9: { value: "2.25rem" },
            10: { value: "2.5rem" },
            12: { value: "3rem" },
            14: { value: "3.5rem" },
            16: { value: "4rem" },
            20: { value: "5rem" },
            24: { value: "6rem" },
            32: { value: "8rem" },
            64: { value: "16rem" },
          },
          sizes: {
            1: { value: "0.25rem" },
            1.5: { value: "0.375rem" },
            2: { value: "0.5rem" },
            3: { value: "0.75rem" },
            3.5: { value: "0.875rem" },
            4: { value: "1rem" },
            5: { value: "1.25rem" },
            6: { value: "1.5rem" },
            7: { value: "1.75rem" },
            8: { value: "2rem" },
            9: { value: "2.25rem" },
            10: { value: "2.5rem" },
            12: { value: "3rem" },
            14: { value: "3.5rem" },
            16: { value: "4rem" },
            20: { value: "5rem" },
            32: { value: "8rem" },
            64: { value: "16rem" },
            xs: { value: "20rem" },
            sm: { value: "24rem" },
            md: { value: "28rem" },
            lg: { value: "32rem" },
            xl: { value: "36rem" },
            "2xl": { value: "42rem" },
            "5xl": { value: "64rem" },
            "6xl": { value: "72rem" },
            "7xl": { value: "80rem" },
            full: { value: "100%" },
          },
          fontSizes: {
            "2xs": { value: "0.6875rem" },
            xs: { value: "0.75rem" },
            sm: { value: "0.875rem" },
            md: { value: "1rem" },
            lg: { value: "1.125rem" },
            xl: { value: "1.25rem" },
            "2xl": { value: "1.5rem" },
            "3xl": { value: "1.875rem" },
          },
        },
        semanticTokens: {
          colors: {
            bg: {
              canvas: semanticColor(neutral.dark.canvas, neutral.light.canvas, includeLightTheme),
              panel: semanticColor(neutral.dark.panel, neutral.light.panel, includeLightTheme),
              subtle: semanticColor(neutral.dark.subtle, neutral.light.subtle, includeLightTheme),
              muted: semanticColor(neutral.dark.muted, neutral.light.muted, includeLightTheme),
              backdrop: semanticColor(
                "rgba(9, 12, 16, 0.78)",
                "rgba(15, 23, 42, 0.48)",
                includeLightTheme,
              ),
            },
            fg: {
              default: semanticColor(
                neutral.dark.fgDefault,
                neutral.light.fgDefault,
                includeLightTheme,
              ),
              strong: semanticColor(
                neutral.dark.fgStrong,
                neutral.light.fgStrong,
                includeLightTheme,
              ),
              muted: semanticColor(neutral.dark.fgMuted, neutral.light.fgMuted, includeLightTheme),
              subtle: semanticColor(
                neutral.dark.fgSubtle,
                neutral.light.fgSubtle,
                includeLightTheme,
              ),
            },
            border: {
              subtle: semanticColor(
                neutral.dark.borderSubtle,
                neutral.light.borderSubtle,
                includeLightTheme,
              ),
              default: semanticColor(
                neutral.dark.borderDefault,
                neutral.light.borderDefault,
                includeLightTheme,
              ),
              strong: semanticColor(
                neutral.dark.borderStrong,
                neutral.light.borderStrong,
                includeLightTheme,
              ),
            },
            accent: {
              default: semanticColor(accent.dark.default, accent.light.default, includeLightTheme),
              hover: semanticColor(accent.dark.hover, accent.light.hover, includeLightTheme),
              subtle: semanticColor(accent.dark.subtle, accent.light.subtle, includeLightTheme),
              fg: semanticColor(accent.dark.fg, accent.light.fg, includeLightTheme),
            },
            status: {
              warning: semanticColor("{colors.amber.500}", "{colors.amber.700}", includeLightTheme),
              danger: semanticColor(
                "{colors.crimson.500}",
                "{colors.crimson.700}",
                includeLightTheme,
              ),
              emerald: {
                bg: semanticColor(
                  "rgba(16, 185, 129, 0.14)",
                  "rgba(4, 120, 87, 0.10)",
                  includeLightTheme,
                ),
                fg: semanticColor(
                  "{colors.emerald.400}",
                  "{colors.emerald.700}",
                  includeLightTheme,
                ),
                border: semanticColor(
                  "rgba(16, 185, 129, 0.35)",
                  "rgba(4, 120, 87, 0.30)",
                  includeLightTheme,
                ),
              },
              amber: {
                bg: semanticColor(
                  "rgba(245, 158, 11, 0.14)",
                  "rgba(180, 83, 9, 0.10)",
                  includeLightTheme,
                ),
                fg: semanticColor("{colors.amber.400}", "{colors.amber.800}", includeLightTheme),
                border: semanticColor(
                  "rgba(245, 158, 11, 0.35)",
                  "rgba(180, 83, 9, 0.30)",
                  includeLightTheme,
                ),
              },
              crimson: {
                bg: semanticColor(
                  "rgba(239, 68, 68, 0.14)",
                  "rgba(185, 28, 28, 0.10)",
                  includeLightTheme,
                ),
                fg: semanticColor(
                  "{colors.crimson.400}",
                  "{colors.crimson.700}",
                  includeLightTheme,
                ),
                border: semanticColor(
                  "rgba(239, 68, 68, 0.35)",
                  "rgba(185, 28, 28, 0.30)",
                  includeLightTheme,
                ),
              },
            },
            warning: {
              default: semanticColor("{colors.amber.500}", "{colors.amber.700}", includeLightTheme),
              fg: semanticColor("{colors.amber.400}", "{colors.amber.800}", includeLightTheme),
            },
            danger: {
              default: semanticColor(
                "{colors.crimson.500}",
                "{colors.crimson.700}",
                includeLightTheme,
              ),
              fg: semanticColor("{colors.crimson.400}", "{colors.crimson.800}", includeLightTheme),
            },
            info: {
              fg: semanticColor("{colors.sky.300}", "{colors.sky.700}", includeLightTheme),
            },
          },
          shadows: {
            elevated: semanticColor(
              "0 10px 28px -6px rgba(0, 0, 0, 0.55)",
              "0 10px 28px -6px rgba(15, 23, 42, 0.14)",
              includeLightTheme,
            ),
          },
        },
        keyframes: {
          spin: {
            from: { transform: "rotate(0deg)" },
            to: { transform: "rotate(360deg)" },
          },
          shimmer: {
            "0%": { opacity: "0.45" },
            "50%": { opacity: "0.85" },
            "100%": { opacity: "0.45" },
          },
          overlayFadeIn: {
            from: { opacity: "0" },
            to: { opacity: "1" },
          },
          overlayFadeOut: {
            from: { opacity: "1" },
            to: { opacity: "0" },
          },
          drawerSlideInRight: {
            from: { transform: "translate3d(100%, 0, 0)" },
            to: { transform: "translate3d(0, 0, 0)" },
          },
          drawerSlideOutRight: {
            from: { transform: "translate3d(0, 0, 0)" },
            to: { transform: "translate3d(100%, 0, 0)" },
          },
          drawerSlideInLeft: {
            from: { transform: "translate3d(-100%, 0, 0)" },
            to: { transform: "translate3d(0, 0, 0)" },
          },
          drawerSlideOutLeft: {
            from: { transform: "translate3d(0, 0, 0)" },
            to: { transform: "translate3d(-100%, 0, 0)" },
          },
          drawerSlideInTop: {
            from: { transform: "translate3d(0, -100%, 0)" },
            to: { transform: "translate3d(0, 0, 0)" },
          },
          drawerSlideOutTop: {
            from: { transform: "translate3d(0, 0, 0)" },
            to: { transform: "translate3d(0, -100%, 0)" },
          },
          drawerSlideInBottom: {
            from: { transform: "translate3d(0, 100%, 0)" },
            to: { transform: "translate3d(0, 0, 0)" },
          },
          drawerSlideOutBottom: {
            from: { transform: "translate3d(0, 0, 0)" },
            to: { transform: "translate3d(0, 100%, 0)" },
          },
          dialogPopIn: {
            from: { opacity: "0", transform: "scale(0.96)" },
            to: { opacity: "1", transform: "scale(1)" },
          },
          dialogPopOut: {
            from: { opacity: "1", transform: "scale(1)" },
            to: { opacity: "0", transform: "scale(0.96)" },
          },
          collapseDown: {
            from: { opacity: "0", height: "0" },
            to: { opacity: "1", height: "var(--height)" },
          },
          collapseUp: {
            from: { opacity: "1", height: "var(--height)" },
            to: { opacity: "0", height: "0" },
          },
          statusPulse: {
            "0%": { transform: "scale(1)", opacity: "0.75" },
            "75%": { transform: "scale(2)", opacity: "0" },
            "100%": { transform: "scale(2)", opacity: "0" },
          },
          marqueeX: {
            from: { transform: "translateX(0%)" },
            to: { transform: "translateX(var(--marquee-translate, -100%))" },
          },
          swapIn: {
            from: { opacity: "0", transform: "scale(0.8) rotate(-25deg)" },
            to: { opacity: "1", transform: "scale(1) rotate(0deg)" },
          },
        },
      },
    },
  })
}
