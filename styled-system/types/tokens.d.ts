import type { Registered } from './register';

export type BreakpointToken = Registered<"BreakpointToken", "2xl" | "lg" | "md" | "sm" | "xl">

export type ColorToken = Registered<"ColorToken", "accent.default" | "accent.fg" | "accent.hover" | "accent.subtle" | "alabaster.0" | "alabaster.100" | "alabaster.200" | "alabaster.300" | "alabaster.400" | "alabaster.50" | "alabaster.600" | "alabaster.700" | "alabaster.900" | "alabaster.950" | "amber.400" | "amber.500" | "amber.700" | "amber.800" | "bg.backdrop" | "bg.canvas" | "bg.muted" | "bg.panel" | "bg.subtle" | "border.default" | "border.strong" | "border.subtle" | "colorPalette.0" | "colorPalette.100" | "colorPalette.200" | "colorPalette.300" | "colorPalette.400" | "colorPalette.50" | "colorPalette.500" | "colorPalette.600" | "colorPalette.700" | "colorPalette.800" | "colorPalette.850" | "colorPalette.900" | "colorPalette.950" | "colorPalette.amber.bg" | "colorPalette.amber.border" | "colorPalette.amber.fg" | "colorPalette.backdrop" | "colorPalette.bg" | "colorPalette.border" | "colorPalette.canvas" | "colorPalette.crimson.bg" | "colorPalette.crimson.border" | "colorPalette.crimson.fg" | "colorPalette.danger" | "colorPalette.default" | "colorPalette.emerald.bg" | "colorPalette.emerald.border" | "colorPalette.emerald.fg" | "colorPalette.fg" | "colorPalette.hover" | "colorPalette.muted" | "colorPalette.panel" | "colorPalette.strong" | "colorPalette.subtle" | "colorPalette.warning" | "crimson.400" | "crimson.500" | "crimson.700" | "crimson.800" | "danger.default" | "danger.fg" | "emerald.400" | "emerald.500" | "emerald.600" | "emerald.700" | "emerald.800" | "emerald.950" | "fg.default" | "fg.muted" | "fg.strong" | "fg.subtle" | "info.fg" | "obsidian.100" | "obsidian.200" | "obsidian.300" | "obsidian.400" | "obsidian.50" | "obsidian.500" | "obsidian.600" | "obsidian.700" | "obsidian.800" | "obsidian.850" | "obsidian.900" | "obsidian.950" | "sky.300" | "sky.700" | "status.amber.bg" | "status.amber.border" | "status.amber.fg" | "status.crimson.bg" | "status.crimson.border" | "status.crimson.fg" | "status.danger" | "status.emerald.bg" | "status.emerald.border" | "status.emerald.fg" | "status.warning" | "warning.default" | "warning.fg">

export type FontSizeToken = Registered<"FontSizeToken", "2xl" | "2xs" | "3xl" | "lg" | "md" | "sm" | "xl" | "xs">

export type FontToken = Registered<"FontToken", "display" | "heading" | "mono" | "sans">

export type RadiusToken = Registered<"RadiusToken", "full" | "lg" | "md" | "sm" | "xs">

export type ShadowToken = Registered<"ShadowToken", "elevated">

export type SizeToken = Registered<"SizeToken", "1" | "1.5" | "10" | "12" | "14" | "16" | "2" | "20" | "2xl" | "3" | "3.5" | "32" | "4" | "5" | "5xl" | "6" | "64" | "6xl" | "7" | "7xl" | "8" | "9" | "breakpoint-2xl" | "breakpoint-lg" | "breakpoint-md" | "breakpoint-sm" | "breakpoint-xl" | "full" | "lg" | "md" | "sm" | "xl" | "xs">

export type SpacingToken = Registered<"SpacingToken", "-0.5" | "-1" | "-1.5" | "-10" | "-12" | "-14" | "-16" | "-2" | "-2.5" | "-20" | "-24" | "-3" | "-3.5" | "-32" | "-4" | "-5" | "-6" | "-64" | "-7" | "-8" | "-9" | "0" | "0.5" | "1" | "1.5" | "10" | "12" | "14" | "16" | "2" | "2.5" | "20" | "24" | "3" | "3.5" | "32" | "4" | "5" | "6" | "64" | "7" | "8" | "9">

interface LocalTokens {
  breakpoints: BreakpointToken
  colors: ColorToken
  fontSizes: FontSizeToken
  fonts: FontToken
  radii: RadiusToken
  shadows: ShadowToken
  sizes: SizeToken
  spacing: SpacingToken
}

export interface Tokens extends Registered<"Tokens", LocalTokens> {}

export type Token = Registered<"Token", `breakpoints.${BreakpointToken}` | `colors.${ColorToken}` | `fontSizes.${FontSizeToken}` | `fonts.${FontToken}` | `radii.${RadiusToken}` | `shadows.${ShadowToken}` | `sizes.${SizeToken}` | `spacing.${SpacingToken}`>

export type ColorOpacityModifier = Registered<"ColorOpacityModifier", `${number}`>

export type ColorOpacityToken = Registered<"ColorOpacityToken", `colors.${ColorToken}/${ColorOpacityModifier}`>

export type TokenPath = Token | ColorOpacityToken

export type ColorPalette = Registered<"ColorPalette", "accent" | "alabaster" | "amber" | "bg" | "border" | "crimson" | "danger" | "emerald" | "fg" | "info" | "obsidian" | "sky" | "status" | "status.amber" | "status.crimson" | "status.emerald" | "warning">

export type TokenValue<T extends string> = T extends keyof Tokens ? Tokens[T] : never