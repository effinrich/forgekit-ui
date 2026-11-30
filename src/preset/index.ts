import { definePreset } from "@pandacss/dev";

export const obsidianPreset = definePreset({
  name: "forgekit-ui",
  conditions: {
    extend: {
      light: '[data-theme="light"] &, .light &',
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
            500: { value: "#526071" },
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
          display: { value: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" },
          heading: { value: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" },
          sans: { value: "'Public Sans', ui-sans-serif, system-ui, sans-serif" },
          mono: { value: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace" },
        },
        radii: {
          xs: { value: "2px" },
          sm: { value: "4px" },
          md: { value: "6px" },
          lg: { value: "8px" },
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
            canvas: { value: { base: "{colors.obsidian.950}", _light: "{colors.alabaster.50}" } },
            panel: { value: { base: "{colors.obsidian.900}", _light: "{colors.alabaster.0}" } },
            subtle: { value: { base: "{colors.obsidian.850}", _light: "{colors.alabaster.100}" } },
            muted: { value: { base: "{colors.obsidian.800}", _light: "{colors.alabaster.200}" } },
            backdrop: {
              value: { base: "rgba(9, 12, 16, 0.78)", _light: "rgba(15, 23, 42, 0.48)" },
            },
          },
          fg: {
            default: { value: { base: "{colors.obsidian.100}", _light: "{colors.alabaster.900}" } },
            strong: { value: { base: "{colors.obsidian.50}", _light: "{colors.alabaster.950}" } },
            muted: { value: { base: "{colors.obsidian.400}", _light: "{colors.alabaster.700}" } },
            subtle: { value: { base: "{colors.obsidian.500}", _light: "{colors.alabaster.600}" } },
          },
          border: {
            subtle: { value: { base: "{colors.obsidian.800}", _light: "{colors.alabaster.200}" } },
            default: { value: { base: "{colors.obsidian.700}", _light: "{colors.alabaster.300}" } },
            strong: { value: { base: "{colors.obsidian.600}", _light: "{colors.alabaster.400}" } },
          },
          accent: {
            default: { value: { base: "{colors.emerald.500}", _light: "{colors.emerald.700}" } },
            hover: { value: { base: "{colors.emerald.400}", _light: "{colors.emerald.800}" } },
            subtle: {
              value: { base: "rgba(16, 185, 129, 0.14)", _light: "rgba(4, 120, 87, 0.10)" },
            },
            fg: { value: { base: "{colors.emerald.950}", _light: "{colors.alabaster.0}" } },
          },
          status: {
            warning: { value: { base: "{colors.amber.500}", _light: "{colors.amber.700}" } },
            danger: { value: { base: "{colors.crimson.500}", _light: "{colors.crimson.700}" } },
            emerald: {
              bg: { value: { base: "rgba(16, 185, 129, 0.14)", _light: "rgba(4, 120, 87, 0.10)" } },
              fg: { value: { base: "{colors.emerald.400}", _light: "{colors.emerald.700}" } },
              border: {
                value: { base: "rgba(16, 185, 129, 0.35)", _light: "rgba(4, 120, 87, 0.30)" },
              },
            },
            amber: {
              bg: { value: { base: "rgba(245, 158, 11, 0.14)", _light: "rgba(180, 83, 9, 0.10)" } },
              fg: { value: { base: "{colors.amber.400}", _light: "{colors.amber.800}" } },
              border: {
                value: { base: "rgba(245, 158, 11, 0.35)", _light: "rgba(180, 83, 9, 0.30)" },
              },
            },
            crimson: {
              bg: { value: { base: "rgba(239, 68, 68, 0.14)", _light: "rgba(185, 28, 28, 0.10)" } },
              fg: { value: { base: "{colors.crimson.400}", _light: "{colors.crimson.700}" } },
              border: {
                value: { base: "rgba(239, 68, 68, 0.35)", _light: "rgba(185, 28, 28, 0.30)" },
              },
            },
          },
          warning: {
            default: { value: { base: "{colors.amber.500}", _light: "{colors.amber.700}" } },
            fg: { value: { base: "{colors.amber.400}", _light: "{colors.amber.800}" } },
          },
          danger: {
            default: { value: { base: "{colors.crimson.500}", _light: "{colors.crimson.700}" } },
            fg: { value: { base: "{colors.crimson.400}", _light: "{colors.crimson.800}" } },
          },
          info: {
            fg: { value: { base: "{colors.sky.300}", _light: "{colors.sky.700}" } },
          },
        },
        shadows: {
          elevated: {
            value: {
              base: "0 10px 28px -6px rgba(0, 0, 0, 0.55)",
              _light: "0 10px 28px -6px rgba(15, 23, 42, 0.14)",
            },
          },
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
});

export const forgekitPreset = obsidianPreset;
