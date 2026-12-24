import type { ContrastAuditEntry, ExtractedToken, ModeTokens, SemanticSlot } from "./schema.ts"

export interface RgbaColor {
  r: number
  g: number
  b: number
  a: number
}

export type OklchTuple = [number, number, number]

const NAMED_COLORS: Readonly<Record<string, RgbaColor>> = {
  transparent: { r: 0, g: 0, b: 0, a: 0 },
  black: { r: 0, g: 0, b: 0, a: 1 },
  white: { r: 255, g: 255, b: 255, a: 1 },
  red: { r: 255, g: 0, b: 0, a: 1 },
  green: { r: 0, g: 128, b: 0, a: 1 },
  blue: { r: 0, g: 0, b: 255, a: 1 },
  gray: { r: 128, g: 128, b: 128, a: 1 },
  grey: { r: 128, g: 128, b: 128, a: 1 },
  silver: { r: 192, g: 192, b: 192, a: 1 },
  navy: { r: 0, g: 0, b: 128, a: 1 },
  teal: { r: 0, g: 128, b: 128, a: 1 },
  indigo: { r: 75, g: 0, b: 130, a: 1 },
  purple: { r: 128, g: 0, b: 128, a: 1 },
  orange: { r: 255, g: 165, b: 0, a: 1 },
  yellow: { r: 255, g: 255, b: 0, a: 1 },
  crimson: { r: 220, g: 20, b: 60, a: 1 },
  rebeccapurple: { r: 102, g: 51, b: 153, a: 1 },
  slategray: { r: 112, g: 128, b: 144, a: 1 },
  whitesmoke: { r: 245, g: 245, b: 245, a: 1 }
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(1, value))
}

function clampByte(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(255, Math.round(value)))
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

function parseAlpha(raw: string | undefined): number {
  if (!raw) return 1
  const trimmed = raw.trim()
  if (trimmed.endsWith("%")) {
    const num = Number.parseFloat(trimmed.slice(0, -1))
    return Number.isFinite(num) ? clamp01(num / 100) : 1
  }
  const num = Number.parseFloat(trimmed)
  return Number.isFinite(num) ? clamp01(num) : 1
}

function parseAngleDegrees(raw: string): number {
  const trimmed = raw.trim().toLowerCase()
  if (trimmed === "none") return 0
  if (trimmed.endsWith("grad")) {
    return Number.parseFloat(trimmed.slice(0, -4)) * 0.9
  }
  if (trimmed.endsWith("rad")) {
    return (Number.parseFloat(trimmed.slice(0, -3)) * 180) / Math.PI
  }
  if (trimmed.endsWith("turn")) {
    return Number.parseFloat(trimmed.slice(0, -4)) * 360
  }
  if (trimmed.endsWith("deg")) {
    return Number.parseFloat(trimmed.slice(0, -3))
  }
  return Number.parseFloat(trimmed)
}

function parseChannel255(raw: string): number | null {
  const trimmed = raw.trim()
  if (trimmed === "none") return 0
  if (trimmed.endsWith("%")) {
    const pct = Number.parseFloat(trimmed.slice(0, -1))
    return Number.isFinite(pct) ? clampByte((pct / 100) * 255) : null
  }
  const num = Number.parseFloat(trimmed)
  return Number.isFinite(num) ? clampByte(num) : null
}

function parseUnitNumber(raw: string, percentScale = 1): number | null {
  const trimmed = raw.trim()
  if (trimmed === "none") return 0
  if (trimmed.endsWith("%")) {
    const pct = Number.parseFloat(trimmed.slice(0, -1))
    return Number.isFinite(pct) ? (pct / 100) * percentScale : null
  }
  const num = Number.parseFloat(trimmed)
  return Number.isFinite(num) ? num : null
}

function splitCssArgs(body: string): { channels: string[]; alpha?: string } {
  const slashIdx = body.indexOf("/")
  const left = slashIdx === -1 ? body : body.slice(0, slashIdx)
  const alpha = slashIdx === -1 ? undefined : body.slice(slashIdx + 1).trim()
  if (left.includes(",")) {
    const parts = left
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.length === 4 && !alpha) {
      return { channels: parts.slice(0, 3), alpha: parts[3] }
    }
    return { channels: parts, alpha }
  }
  const parts = left.trim().split(/\s+/).filter(Boolean)
  return { channels: parts, alpha }
}

function srgbToLinear(c01: number): number {
  const sign = c01 < 0 ? -1 : 1
  const abs = Math.abs(c01)
  return abs <= 0.04045 ? c01 / 12.92 : sign * ((abs + 0.055) / 1.055) ** 2.4
}

function linearToSrgb(c: number): number {
  const sign = c < 0 ? -1 : 1
  const abs = Math.abs(c)
  const out = abs <= 0.0031308 ? 12.92 * c : sign * (1.055 * abs ** (1 / 2.4) - 0.055)
  return clamp01(out)
}

function hslToRgb(hDeg: number, s01: number, l01: number): [number, number, number] {
  const h = ((hDeg % 360) + 360) % 360
  const c = (1 - Math.abs(2 * l01 - 1)) * s01
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l01 - c / 2
  let r1 = 0
  let g1 = 0
  let b1 = 0
  if (h < 60) [r1, g1, b1] = [c, x, 0]
  else if (h < 120) [r1, g1, b1] = [x, c, 0]
  else if (h < 180) [r1, g1, b1] = [0, c, x]
  else if (h < 240) [r1, g1, b1] = [0, x, c]
  else if (h < 300) [r1, g1, b1] = [x, 0, c]
  else [r1, g1, b1] = [c, 0, x]
  return [clampByte((r1 + m) * 255), clampByte((g1 + m) * 255), clampByte((b1 + m) * 255)]
}

export function oklchToRgb(l: number, c: number, hDeg: number): [number, number, number] {
  const hRad = (hDeg * Math.PI) / 180
  const a = c * Math.cos(hRad)
  const b = c * Math.sin(hRad)
  return oklabToRgb(l, a, b)
}

function oklabToRgb(l: number, a: number, b: number): [number, number, number] {
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b
  const s_ = l - 0.0894841775 * a - 1.291485548 * b

  const l3 = l_ * l_ * l_
  const m3 = m_ * m_ * m_
  const s3 = s_ * s_ * s_

  const rLin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
  const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
  const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3

  return [
    clampByte(linearToSrgb(rLin) * 255),
    clampByte(linearToSrgb(gLin) * 255),
    clampByte(linearToSrgb(bLin) * 255)
  ]
}

export function rgbToOklch(r: number, g: number, b: number): OklchTuple {
  const rLin = srgbToLinear(clamp01(r / 255))
  const gLin = srgbToLinear(clamp01(g / 255))
  const bLin = srgbToLinear(clamp01(b / 255))

  const l = Math.cbrt(0.4122214708 * rLin + 0.5363325363 * gLin + 0.0514459929 * bLin)
  const m = Math.cbrt(0.2119034982 * rLin + 0.6806995451 * gLin + 0.1073969566 * bLin)
  const s = Math.cbrt(0.0883024619 * rLin + 0.2817188376 * gLin + 0.6299787005 * bLin)

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bCh = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s

  const C = Math.hypot(a, bCh)
  let H = (Math.atan2(bCh, a) * 180) / Math.PI
  if (H < 0) H += 360
  if (C < 0.0001) H = 0

  return [roundTo(clamp01(L), 4), roundTo(Math.max(0, C), 4), roundTo(H, 2)]
}

function labToRgb(L: number, a: number, b: number): [number, number, number] {
  // CIE Lab (D50) -> XYZ D50 -> XYZ D65 -> linear sRGB
  const fy = (L + 16) / 116
  const fx = a / 500 + fy
  const fz = fy - b / 200
  const epsilon = 216 / 24389
  const kappa = 24389 / 27

  const xr = fx ** 3 > epsilon ? fx ** 3 : (116 * fx - 16) / kappa
  const yr = L > kappa * epsilon ? ((L + 16) / 116) ** 3 : L / kappa
  const zr = fz ** 3 > epsilon ? fz ** 3 : (116 * fz - 16) / kappa

  // D50 reference white
  const X50 = xr * 0.96422
  const Y50 = yr * 1.0
  const Z50 = zr * 0.82521

  // Bradford D50 -> D65
  const X65 = 0.9555766 * X50 - 0.0230393 * Y50 + 0.0631636 * Z50
  const Y65 = -0.0282895 * X50 + 1.0099416 * Y50 + 0.0210077 * Z50
  const Z65 = 0.0122982 * X50 - 0.020483 * Y50 + 1.3299098 * Z50

  const rLin = 3.2404542 * X65 - 1.5371385 * Y65 - 0.4985314 * Z65
  const gLin = -0.969266 * X65 + 1.8760108 * Y65 + 0.041556 * Z65
  const bLin = 0.0556434 * X65 - 0.2040259 * Y65 + 1.0572252 * Z65

  return [
    clampByte(linearToSrgb(rLin) * 255),
    clampByte(linearToSrgb(gLin) * 255),
    clampByte(linearToSrgb(bLin) * 255)
  ]
}

function displayP3ToSrgb(r: number, g: number, b: number): [number, number, number] {
  const rLin = srgbToLinear(r)
  const gLin = srgbToLinear(g)
  const bLin = srgbToLinear(b)

  const srLin = 1.2249401 * rLin - 0.2249402 * gLin
  const sgLin = -0.0420569 * rLin + 1.0420571 * gLin
  const sbLin = -0.0196376 * rLin - 0.0786361 * gLin + 1.0982736 * bLin

  return [
    clampByte(linearToSrgb(srLin) * 255),
    clampByte(linearToSrgb(sgLin) * 255),
    clampByte(linearToSrgb(sbLin) * 255)
  ]
}

export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [clampByte(r), clampByte(g), clampByte(b)]
      .map((channel) => channel.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  )
}

export function parseCssColor(raw: string | undefined | null): RgbaColor | null {
  if (!raw) return null
  const input = raw.trim().toLowerCase()
  if (!input || input === "none" || input === "inherit" || input === "initial" || input === "unset") {
    return null
  }

  const named = NAMED_COLORS[input]
  if (named) {
    return { ...named }
  }

  if (input.startsWith("#")) {
    const hex = input.slice(1)
    if (/^[0-9a-f]{3}$/.test(hex)) {
      return {
        r: Number.parseInt(hex[0] + hex[0], 16),
        g: Number.parseInt(hex[1] + hex[1], 16),
        b: Number.parseInt(hex[2] + hex[2], 16),
        a: 1
      }
    }
    if (/^[0-9a-f]{4}$/.test(hex)) {
      return {
        r: Number.parseInt(hex[0] + hex[0], 16),
        g: Number.parseInt(hex[1] + hex[1], 16),
        b: Number.parseInt(hex[2] + hex[2], 16),
        a: Number.parseInt(hex[3] + hex[3], 16) / 255
      }
    }
    if (/^[0-9a-f]{6}$/.test(hex)) {
      return {
        r: Number.parseInt(hex.slice(0, 2), 16),
        g: Number.parseInt(hex.slice(2, 4), 16),
        b: Number.parseInt(hex.slice(4, 6), 16),
        a: 1
      }
    }
    if (/^[0-9a-f]{8}$/.test(hex)) {
      return {
        r: Number.parseInt(hex.slice(0, 2), 16),
        g: Number.parseInt(hex.slice(2, 4), 16),
        b: Number.parseInt(hex.slice(4, 6), 16),
        a: Number.parseInt(hex.slice(6, 8), 16) / 255
      }
    }
    return null
  }

  const fnMatch = /^([a-z-]+)\(([^()]+)\)$/.exec(input)
  if (!fnMatch) return null
  const fnName = fnMatch[1]
  const body = fnMatch[2]

  if (fnName === "rgb" || fnName === "rgba") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 3) return null
    const r = parseChannel255(channels[0])
    const g = parseChannel255(channels[1])
    const b = parseChannel255(channels[2])
    if (r === null || g === null || b === null) return null
    return { r, g, b, a: parseAlpha(alpha) }
  }

  if (fnName === "hsl" || fnName === "hsla") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 3) return null
    const h = parseAngleDegrees(channels[0])
    const s = parseUnitNumber(channels[1], 1)
    const l = parseUnitNumber(channels[2], 1)
    if (!Number.isFinite(h) || s === null || l === null) return null
    const s01 = channels[1].endsWith("%") ? clamp01(s) : clamp01(s / 100)
    const l01 = channels[2].endsWith("%") ? clamp01(l) : clamp01(l / 100)
    const [r, g, b] = hslToRgb(h, s01, l01)
    return { r, g, b, a: parseAlpha(alpha) }
  }

  if (fnName === "oklch") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 3) return null
    const l = parseUnitNumber(channels[0], 1)
    const c = parseUnitNumber(channels[1], 0.4)
    const h = parseAngleDegrees(channels[2])
    if (l === null || c === null || !Number.isFinite(h)) return null
    const [r, g, b] = oklchToRgb(clamp01(l), Math.max(0, c), h)
    return { r, g, b, a: parseAlpha(alpha) }
  }

  if (fnName === "oklab") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 3) return null
    const l = parseUnitNumber(channels[0], 1)
    const aCh = parseUnitNumber(channels[1], 0.4)
    const bCh = parseUnitNumber(channels[2], 0.4)
    if (l === null || aCh === null || bCh === null) return null
    const [r, g, b] = oklabToRgb(clamp01(l), aCh, bCh)
    return { r, g, b, a: parseAlpha(alpha) }
  }

  if (fnName === "lab") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 3) return null
    const l = parseUnitNumber(channels[0], 100)
    const aCh = parseUnitNumber(channels[1], 125)
    const bCh = parseUnitNumber(channels[2], 125)
    if (l === null || aCh === null || bCh === null) return null
    const [r, g, b] = labToRgb(l, aCh, bCh)
    return { r, g, b, a: parseAlpha(alpha) }
  }

  if (fnName === "color") {
    const { channels, alpha } = splitCssArgs(body)
    if (channels.length < 4) return null
    const space = channels[0]
    const c1 = parseUnitNumber(channels[1], 1)
    const c2 = parseUnitNumber(channels[2], 1)
    const c3 = parseUnitNumber(channels[3], 1)
    if (c1 === null || c2 === null || c3 === null) return null
    if (space === "srgb") {
      return {
        r: clampByte(clamp01(c1) * 255),
        g: clampByte(clamp01(c2) * 255),
        b: clampByte(clamp01(c3) * 255),
        a: parseAlpha(alpha)
      }
    }
    if (space === "srgb-linear") {
      return {
        r: clampByte(linearToSrgb(c1) * 255),
        g: clampByte(linearToSrgb(c2) * 255),
        b: clampByte(linearToSrgb(c3) * 255),
        a: parseAlpha(alpha)
      }
    }
    if (space === "display-p3") {
      const [r, g, b] = displayP3ToSrgb(c1, c2, c3)
      return { r, g, b, a: parseAlpha(alpha) }
    }
  }

  return null
}

export function normalizeHex(raw: string): string | null {
  const parsed = parseCssColor(raw)
  if (!parsed || parsed.a <= 0.01) return null
  return rgbToHex(parsed.r, parsed.g, parsed.b)
}

export function compositeOver(fg: RgbaColor, bgHex: string): string {
  const bg = parseCssColor(bgHex) ?? { r: 9, g: 12, b: 16, a: 1 }
  const a = clamp01(fg.a)
  const r = fg.r * a + bg.r * (1 - a)
  const g = fg.g * a + bg.g * (1 - a)
  const b = fg.b * a + bg.b * (1 - a)
  return rgbToHex(r, g, b)
}

export function relativeLuminanceFromHex(hex: string): number {
  const parsed = parseCssColor(hex)
  if (!parsed) return 0
  const r = srgbToLinear(parsed.r / 255)
  const g = srgbToLinear(parsed.g / 255)
  const b = srgbToLinear(parsed.b / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminanceFromHex(hexA)
  const l2 = relativeLuminanceFromHex(hexB)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return roundTo((lighter + 0.05) / (darker + 0.05), 2)
}

export function hexToOklch(hex: string): OklchTuple {
  const parsed = parseCssColor(hex)
  if (!parsed) return [0, 0, 0]
  return rgbToOklch(parsed.r, parsed.g, parsed.b)
}

export function repairContrast(
  fgHex: string,
  bgHex: string,
  minRatio: number
): { hex: string; repaired: boolean; ratio: number } {
  const initialRatio = contrastRatio(fgHex, bgHex)
  if (initialRatio >= minRatio) {
    return { hex: fgHex.toUpperCase(), repaired: false, ratio: initialRatio }
  }

  const bgLum = relativeLuminanceFromHex(bgHex)
  const [fgL, fgC, fgH] = hexToOklch(fgHex)
  // Prefer moving toward higher contrast pole (lighter on dark bg, darker on light bg).
  const goLighter = bgLum < 0.35

  let bestHex = fgHex.toUpperCase()
  let bestRatio = initialRatio

  for (let step = 1; step <= 48; step += 1) {
    const t = step / 48
    const candidateL = goLighter ? fgL + (0.99 - fgL) * t : fgL * (1 - t)
    const candidateC = fgC * (1 - t * 0.35)
    const [r, g, b] = oklchToRgb(clamp01(candidateL), Math.max(0, candidateC), fgH)
    const candidateHex = rgbToHex(r, g, b)
    const ratio = contrastRatio(candidateHex, bgHex)
    if (ratio > bestRatio) {
      bestHex = candidateHex
      bestRatio = ratio
    }
    if (ratio >= minRatio) {
      return { hex: candidateHex, repaired: true, ratio }
    }
  }

  // Fallback to pure white or near-black if chromatic shift could not reach target.
  const whiteRatio = contrastRatio("#FFFFFF", bgHex)
  const blackRatio = contrastRatio("#090C10", bgHex)
  if (whiteRatio >= blackRatio && whiteRatio > bestRatio) {
    return { hex: "#FFFFFF", repaired: true, ratio: whiteRatio }
  }
  if (blackRatio > bestRatio) {
    return { hex: "#090C10", repaired: true, ratio: blackRatio }
  }
  return { hex: bestHex, repaired: bestHex !== fgHex.toUpperCase(), ratio: bestRatio }
}

export function shiftLightness(hex: string, deltaL: number, chromaScale = 1): string {
  const [l, c, h] = hexToOklch(hex)
  const [r, g, b] = oklchToRgb(clamp01(l + deltaL), Math.max(0, c * chromaScale), h)
  return rgbToHex(r, g, b)
}

export function makeToken(
  slot: SemanticSlot,
  hex: string,
  options?: {
    sourceVar?: string
    selector?: string
    pseudoState?: "default" | "hover" | "focus-visible"
    confidence?: number
    wcagRepaired?: boolean
    cssValue?: string
  }
): ExtractedToken {
  const upper = hex.toUpperCase()
  return {
    slot,
    resolvedHex: upper,
    ...(options?.cssValue ? { cssValue: options.cssValue } : {}),
    oklch: hexToOklch(upper),
    ...(options?.sourceVar ? { sourceVar: options.sourceVar } : {}),
    ...(options?.selector ? { selector: options.selector } : {}),
    ...(options?.pseudoState ? { pseudoState: options.pseudoState } : {}),
    confidence: options?.confidence ?? 0.75,
    wcagRepaired: options?.wcagRepaired ?? false
  }
}

export function rgbaSubtleString(hex: string, alpha: number): string {
  const parsed = parseCssColor(hex) ?? { r: 16, g: 185, b: 129, a: 1 }
  return `rgba(${parsed.r}, ${parsed.g}, ${parsed.b}, ${alpha.toFixed(2)})`
}

export function isDarkHex(hex: string): boolean {
  return relativeLuminanceFromHex(hex) < 0.35
}

export function deriveCompanionMode(
  sourceMode: ModeTokens,
  targetKind: "dark" | "light"
): ModeTokens {
  const [, canvasC, canvasH] = sourceMode["bg.canvas"].oklch
  const neutralC = Math.min(canvasC, 0.018)
  const [, accentC, accentH] = sourceMode["accent.default"].oklch
  const accentL = targetKind === "dark" ? 0.68 : 0.46
  const [ar, ag, ab] = oklchToRgb(accentL, Math.max(0.08, Math.min(0.24, accentC || 0.16)), accentH)
  const accentHex = rgbToHex(ar, ag, ab)

  const fromOklch = (l: number, c: number, h: number) => {
    const [r, g, b] = oklchToRgb(l, c, h)
    return rgbToHex(r, g, b)
  }

  if (targetKind === "dark") {
    const canvas = fromOklch(0.145, neutralC, canvasH)
    const panel = fromOklch(0.185, neutralC, canvasH)
    const subtle = fromOklch(0.22, neutralC, canvasH)
    const muted = fromOklch(0.26, neutralC, canvasH)
    const borderSubtle = fromOklch(0.26, neutralC, canvasH)
    const borderDefault = fromOklch(0.32, neutralC, canvasH)
    const borderStrong = fromOklch(0.45, neutralC, canvasH)
    const fgStrong = fromOklch(0.96, neutralC * 0.4, canvasH)
    const fgDefault = fromOklch(0.92, neutralC * 0.4, canvasH)
    const fgMuted = fromOklch(0.71, neutralC * 0.6, canvasH)
    const fgSubtle = fromOklch(0.62, neutralC * 0.6, canvasH)
    const accentHover = shiftLightness(accentHex, 0.08, 0.95)
    const accentFg = relativeLuminanceFromHex(accentHex) > 0.32 ? "#090C10" : "#FFFFFF"

    return {
      "bg.canvas": makeToken("bg.canvas", canvas, { confidence: 0.65 }),
      "bg.panel": makeToken("bg.panel", panel, { confidence: 0.65 }),
      "bg.subtle": makeToken("bg.subtle", subtle, { confidence: 0.65 }),
      "bg.muted": makeToken("bg.muted", muted, { confidence: 0.65 }),
      "fg.strong": makeToken("fg.strong", fgStrong, { confidence: 0.65 }),
      "fg.default": makeToken("fg.default", fgDefault, { confidence: 0.65 }),
      "fg.muted": makeToken("fg.muted", fgMuted, { confidence: 0.65 }),
      "fg.subtle": makeToken("fg.subtle", fgSubtle, { confidence: 0.65 }),
      "border.subtle": makeToken("border.subtle", borderSubtle, { confidence: 0.65 }),
      "border.default": makeToken("border.default", borderDefault, { confidence: 0.65 }),
      "border.strong": makeToken("border.strong", borderStrong, { confidence: 0.65 }),
      "accent.default": makeToken("accent.default", accentHex, { confidence: 0.7 }),
      "accent.hover": makeToken("accent.hover", accentHover, {
        pseudoState: "hover",
        confidence: 0.65
      }),
      "accent.subtle": makeToken("accent.subtle", accentHex, {
        cssValue: rgbaSubtleString(accentHex, 0.15),
        confidence: 0.65
      }),
      "accent.fg": makeToken("accent.fg", accentFg, { confidence: 0.7 })
    }
  }

  // Target: light mode
  const canvas = fromOklch(0.985, neutralC * 0.5, canvasH)
  const panel = "#FFFFFF"
  const subtle = fromOklch(0.955, neutralC * 0.6, canvasH)
  const muted = fromOklch(0.91, neutralC * 0.7, canvasH)
  const borderSubtle = fromOklch(0.9, neutralC * 0.7, canvasH)
  const borderDefault = fromOklch(0.82, neutralC * 0.8, canvasH)
  const borderStrong = fromOklch(0.64, neutralC * 0.8, canvasH)
  const fgStrong = fromOklch(0.16, neutralC, canvasH)
  const fgDefault = fromOklch(0.22, neutralC, canvasH)
  const fgMuted = fromOklch(0.41, neutralC, canvasH)
  const fgSubtle = fromOklch(0.49, neutralC, canvasH)
  const accentHover = shiftLightness(accentHex, -0.07, 1.0)
  const accentFg = relativeLuminanceFromHex(accentHex) > 0.42 ? "#090C10" : "#FFFFFF"

  return {
    "bg.canvas": makeToken("bg.canvas", canvas, { confidence: 0.65 }),
    "bg.panel": makeToken("bg.panel", panel, { confidence: 0.65 }),
    "bg.subtle": makeToken("bg.subtle", subtle, { confidence: 0.65 }),
    "bg.muted": makeToken("bg.muted", muted, { confidence: 0.65 }),
    "fg.strong": makeToken("fg.strong", fgStrong, { confidence: 0.65 }),
    "fg.default": makeToken("fg.default", fgDefault, { confidence: 0.65 }),
    "fg.muted": makeToken("fg.muted", fgMuted, { confidence: 0.65 }),
    "fg.subtle": makeToken("fg.subtle", fgSubtle, { confidence: 0.65 }),
    "border.subtle": makeToken("border.subtle", borderSubtle, { confidence: 0.65 }),
    "border.default": makeToken("border.default", borderDefault, { confidence: 0.65 }),
    "border.strong": makeToken("border.strong", borderStrong, { confidence: 0.65 }),
    "accent.default": makeToken("accent.default", accentHex, { confidence: 0.7 }),
    "accent.hover": makeToken("accent.hover", accentHover, {
      pseudoState: "hover",
      confidence: 0.65
    }),
    "accent.subtle": makeToken("accent.subtle", accentHex, {
      cssValue: rgbaSubtleString(accentHex, 0.1),
      confidence: 0.65
    }),
    "accent.fg": makeToken("accent.fg", accentFg, { confidence: 0.7 })
  }
}

export function auditAndRepairMode(
  mode: ModeTokens,
  modeName: "dark" | "light"
): { mode: ModeTokens; audit: ContrastAuditEntry[] } {
  const next: ModeTokens = { ...mode }
  const audit: ContrastAuditEntry[] = []

  const checkAndRepair = (
    fgSlot: SemanticSlot,
    bgSlot: SemanticSlot,
    minRequired: number,
    pairLabel: string
  ) => {
    const fg = next[fgSlot]
    const bg = next[bgSlot]
    const result = repairContrast(fg.resolvedHex, bg.resolvedHex, minRequired)
    if (result.repaired) {
      next[fgSlot] = {
        ...fg,
        resolvedHex: result.hex,
        oklch: hexToOklch(result.hex),
        wcagRepaired: true
      }
    }
    audit.push({
      mode: modeName,
      pair: pairLabel,
      foreground: next[fgSlot].resolvedHex,
      background: bg.resolvedHex,
      ratio: result.ratio,
      minRequired,
      passed: result.ratio >= minRequired,
      repaired: result.repaired
    })
  }

  checkAndRepair("fg.strong", "bg.canvas", 7.0, "fg.strong / bg.canvas")
  checkAndRepair("fg.default", "bg.canvas", 4.5, "fg.default / bg.canvas")
  checkAndRepair("fg.default", "bg.panel", 4.5, "fg.default / bg.panel")
  checkAndRepair("fg.muted", "bg.canvas", 4.5, "fg.muted / bg.canvas")
  checkAndRepair("fg.subtle", "bg.panel", 3.0, "fg.subtle / bg.panel")
  checkAndRepair("border.strong", "bg.panel", 3.0, "border.strong / bg.panel")
  checkAndRepair("accent.default", "bg.panel", 3.0, "accent.default / bg.panel")
  checkAndRepair("accent.fg", "accent.default", 4.5, "accent.fg / accent.default")

  // Keep accent.subtle synchronized with the repaired accent.default.
  next["accent.subtle"] = {
    ...next["accent.subtle"],
    resolvedHex: next["accent.default"].resolvedHex,
    oklch: next["accent.default"].oklch,
    cssValue: rgbaSubtleString(next["accent.default"].resolvedHex, modeName === "dark" ? 0.15 : 0.1)
  }

  return { mode: next, audit }
}

const NON_BASE_SEMANTIC_VAR_RE =
  /(?:^|[-_])(danger|error|destructive|warning|warn|success|info|status|chart|shadow|gradient|overlay|backdrop|tooltip|toast|badge|tag|alert|banner)(?:$|[-_])/i

const VAR_NAME_RULES: ReadonlyArray<{ pattern: RegExp; slot: SemanticSlot; confidence: number }> = [
  { pattern: /^(?:brand[-_])?(accent|primary|brand)[-_]?(fg|foreground|text|on)[-_]?$/i, slot: "accent.fg", confidence: 0.96 },
  { pattern: /^on[-_]?(?:brand[-_])?(accent|primary|brand)$/i, slot: "accent.fg", confidence: 0.96 },
  { pattern: /^(?:brand[-_])?(accent|primary|brand)[-_]?(hover|active|emphasis)$/i, slot: "accent.hover", confidence: 0.95 },
  { pattern: /^(?:brand[-_])?(accent|primary|brand)[-_]?(subtle|soft|muted|tint)$/i, slot: "accent.subtle", confidence: 0.93 },
  { pattern: /^(?:brand[-_])?(accent|primary|brand)(?:[-_](default|base|main|500|600))?$/i, slot: "accent.default", confidence: 0.95 },
  { pattern: /^(bg|background|surface)[-_](canvas|page|app|root|base|default)$/i, slot: "bg.canvas", confidence: 0.95 },
  { pattern: /^(bg|background|surface)$/i, slot: "bg.canvas", confidence: 0.9 },
  { pattern: /^(bg|background|surface)[-_](panel|card|popover|elevated|paper|container)$/i, slot: "bg.panel", confidence: 0.94 },
  { pattern: /^(card|panel|popover)(?:[-_](bg|background))?$/i, slot: "bg.panel", confidence: 0.9 },
  { pattern: /^(bg|background|surface)[-_](subtle|secondary|input|field|soft)$/i, slot: "bg.subtle", confidence: 0.91 },
  { pattern: /^(bg|background|surface)[-_](muted|tertiary|disabled)$/i, slot: "bg.muted", confidence: 0.9 },
  { pattern: /^(fg|foreground|text|ink)[-_](strong|heading|title|high|emphasis)$/i, slot: "fg.strong", confidence: 0.93 },
  { pattern: /^(fg|foreground|text|ink)(?:[-_](default|primary|body|base))?$/i, slot: "fg.default", confidence: 0.92 },
  { pattern: /^(fg|foreground|text|ink)[-_](muted|secondary|dim)$/i, slot: "fg.muted", confidence: 0.92 },
  { pattern: /^(fg|foreground|text|ink)[-_](subtle|tertiary|placeholder|caption)$/i, slot: "fg.subtle", confidence: 0.9 },
  { pattern: /^(border|divider|outline|stroke)[-_](subtle|light|soft|hairline)$/i, slot: "border.subtle", confidence: 0.91 },
  { pattern: /^(border|divider|outline|stroke)[-_](strong|heavy|focus|emphasis)$/i, slot: "border.strong", confidence: 0.91 },
  { pattern: /^(border|divider|outline|stroke)(?:[-_](default|base|color|main))?$/i, slot: "border.default", confidence: 0.92 }
]

export function matchCssVarToSlot(varName: string): { slot: SemanticSlot; confidence: number } | null {
  const clean = varName.replace(/^--/, "").replace(/^(?:colors?|theme|ds|fk|tw)[-_]+/i, "")
  if (NON_BASE_SEMANTIC_VAR_RE.test(clean)) {
    return null
  }
  for (const rule of VAR_NAME_RULES) {
    if (rule.pattern.test(clean)) {
      return { slot: rule.slot, confidence: rule.confidence }
    }
  }
  return null
}
