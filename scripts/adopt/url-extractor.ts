import { existsSync, readdirSync } from "node:fs"
import path from "node:path"
import type { Browser, BrowserType, CDPSession, Page } from "playwright"
import {
  auditAndRepairMode,
  compositeOver,
  deriveCompanionMode,
  isDarkHex,
  makeToken,
  matchCssVarToSlot,
  normalizeHex,
  parseCssColor,
  relativeLuminanceFromHex,
  rgbaSubtleString,
  shiftLightness
} from "./color.ts"
import {
  BrandSpecSchema,
  type BrandSpec,
  type ComponentGap,
  type ContrastAuditEntry,
  type ExtractedToken,
  type InventoryReport,
  type ModeTokens,
  type SemanticSlot
} from "./schema.ts"
import { assertSafePublicUrl, type DnsLookupFn } from "./url-guard.ts"

export interface UrlExtractOptions {
  allowLocal?: boolean
  timeoutMs?: number
  lookup?: DnsLookupFn
  preferHttpFallback?: boolean
}

interface ProbeInfo {
  role: string
  probeId: string
  selector: string
  backgroundColor: string
  color: string
  borderColor: string
  borderWidth: string
  borderRadius: string
  boxShadow: string
  fontFamily: string
}

interface MatchedPropInfo {
  value: string
  varName?: string
}

interface CdpMatchedStylesResponse {
  inlineStyle?: {
    cssProperties?: Array<{ name: string; value: string }>
  }
  matchedCSSRules?: Array<{
    rule?: {
      selectorList?: { text?: string }
      style?: {
        cssProperties?: Array<{ name: string; value: string }>
      }
    }
  }>
  inherited?: Array<{
    matchedCSSRules?: Array<{
      rule?: {
        style?: {
          cssProperties?: Array<{ name: string; value: string }>
        }
      }
    }>
  }>
}

interface SchemeCapture {
  detectedKind: "dark" | "light"
  tokens: ModeTokens
  customerAliases: Record<string, SemanticSlot>
  typography: {
    display: string
    heading: string
    sans: string
    mono: string
  }
  radii: {
    xs: string
    sm: string
    md: string
    lg: string
  }
  shadows: Record<string, string>
  domWidgetHints: Array<{ role: string; count: number; sampleSelector: string }>
}

const DEFAULT_TIMEOUT_MS = 15_000
const MAX_RESPONSE_BYTES = 10 * 1024 * 1024

function sanitizeFontFamily(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback
  const cleaned = raw.replace(/[^a-zA-Z0-9\s,'"-]/g, "").trim()
  return cleaned.length > 0 ? cleaned : fallback
}

function extractVarNameFromCssValue(value: string): string | undefined {
  const match = /var\(\s*(--[a-zA-Z0-9_-]+)/.exec(value)
  return match ? match[1] : undefined
}

function extractMatchedProperties(
  matched: CdpMatchedStylesResponse,
  propNames: readonly string[]
): Map<string, MatchedPropInfo> {
  const wanted = new Set(propNames)
  const found = new Map<string, MatchedPropInfo>()

  const inspectProps = (props?: Array<{ name: string; value: string }>) => {
    if (!props) return
    for (const prop of props) {
      if (!wanted.has(prop.name)) continue
      const val = prop.value?.trim()
      if (!val) continue
      const varName = extractVarNameFromCssValue(val)
      // Later rules in CDP matchedCSSRules have higher cascade order, so overwrite.
      found.set(prop.name, { value: val, ...(varName ? { varName } : {}) })
    }
  }

  for (const ruleMatch of matched.matchedCSSRules ?? []) {
    inspectProps(ruleMatch.rule?.style?.cssProperties)
  }
  inspectProps(matched.inlineStyle?.cssProperties)
  return found
}

function collectDeclaredCustomProperties(
  matched: CdpMatchedStylesResponse
): Map<string, string> {
  const vars = new Map<string, string>()

  const scan = (props?: Array<{ name: string; value: string }>) => {
    if (!props) return
    for (const prop of props) {
      if (prop.name.startsWith("--") && prop.value?.trim()) {
        vars.set(prop.name.trim(), prop.value.trim())
      }
    }
  }

  for (const ruleMatch of matched.matchedCSSRules ?? []) {
    scan(ruleMatch.rule?.style?.cssProperties)
  }
  scan(matched.inlineStyle?.cssProperties)
  return vars
}

function resolveCssVarChain(
  rawValue: string,
  allVars: ReadonlyMap<string, string>,
  depth = 0
): string {
  if (depth > 5) return rawValue
  const match = /^var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,\s*([^)]+))?\s*\)$/.exec(rawValue.trim())
  if (!match) return rawValue
  const target = allVars.get(match[1])
  if (target) {
    return resolveCssVarChain(target, allVars, depth + 1)
  }
  return match[2] ? resolveCssVarChain(match[2], allVars, depth + 1) : rawValue
}

function parsePxNumber(raw: string | undefined): number | null {
  if (!raw) return null
  const match = /([0-9]+(?:\.[0-9]+)?)px/.exec(raw)
  if (!match) return null
  const num = Number.parseFloat(match[1])
  return Number.isFinite(num) ? num : null
}

function deriveRadiusScale(samples: number[]): { xs: string; sm: string; md: string; lg: string } {
  const valid = samples.filter((v) => v >= 0 && v <= 40).sort((a, b) => a - b)
  if (valid.length === 0) {
    return { xs: "2px", sm: "4px", md: "6px", lg: "8px" }
  }
  const median = valid[Math.floor(valid.length / 2)]
  if (median <= 1) {
    return { xs: "0px", sm: "0px", md: "0px", lg: "0px" }
  }
  if (median <= 4) {
    return { xs: "2px", sm: "3px", md: `${Math.round(median)}px`, lg: `${Math.round(median + 2)}px` }
  }
  if (median <= 8) {
    return {
      xs: `${Math.max(2, Math.round(median * 0.35))}px`,
      sm: `${Math.max(3, Math.round(median * 0.65))}px`,
      md: `${Math.round(median)}px`,
      lg: `${Math.round(median * 1.4)}px`
    }
  }
  return {
    xs: `${Math.max(3, Math.round(median * 0.35))}px`,
    sm: `${Math.max(4, Math.round(median * 0.6))}px`,
    md: `${Math.round(median)}px`,
    lg: `${Math.round(median * 1.4)}px`
  }
}

async function queryNodeId(cdp: CDPSession, docNodeId: number, selector: string): Promise<number | null> {
  try {
    const res = (await cdp.send("DOM.querySelector", {
      nodeId: docNodeId,
      selector
    })) as { nodeId?: number }
    return res.nodeId && res.nodeId > 0 ? res.nodeId : null
  } catch {
    return null
  }
}

interface DomScanResult {
  probes: ProbeInfo[]
  radiusSamples: number[]
  shadowSamples: string[]
  domWidgetHints: Array<{ role: string; count: number; sampleSelector: string }>
  rootComputedVars: Record<string, string>
}

const DOM_SCAN_SCRIPT = `(() => {
  const probes = [];
  let probeCounter = 0;

  for (const old of document.querySelectorAll("[data-fk-probe]")) {
    old.removeAttribute("data-fk-probe");
  }

  function isVisible(el) {
    const tag = el.tagName.toLowerCase();
    if (tag === "img" || tag === "svg" || tag === "path" || tag === "script" || tag === "style") {
      return false;
    }
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 4 && rect.height > 4;
  }

  function isTransparent(bg) {
    if (!bg || bg === "transparent") return true;
    const m = /rgba?\\([^,]+,[^,]+,[^,]+,\\s*([0-9.]+)\\)/.exec(bg);
    return m ? Number.parseFloat(m[1]) <= 0.02 : false;
  }

  function describeEl(el) {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? "#" + el.id : "";
    const firstClass =
      typeof el.className === "string" && el.className.trim()
        ? "." + el.className.trim().split(/\\s+/)[0]
        : "";
    return tag + id + firstClass;
  }

  function record(role, el) {
    if (!el) return;
    probeCounter += 1;
    const probeId = "p" + probeCounter;
    el.setAttribute("data-fk-probe", probeId);
    const cs = window.getComputedStyle(el);
    probes.push({
      role,
      probeId,
      selector: describeEl(el),
      backgroundColor: cs.backgroundColor,
      color: cs.color,
      borderColor: cs.borderTopColor || cs.borderColor,
      borderWidth: cs.borderTopWidth || cs.borderWidth,
      borderRadius: cs.borderRadius,
      boxShadow: cs.boxShadow,
      fontFamily: cs.fontFamily
    });
  }

  record("html", document.documentElement);
  record("body", document.body);

  const bodyBg = window.getComputedStyle(document.body).backgroundColor;
  const htmlBg = window.getComputedStyle(document.documentElement).backgroundColor;
  const canvasBg = !isTransparent(bodyBg) ? bodyBg : htmlBg;

  const panelCandidates = Array.from(
    document.querySelectorAll(
      "main section, article, aside, header, nav, [class*='card' i], [class*='panel' i], [class*='surface' i], [data-surface], [role='region']"
    )
  );
  let panelEl = null;
  let subtleEl = null;
  for (const el of panelCandidates) {
    if (!isVisible(el)) continue;
    const cs = window.getComputedStyle(el);
    if (!isTransparent(cs.backgroundColor) && cs.backgroundColor !== canvasBg) {
      if (!panelEl) {
        panelEl = el;
      } else if (!subtleEl && cs.backgroundColor !== window.getComputedStyle(panelEl).backgroundColor) {
        subtleEl = el;
        break;
      }
    }
  }
  if (!panelEl) {
    panelEl = panelCandidates.find((el) => isVisible(el)) || null;
  }
  record("panel", panelEl);

  const headingEl =
    Array.from(document.querySelectorAll("h1, h2, h3")).find(
      (el) => isVisible(el) && (el.textContent ? el.textContent.trim().length : 0) > 0
    ) || null;
  record("heading", headingEl);

  const bodyCopyEl =
    Array.from(document.querySelectorAll("p, main li, article div")).find(
      (el) => isVisible(el) && (el.textContent ? el.textContent.trim().length : 0) >= 12
    ) || document.body;
  record("copy", bodyCopyEl);

  const copyColor = bodyCopyEl ? window.getComputedStyle(bodyCopyEl).color : "";
  const mutedEl =
    Array.from(
      document.querySelectorAll(
        "small, figcaption, [class*='muted' i], [class*='subtle' i], [class*='secondary' i], [class*='caption' i], p, span"
      )
    ).find((el) => {
      if (!isVisible(el)) return false;
      const text = el.textContent ? el.textContent.trim() : "";
      if (text.length < 3 || text.length > 160) return false;
      return window.getComputedStyle(el).color !== copyColor;
    }) || null;
  record("muted", mutedEl);

  const ctaCandidates = Array.from(
    document.querySelectorAll(
      "button, a[class*='btn' i], a[class*='button' i], a[class*='cta' i], a[class*='primary' i], [role='button']"
    )
  ).filter((el) => isVisible(el));

  const panelBgStr = panelEl ? window.getComputedStyle(panelEl).backgroundColor : "";
  const ctaEl =
    ctaCandidates.find((el) => {
      const bg = window.getComputedStyle(el).backgroundColor;
      return !isTransparent(bg) && bg !== canvasBg && bg !== panelBgStr;
    }) ||
    ctaCandidates.find((el) => !isTransparent(window.getComputedStyle(el).backgroundColor)) ||
    ctaCandidates[0] ||
    null;
  record("cta", ctaEl);

  const inputEl =
    Array.from(document.querySelectorAll("input, textarea, select")).find((el) => isVisible(el)) || null;
  record("input", inputEl);
  if (!subtleEl && inputEl) {
    subtleEl = inputEl;
  }
  record("subtle", subtleEl);

  const borderedEl =
    Array.from(document.querySelectorAll("input, button, section, article, div, header, nav, hr")).find((el) => {
      if (!isVisible(el)) return false;
      const cs = window.getComputedStyle(el);
      const bw = Number.parseFloat(cs.borderTopWidth || "0");
      return bw >= 1 && !isTransparent(cs.borderTopColor);
    }) || null;
  record("border", borderedEl);

  const monoEl =
    Array.from(document.querySelectorAll("code, pre, kbd, samp")).find((el) => isVisible(el)) || null;
  record("mono", monoEl);

  const radiusSamples = [];
  const shadowSamples = [];
  for (const el of document.querySelectorAll("button, input, section, article, [class*='card' i], [class*='panel' i]")) {
    if (!isVisible(el)) continue;
    const cs = window.getComputedStyle(el);
    const r = Number.parseFloat(cs.borderRadius || "0");
    if (Number.isFinite(r) && r >= 0 && r <= 40) {
      radiusSamples.push(r);
    }
    if (cs.boxShadow && cs.boxShadow !== "none" && shadowSamples.length < 4) {
      shadowSamples.push(cs.boxShadow);
    }
  }

  const widgetSelectors = [
    { role: "dialog", selector: "[role='dialog'], dialog" },
    { role: "tabs", selector: "[role='tablist']" },
    { role: "combobox", selector: "[role='combobox']" },
    { role: "menu", selector: "[role='menu']" },
    { role: "switch", selector: "[role='switch']" },
    { role: "accordion", selector: "details, [data-scope='accordion']" },
    { role: "table", selector: "table, [role='grid']" },
    { role: "navigation", selector: "nav" }
  ];
  const domWidgetHints = [];
  for (const w of widgetSelectors) {
    const nodes = document.querySelectorAll(w.selector);
    if (nodes.length > 0) {
      domWidgetHints.push({
        role: w.role,
        count: nodes.length,
        sampleSelector: describeEl(nodes[0])
      });
    }
  }

  const rootComputedVars = {};
  const rootStyle = window.getComputedStyle(document.documentElement);
  for (let i = 0; i < rootStyle.length; i += 1) {
    const prop = rootStyle[i];
    if (prop.startsWith("--")) {
      const val = rootStyle.getPropertyValue(prop).trim();
      if (val) rootComputedVars[prop] = val;
    }
  }

  return { probes, radiusSamples, shadowSamples, domWidgetHints, rootComputedVars };
})()`

async function captureForColorScheme(
  page: Page,
  cdp: CDPSession,
  colorScheme: "dark" | "light"
): Promise<SchemeCapture> {
  await page.emulateMedia({ colorScheme })
  await page.waitForTimeout(120)

  const domScan = (await page.evaluate(DOM_SCAN_SCRIPT)) as DomScanResult

  // Layer 1: CDP inspection (reads cross-origin rules + original var(--...) names + forced pseudo-states)
  const docRes = (await cdp.send("DOM.getDocument", { depth: 1 })) as {
    root: { nodeId: number }
  }
  const docNodeId = docRes.root.nodeId

  const declaredRootVars = new Map<string, string>(Object.entries(domScan.rootComputedVars))
  const htmlNodeId = await queryNodeId(cdp, docNodeId, "html")
  if (htmlNodeId) {
    const htmlMatched = (await cdp.send("CSS.getMatchedStylesForNode", {
      nodeId: htmlNodeId
    })) as CdpMatchedStylesResponse
    for (const [k, v] of collectDeclaredCustomProperties(htmlMatched)) {
      if (!declaredRootVars.has(k)) {
        declaredRootVars.set(k, v)
      }
    }
  }

  const probeMatchedVars = new Map<string, Map<string, MatchedPropInfo>>()
  let ctaHoverHex: string | null = null
  let ctaHoverVar: string | undefined
  let ctaFocusBorderHex: string | null = null

  for (const probe of domScan.probes) {
    const nodeId = await queryNodeId(cdp, docNodeId, `[data-fk-probe="${probe.probeId}"]`)
    if (!nodeId) continue

    const matched = (await cdp.send("CSS.getMatchedStylesForNode", {
      nodeId
    })) as CdpMatchedStylesResponse
    const propMap = extractMatchedProperties(matched, [
      "background-color",
      "background",
      "color",
      "border-color",
      "border-top-color",
      "border"
    ])
    probeMatchedVars.set(probe.role, propMap)

    // Capture true :hover and :focus-visible states on primary CTA via CDP forcePseudoState
    if (probe.role === "cta") {
      try {
        await cdp.send("CSS.forcePseudoState", {
          nodeId,
          forcedPseudoClasses: ["hover"]
        })
        const hoverMatched = (await cdp.send("CSS.getMatchedStylesForNode", {
          nodeId
        })) as CdpMatchedStylesResponse
        const hoverProps = extractMatchedProperties(hoverMatched, ["background-color", "background"])
        ctaHoverVar = hoverProps.get("background-color")?.varName ?? hoverProps.get("background")?.varName

        const hoverComputedBg = await page.evaluate((id) => {
          const el = document.querySelector(`[data-fk-probe="${id}"]`)
          return el ? window.getComputedStyle(el).backgroundColor : ""
        }, probe.probeId)
        ctaHoverHex = normalizeHex(hoverComputedBg)

        await cdp.send("CSS.forcePseudoState", {
          nodeId,
          forcedPseudoClasses: ["focus-visible"]
        })
        const focusComputed = await page.evaluate((id) => {
          const el = document.querySelector(`[data-fk-probe="${id}"]`)
          if (!el) return { outlineColor: "", borderColor: "" }
          const cs = window.getComputedStyle(el)
          return { outlineColor: cs.outlineColor, borderColor: cs.borderColor }
        }, probe.probeId)
        ctaFocusBorderHex = normalizeHex(focusComputed.outlineColor) ?? normalizeHex(focusComputed.borderColor)
      } finally {
        await cdp.send("CSS.forcePseudoState", {
          nodeId,
          forcedPseudoClasses: []
        })
      }
    }
  }

  // Merge Layer 1 (CSS var names + matched rules) and Layer 2 (computed element colors)
  const customerAliases: Record<string, SemanticSlot> = {}
  const varSlotCandidates = new Map<SemanticSlot, { hex: string; varName: string; confidence: number }>()

  for (const [varName, rawVal] of declaredRootVars) {
    const matchedSlot = matchCssVarToSlot(varName)
    if (!matchedSlot) continue
    const resolvedStr = resolveCssVarChain(rawVal, declaredRootVars)
    const hex = normalizeHex(resolvedStr)
    if (!hex) continue
    customerAliases[varName] = matchedSlot.slot
    const existing = varSlotCandidates.get(matchedSlot.slot)
    if (!existing || matchedSlot.confidence > existing.confidence) {
      varSlotCandidates.set(matchedSlot.slot, {
        hex,
        varName,
        confidence: matchedSlot.confidence
      })
    }
  }

  const probeByRole = new Map<string, ProbeInfo>()
  for (const probe of domScan.probes) {
    probeByRole.set(probe.role, probe)
  }

  const getProbeColor = (
    role: string,
    prop: "backgroundColor" | "color" | "borderColor",
    fallbackBgHex?: string
  ): { hex: string | null; varName?: string; selector?: string } => {
    const probe = probeByRole.get(role)
    if (!probe) return { hex: null }
    const cssPropKey =
      prop === "backgroundColor"
        ? "background-color"
        : prop === "borderColor"
          ? "border-top-color"
          : "color"
    const matchedProps = probeMatchedVars.get(role)
    const varName =
      matchedProps?.get(cssPropKey)?.varName ??
      (prop === "backgroundColor" ? matchedProps?.get("background")?.varName : undefined) ??
      (prop === "borderColor" ? matchedProps?.get("border-color")?.varName : undefined)
    const parsed = parseCssColor(probe[prop])
    if (!parsed || parsed.a <= 0.02) {
      return { hex: null, varName, selector: probe.selector }
    }
    const hex =
      parsed.a < 0.99 && fallbackBgHex
        ? compositeOver(parsed, fallbackBgHex)
        : normalizeHex(probe[prop])
    return { hex, varName, selector: probe.selector }
  }

  // Resolve Canvas first
  const bodyBg = getProbeColor("body", "backgroundColor")
  const htmlBg = getProbeColor("html", "backgroundColor")
  const varCanvas = varSlotCandidates.get("bg.canvas")
  const canvasHex =
    bodyBg.hex ?? htmlBg.hex ?? varCanvas?.hex ?? (colorScheme === "dark" ? "#090C10" : "#F8FAFC")
  const detectedKind: "dark" | "light" = isDarkHex(canvasHex) ? "dark" : "light"

  const pickSlot = (
    slot: SemanticSlot,
    computed: { hex: string | null; varName?: string; selector?: string },
    fallbackHex: string,
    pseudoState?: "default" | "hover" | "focus-visible"
  ): ExtractedToken => {
    const fromVar = varSlotCandidates.get(slot)
    // Prefer element's true computed color when available, tagging its matched varName if present
    if (computed.hex) {
      const varName = computed.varName ?? (fromVar && fromVar.hex === computed.hex ? fromVar.varName : undefined)
      if (varName && !customerAliases[varName]) {
        customerAliases[varName] = slot
      }
      return makeToken(slot, computed.hex, {
        sourceVar: varName,
        selector: computed.selector,
        pseudoState,
        confidence: varName ? 0.95 : 0.82
      })
    }
    if (fromVar) {
      if (!customerAliases[fromVar.varName]) {
        customerAliases[fromVar.varName] = slot
      }
      return makeToken(slot, fromVar.hex, {
        sourceVar: fromVar.varName,
        pseudoState,
        confidence: fromVar.confidence
      })
    }
    return makeToken(slot, fallbackHex, {
      pseudoState,
      confidence: 0.55
    })
  }

  const canvasToken = pickSlot(
    "bg.canvas",
    bodyBg.hex ? bodyBg : htmlBg,
    canvasHex
  )

  const panelDefaultHex =
    detectedKind === "dark" ? shiftLightness(canvasHex, 0.04) : "#FFFFFF"
  const panelToken = pickSlot(
    "bg.panel",
    getProbeColor("panel", "backgroundColor", canvasHex),
    panelDefaultHex
  )

  const subtleDefaultHex =
    detectedKind === "dark" ? shiftLightness(panelToken.resolvedHex, 0.04) : shiftLightness(canvasHex, -0.025)
  const subtleToken = pickSlot(
    "bg.subtle",
    getProbeColor("subtle", "backgroundColor", canvasHex),
    subtleDefaultHex
  )

  const mutedDefaultHex =
    detectedKind === "dark"
      ? shiftLightness(subtleToken.resolvedHex, 0.04)
      : shiftLightness(subtleToken.resolvedHex, -0.04)
  const mutedToken = pickSlot("bg.muted", { hex: null }, mutedDefaultHex)

  const headingProbe = getProbeColor("heading", "color", canvasHex)
  const copyProbe = getProbeColor("copy", "color", canvasHex)
  const mutedProbe = getProbeColor("muted", "color", canvasHex)

  const fgStrongToken = pickSlot(
    "fg.strong",
    headingProbe,
    detectedKind === "dark" ? "#F0F6FC" : "#090C10"
  )
  const fgDefaultToken = pickSlot(
    "fg.default",
    copyProbe,
    detectedKind === "dark" ? "#E6EDF3" : "#0F172A"
  )
  const fgMutedToken = pickSlot(
    "fg.muted",
    mutedProbe,
    detectedKind === "dark" ? "#8B949E" : "#334155"
  )
  const fgSubtleToken = pickSlot(
    "fg.subtle",
    { hex: null },
    detectedKind === "dark"
      ? shiftLightness(fgMutedToken.resolvedHex, -0.07)
      : shiftLightness(fgMutedToken.resolvedHex, 0.08)
  )

  const inputBorder = getProbeColor("input", "borderColor", canvasHex)
  const genericBorder = getProbeColor("border", "borderColor", canvasHex)
  const panelBorder = getProbeColor("panel", "borderColor", canvasHex)
  const primaryBorder = inputBorder.hex ? inputBorder : panelBorder.hex ? panelBorder : genericBorder

  const borderDefaultToken = pickSlot(
    "border.default",
    primaryBorder,
    detectedKind === "dark" ? shiftLightness(panelToken.resolvedHex, 0.1) : shiftLightness(canvasHex, -0.14)
  )
  const borderSubtleToken = pickSlot(
    "border.subtle",
    { hex: null },
    detectedKind === "dark"
      ? shiftLightness(borderDefaultToken.resolvedHex, -0.04)
      : shiftLightness(borderDefaultToken.resolvedHex, 0.06)
  )
  const borderStrongToken = pickSlot(
    "border.strong",
    ctaFocusBorderHex && ctaFocusBorderHex !== canvasHex
      ? { hex: ctaFocusBorderHex, selector: probeByRole.get("cta")?.selector }
      : { hex: null },
    detectedKind === "dark"
      ? shiftLightness(borderDefaultToken.resolvedHex, 0.14)
      : shiftLightness(borderDefaultToken.resolvedHex, -0.18)
  )

  const ctaBg = getProbeColor("cta", "backgroundColor", canvasHex)
  const ctaFg = getProbeColor("cta", "color", ctaBg.hex ?? canvasHex)
  const accentDefaultToken = pickSlot(
    "accent.default",
    ctaBg,
    detectedKind === "dark" ? "#10B981" : "#047857"
  )

  const derivedHoverHex =
    detectedKind === "dark"
      ? shiftLightness(accentDefaultToken.resolvedHex, 0.08, 0.95)
      : shiftLightness(accentDefaultToken.resolvedHex, -0.07, 1)
  const accentHoverToken = pickSlot(
    "accent.hover",
    ctaHoverHex && ctaHoverHex !== accentDefaultToken.resolvedHex
      ? { hex: ctaHoverHex, varName: ctaHoverVar, selector: probeByRole.get("cta")?.selector }
      : { hex: null },
    derivedHoverHex,
    "hover"
  )

  const accentSubtleToken = makeToken("accent.subtle", accentDefaultToken.resolvedHex, {
    sourceVar: varSlotCandidates.get("accent.subtle")?.varName,
    cssValue: rgbaSubtleString(accentDefaultToken.resolvedHex, detectedKind === "dark" ? 0.15 : 0.1),
    confidence: 0.8
  })

  const defaultAccentFg =
    relativeLuminanceFromHex(accentDefaultToken.resolvedHex) > 0.35 ? "#090C10" : "#FFFFFF"
  const accentFgToken = pickSlot("accent.fg", ctaFg, defaultAccentFg)

  const tokens: ModeTokens = {
    "bg.canvas": canvasToken,
    "bg.panel": panelToken,
    "bg.subtle": subtleToken,
    "bg.muted": mutedToken,
    "fg.strong": fgStrongToken,
    "fg.default": fgDefaultToken,
    "fg.muted": fgMutedToken,
    "fg.subtle": fgSubtleToken,
    "border.subtle": borderSubtleToken,
    "border.default": borderDefaultToken,
    "border.strong": borderStrongToken,
    "accent.default": accentDefaultToken,
    "accent.hover": accentHoverToken,
    "accent.subtle": accentSubtleToken,
    "accent.fg": accentFgToken
  }

  const headingFont = sanitizeFontFamily(
    probeByRole.get("heading")?.fontFamily,
    "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif"
  )
  const sansFont = sanitizeFontFamily(
    probeByRole.get("copy")?.fontFamily ?? probeByRole.get("body")?.fontFamily,
    "'Public Sans', ui-sans-serif, system-ui, sans-serif"
  )
  const monoFont = sanitizeFontFamily(
    probeByRole.get("mono")?.fontFamily,
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
  )

  const shadows: Record<string, string> = {}
  if (domScan.shadowSamples[0]) shadows.sm = domScan.shadowSamples[0]
  if (domScan.shadowSamples[1]) shadows.md = domScan.shadowSamples[1]

  const extraRadii = domScan.probes
    .map((p) => parsePxNumber(p.borderRadius))
    .filter((v): v is number => v !== null)

  return {
    detectedKind,
    tokens,
    customerAliases,
    typography: {
      display: headingFont,
      heading: headingFont,
      sans: sansFont,
      mono: monoFont
    },
    radii: deriveRadiusScale([...domScan.radiusSamples, ...extraRadii]),
    shadows,
    domWidgetHints: domScan.domWidgetHints
  }
}

function resolveChromiumExecutablePath(chromium: BrowserType): string | undefined {
  const fromEnv = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  if (fromEnv && existsSync(fromEnv)) return fromEnv

  try {
    const defaultPath = chromium.executablePath()
    if (defaultPath && existsSync(defaultPath)) return undefined
  } catch {
    // Fall through to preinstalled system paths
  }

  const symlinkPath = "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell"
  if (existsSync(symlinkPath)) return symlinkPath

  if (existsSync("/ms-playwright")) {
    try {
      const entries = readdirSync("/ms-playwright")
      for (const entry of entries) {
        if (!entry.startsWith("chromium")) continue
        const shellBin = path.join(
          "/ms-playwright",
          entry,
          "chrome-headless-shell-linux64",
          "chrome-headless-shell"
        )
        if (existsSync(shellBin)) return shellBin
        const chromeBin = path.join("/ms-playwright", entry, "chrome-linux", "chrome")
        if (existsSync(chromeBin)) return chromeBin
      }
    } catch {
      // Ignore directory scan errors
    }
  }

  return undefined
}

const MAX_HTTP_HTML_BYTES = 1_500_000
const MAX_HTTP_CSS_BYTES = 1_000_000
const MAX_HTTP_STYLESHEETS = 4
const MAX_HTTP_REDIRECTS = 3

async function fetchSafeText(
  rawUrl: string,
  options: {
    allowLocal?: boolean
    lookup?: DnsLookupFn
    timeoutMs: number
    maxBytes: number
    accept: string
  }
): Promise<{ finalUrl: URL; text: string }> {
  let currentUrl = await assertSafePublicUrl(rawUrl, {
    allowLocal: options.allowLocal,
    lookup: options.lookup
  })

  for (let hop = 0; hop <= MAX_HTTP_REDIRECTS; hop += 1) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), options.timeoutMs)
    try {
      const response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          Accept: options.accept,
          "User-Agent": "ForgeKit-Adopt-Extractor/1.0 (+https://ui.forgekit.cloud)"
        }
      })

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location")
        if (!location || hop === MAX_HTTP_REDIRECTS) {
          throw new Error(`Too many redirects while fetching ${currentUrl.hostname}`)
        }
        const nextResolved = new URL(location, currentUrl).toString()
        currentUrl = await assertSafePublicUrl(nextResolved, {
          allowLocal: options.allowLocal,
          lookup: options.lookup
        })
        continue
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching ${currentUrl.hostname}`)
      }

      const contentLength = Number.parseInt(response.headers.get("content-length") ?? "0", 10)
      if (Number.isFinite(contentLength) && contentLength > options.maxBytes) {
        throw new Error(`Response exceeded ${options.maxBytes} byte limit`)
      }

      const reader = response.body?.getReader()
      if (!reader) {
        return { finalUrl: currentUrl, text: await response.text() }
      }
      const chunks: Uint8Array[] = []
      let total = 0
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (value) {
          total += value.byteLength
          if (total > options.maxBytes) {
            await reader.cancel()
            break
          }
          chunks.push(value)
        }
      }
      const text = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8")
      return { finalUrl: currentUrl, text }
    } finally {
      clearTimeout(timer)
    }
  }

  throw new Error(`Unable to fetch ${rawUrl}`)
}

function extractCssFromHtml(html: string, baseUrl: URL): {
  inlineCss: string
  stylesheetUrls: string[]
  themeColorHex?: string
} {
  const inlineBlocks: string[] = []
  const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi
  for (const match of html.matchAll(styleRegex)) {
    if (match[1]) inlineBlocks.push(match[1])
  }

  const stylesheetUrls: string[] = []
  const linkRegex = /<link\b[^>]*>/gi
  for (const match of html.matchAll(linkRegex)) {
    const tag = match[0]
    if (!/\brel\s*=\s*["']?[^"'>]*stylesheet/i.test(tag)) continue
    const hrefMatch = /\bhref\s*=\s*["']([^"']+)["']/i.exec(tag)
    if (!hrefMatch?.[1]) continue
    try {
      const resolved = new URL(hrefMatch[1], baseUrl)
      if (resolved.protocol === "http:" || resolved.protocol === "https:") {
        stylesheetUrls.push(resolved.toString())
      }
    } catch {
      // Ignore malformed href
    }
    if (stylesheetUrls.length >= MAX_HTTP_STYLESHEETS) break
  }

  let themeColorHex: string | undefined
  const metaRegex = /<meta\b[^>]*>/gi
  for (const match of html.matchAll(metaRegex)) {
    const tag = match[0]
    if (!/\bname\s*=\s*["']theme-color["']/i.test(tag)) continue
    const contentMatch = /\bcontent\s*=\s*["']([^"']+)["']/i.exec(tag)
    if (contentMatch?.[1]) {
      const parsed = parseCssColor(contentMatch[1])
      const hex = normalizeHex(contentMatch[1])
      if (parsed && parsed.a > 0.2 && hex) {
        themeColorHex = hex
        break
      }
    }
  }

  return { inlineCss: inlineBlocks.join("\n"), stylesheetUrls, themeColorHex }
}

function buildModeFromCssCorpus(
  cssCorpus: string,
  themeColorHex?: string
): {
  detectedKind: "dark" | "light"
  tokens: ModeTokens
  customerAliases: Record<string, SemanticSlot>
  typography: { display: string; heading: string; sans: string; mono: string }
  radii: { xs: string; sm: string; md: string; lg: string }
} {
  const slotHits = new Map<SemanticSlot, { hex: string; sourceVar?: string; confidence: number }>()
  const customerAliases: Record<string, SemanticSlot> = {}
  const declaredVars = new Map<string, string>()

  const varRegex = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;}\n]{1,120})/g
  for (const match of cssCorpus.matchAll(varRegex)) {
    const varName = match[1]
    const rawVal = match[2].trim()
    if (!declaredVars.has(varName) && rawVal) {
      declaredVars.set(varName, rawVal)
    }
  }

  for (const [varName, rawVal] of declaredVars) {
    const matchedSlot = matchCssVarToSlot(varName)
    if (!matchedSlot) continue
    const resolvedVal = resolveCssVarChain(rawVal, declaredVars)
    const parsed = parseCssColor(resolvedVal)
    const hex = normalizeHex(resolvedVal)
    if (!parsed || parsed.a < 0.2 || !hex) continue
    const existing = slotHits.get(matchedSlot.slot)
    if (!existing || matchedSlot.confidence > existing.confidence) {
      slotHits.set(matchedSlot.slot, {
        hex,
        sourceVar: varName,
        confidence: matchedSlot.confidence
      })
      customerAliases[varName] = matchedSlot.slot
    }
  }

  // Fallback scan on body/html background & text colors + vibrant accent colors
  const bodyBlockRegex = /(?:^|[\s,}])(?:body|html)\s*\{([^}]{1,1500})\}/gi
  for (const match of cssCorpus.matchAll(bodyBlockRegex)) {
    const block = match[1] ?? ""
    if (!slotHits.has("bg.canvas")) {
      const bodyBgVal = /background(?:-color)?\s*:\s*([^;}\n]+)/i.exec(block)?.[1]
      if (bodyBgVal) {
        const resolved = resolveCssVarChain(bodyBgVal.trim(), declaredVars)
        const parsed = parseCssColor(resolved)
        const hex = normalizeHex(resolved)
        if (parsed && parsed.a > 0.5 && hex) {
          slotHits.set("bg.canvas", { hex, confidence: 0.78 })
        }
      }
    }
    if (!slotHits.has("fg.default")) {
      const bodyFgVal = /(?:^|[;\s])color\s*:\s*([^;}\n]+)/i.exec(block)?.[1]
      if (bodyFgVal) {
        const resolved = resolveCssVarChain(bodyFgVal.trim(), declaredVars)
        const parsed = parseCssColor(resolved)
        const hex = normalizeHex(resolved)
        if (parsed && parsed.a > 0.5 && hex) {
          slotHits.set("fg.default", { hex, confidence: 0.78 })
        }
      }
    }
  }

  // Extract vibrant accent color from button/link rules, <meta name="theme-color">, or most frequent saturated hex
  if (!slotHits.has("accent.default")) {
    const ctaBlock =
      /(?:button|\.btn|\.button|a\b|\[class\*=["']primary["']\])[^{]*\{([^}]{1,1000})\}/i.exec(
        cssCorpus
      )?.[1] ?? ""
    const ctaColor =
      /background(?:-color)?\s*:\s*([^;}\n]+)/i.exec(ctaBlock)?.[1] ??
      /(?:^|[;\s])color\s*:\s*([^;}\n]+)/i.exec(ctaBlock)?.[1]
    const resolvedCta = ctaColor ? resolveCssVarChain(ctaColor.trim(), declaredVars) : ""
    const parsedCta = resolvedCta ? parseCssColor(resolvedCta) : null
    const ctaHex = resolvedCta ? normalizeHex(resolvedCta) : null
    const ctaChroma = parsedCta
      ? Math.max(parsedCta.r, parsedCta.g, parsedCta.b) - Math.min(parsedCta.r, parsedCta.g, parsedCta.b)
      : 0
    if (parsedCta && parsedCta.a > 0.5 && ctaHex && ctaChroma >= 35) {
      slotHits.set("accent.default", { hex: ctaHex, confidence: 0.74 })
    } else if (themeColorHex) {
      slotHits.set("accent.default", { hex: themeColorHex, confidence: 0.76 })
    } else {
      // Pick the most frequent saturated hex literal in stylesheets as the primary brand accent
      const hexCounts = new Map<string, number>()
      const hexMatches = cssCorpus.match(/#[0-9a-fA-F]{6}\b/g) ?? []
      for (const candidate of hexMatches) {
        const parsed = parseCssColor(candidate)
        const hex = normalizeHex(candidate)
        if (!parsed || !hex) continue
        const max = Math.max(parsed.r, parsed.g, parsed.b)
        const min = Math.min(parsed.r, parsed.g, parsed.b)
        if (max - min >= 55 && hex !== "#FFFFFF" && hex !== "#000000") {
          hexCounts.set(hex, (hexCounts.get(hex) ?? 0) + 1)
        }
      }
      let bestHex: string | null = null
      let bestCount = 0
      for (const [hex, count] of hexCounts) {
        if (count > bestCount) {
          bestCount = count
          bestHex = hex
        }
      }
      if (bestHex) {
        slotHits.set("accent.default", { hex: bestHex, confidence: 0.7 })
      }
    }
  }

  const rawCanvas = slotHits.get("bg.canvas")?.hex ?? (themeColorHex && isDarkHex(themeColorHex) ? themeColorHex : "#FFFFFF")
  const detectedKind: "dark" | "light" = isDarkHex(rawCanvas) ? "dark" : "light"
  const isDark = detectedKind === "dark"

  const bgCanvas = rawCanvas
  const bgPanel =
    slotHits.get("bg.panel")?.hex ?? (isDark ? shiftLightness(bgCanvas, 0.04) : "#FFFFFF")
  const bgSubtle =
    slotHits.get("bg.subtle")?.hex ?? (isDark ? shiftLightness(bgPanel, 0.04) : "#F1F5F9")
  const bgMuted =
    slotHits.get("bg.muted")?.hex ?? (isDark ? shiftLightness(bgSubtle, 0.04) : "#E2E8F0")

  const fgStrong = slotHits.get("fg.strong")?.hex ?? (isDark ? "#F8FAFC" : "#090C10")
  const fgDefault = slotHits.get("fg.default")?.hex ?? (isDark ? "#E6EDF3" : "#0F172A")
  const fgMuted = slotHits.get("fg.muted")?.hex ?? (isDark ? "#94A3B8" : "#475569")
  const fgSubtle = slotHits.get("fg.subtle")?.hex ?? (isDark ? "#738190" : "#64748B")

  const borderDefault = slotHits.get("border.default")?.hex ?? (isDark ? "#222B36" : "#CBD5E1")
  const borderSubtle =
    slotHits.get("border.subtle")?.hex ??
    (isDark ? shiftLightness(borderDefault, -0.04) : "#E2E8F0")
  const borderStrong =
    slotHits.get("border.strong")?.hex ??
    (isDark ? shiftLightness(borderDefault, 0.08) : "#94A3B8")

  const accentDefault = slotHits.get("accent.default")?.hex ?? (isDark ? "#10B981" : "#047857")
  const accentHover =
    slotHits.get("accent.hover")?.hex ??
    (isDark ? shiftLightness(accentDefault, 0.08) : shiftLightness(accentDefault, -0.07))
  const accentFg =
    slotHits.get("accent.fg")?.hex ??
    (relativeLuminanceFromHex(accentDefault) > 0.34 ? "#090C10" : "#FFFFFF")
  const parsedAccent = parseCssColor(accentDefault)
  const accentSubtleHex = compositeOver(
    parsedAccent ? { ...parsedAccent, a: isDark ? 0.14 : 0.1 } : { r: 16, g: 185, b: 129, a: 0.14 },
    bgPanel
  )

  const build = (slot: SemanticSlot, hex: string, cssValue?: string) => {
    const hit = slotHits.get(slot)
    return makeToken(slot, hex, {
      sourceVar: hit?.sourceVar,
      cssValue,
      confidence: hit?.confidence ?? 0.65
    })
  }

  const tokens: ModeTokens = {
    "bg.canvas": build("bg.canvas", bgCanvas),
    "bg.panel": build("bg.panel", bgPanel),
    "bg.subtle": build("bg.subtle", bgSubtle),
    "bg.muted": build("bg.muted", bgMuted),
    "fg.strong": build("fg.strong", fgStrong),
    "fg.default": build("fg.default", fgDefault),
    "fg.muted": build("fg.muted", fgMuted),
    "fg.subtle": build("fg.subtle", fgSubtle),
    "border.subtle": build("border.subtle", borderSubtle),
    "border.default": build("border.default", borderDefault),
    "border.strong": build("border.strong", borderStrong),
    "accent.default": build("accent.default", accentDefault),
    "accent.hover": build("accent.hover", accentHover),
    "accent.subtle": build(
      "accent.subtle",
      accentSubtleHex,
      rgbaSubtleString(accentDefault, isDark ? 0.14 : 0.1)
    ),
    "accent.fg": build("accent.fg", accentFg)
  }

  const fontMatch = /font-family\s*:\s*([^;}\n]{3,120})/i.exec(cssCorpus)?.[1]
  const sansFont = sanitizeFontFamily(
    fontMatch,
    "'Public Sans', ui-sans-serif, system-ui, sans-serif"
  )
  const monoMatch = /--font-mono\s*:\s*([^;}\n]{3,120})/i.exec(cssCorpus)?.[1]
  const monoFont = sanitizeFontFamily(
    monoMatch,
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
  )

  const radiusMatch = /border-radius\s*:\s*(\d+(?:\.\d+)?px)/i.exec(cssCorpus)?.[1]
  const mdPx = radiusMatch ? Number.parseFloat(radiusMatch) : 6
  const radii =
    Number.isFinite(mdPx) && mdPx <= 1
      ? { xs: "0px", sm: "0px", md: "0px", lg: "0px" }
      : Number.isFinite(mdPx) && mdPx >= 10
        ? { xs: "4px", sm: "6px", md: "10px", lg: "14px" }
        : { xs: "2px", sm: "4px", md: `${Math.round(mdPx || 6)}px`, lg: "8px" }

  return {
    detectedKind,
    tokens,
    customerAliases,
    typography: {
      display: sansFont,
      heading: sansFont,
      sans: sansFont,
      mono: monoFont
    },
    radii
  }
}

export async function extractBrandFromUrlHttp(
  rawUrl: string,
  options: UrlExtractOptions = {}
): Promise<{
  brandSpec: BrandSpec
  inventory: InventoryReport
  contrastAudit: ContrastAuditEntry[]
}> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const { finalUrl, text: html } = await fetchSafeText(rawUrl, {
    allowLocal: options.allowLocal,
    lookup: options.lookup,
    timeoutMs: Math.min(timeoutMs, 10_000),
    maxBytes: MAX_HTTP_HTML_BYTES,
    accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.1"
  })

  const { inlineCss, stylesheetUrls, themeColorHex } = extractCssFromHtml(html, finalUrl)

  const externalStyles = await Promise.all(
    stylesheetUrls.map(async (sheetUrl) => {
      try {
        const res = await fetchSafeText(sheetUrl, {
          allowLocal: options.allowLocal,
          lookup: options.lookup,
          timeoutMs: Math.min(timeoutMs, 6_000),
          maxBytes: MAX_HTTP_CSS_BYTES,
          accept: "text/css,*/*;q=0.1"
        })
        return res.text
      } catch {
        return ""
      }
    })
  )

  const cssCorpus = [inlineCss, ...externalStyles].join("\n")
  const captured = buildModeFromCssCorpus(cssCorpus, themeColorHex)

  const darkTokens =
    captured.detectedKind === "dark"
      ? captured.tokens
      : deriveCompanionMode(captured.tokens, "dark")
  const lightTokens =
    captured.detectedKind === "light"
      ? captured.tokens
      : deriveCompanionMode(captured.tokens, "light")

  const auditedDark = auditAndRepairMode(darkTokens, "dark")
  const auditedLight = auditAndRepairMode(lightTokens, "light")

  const brandSpec = BrandSpecSchema.parse({
    version: 1,
    source: {
      kind: "url",
      value: finalUrl.toString(),
      capturedAt: new Date().toISOString(),
      nativeModes: [captured.detectedKind]
    },
    modes: {
      dark: auditedDark.mode,
      light: auditedLight.mode
    },
    typography: captured.typography,
    radii: captured.radii,
    shadows: {
      elevated: "0 12px 32px rgba(0, 0, 0, 0.32)"
    },
    customerAliases: captured.customerAliases
  })

  return {
    brandSpec,
    inventory: {
      detectedLibraries: [],
      filesScanned: 1 + externalStyles.filter(Boolean).length,
      matched: [],
      gaps: []
    },
    contrastAudit: [...auditedDark.audit, ...auditedLight.audit]
  }
}

export async function extractBrandFromUrl(
  rawUrl: string,
  options: UrlExtractOptions = {}
): Promise<{
  brandSpec: BrandSpec
  inventory: InventoryReport
  contrastAudit: ContrastAuditEntry[]
}> {
  const safeUrl = await assertSafePublicUrl(rawUrl, {
    allowLocal: options.allowLocal,
    lookup: options.lookup
  })

  if (options.preferHttpFallback || process.env.VERCEL === "1") {
    return extractBrandFromUrlHttp(safeUrl.toString(), options)
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS

  let browser: Browser
  try {
    const playwrightModule = "playwright"
    const pw = (await import(playwrightModule)) as typeof import("playwright")
    const executablePath = resolveChromiumExecutablePath(pw.chromium)
    browser = await pw.chromium.launch({
      headless: true,
      ...(executablePath
        ? {
            executablePath,
            args: ["--no-sandbox", "--disable-setuid-sandbox"]
          }
        : {})
    })
  } catch {
    // Serverless runtimes (e.g. Vercel Functions) do not bundle Chromium; fall back to SSRF-safe HTTP/CSS extraction.
    return extractBrandFromUrlHttp(safeUrl.toString(), options)
  }
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 }
    })
    const page = await context.newPage()

    // Guard every outgoing navigation/redirect/sub-request against private network SSRF
    await page.route("**/*", async (route) => {
      const reqUrl = route.request().url()
      if (reqUrl.startsWith("data:") || reqUrl.startsWith("blob:") || reqUrl.startsWith("about:")) {
        await route.continue()
        return
      }
      try {
        await assertSafePublicUrl(reqUrl, {
          allowLocal: options.allowLocal,
          lookup: options.lookup
        })
      } catch {
        await route.abort("blockedbyclient")
        return
      }

      try {
        const response = await route.fetch({ timeout: timeoutMs })
        const contentLength = Number.parseInt(response.headers()["content-length"] ?? "0", 10)
        if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_BYTES) {
          await route.abort("blockedbyclient")
          return
        }
        await route.fulfill({ response })
      } catch {
        await route.continue()
      }
    })

    await page.goto(safeUrl.toString(), {
      waitUntil: "networkidle",
      timeout: timeoutMs
    })

    const cdp = await context.newCDPSession(page)
    await cdp.send("DOM.enable")
    await cdp.send("CSS.enable")

    const darkCapture = await captureForColorScheme(page, cdp, "dark")
    const lightCapture = await captureForColorScheme(page, cdp, "light")

    // Check mobile viewport briefly for any additional radii/widget signals
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForTimeout(80)

    const nativeModesSet = new Set<"dark" | "light">()
    let darkTokens: ModeTokens
    let lightTokens: ModeTokens

    const supportsBoth = darkCapture.detectedKind !== lightCapture.detectedKind
    if (supportsBoth) {
      nativeModesSet.add("dark")
      nativeModesSet.add("light")
      darkTokens = darkCapture.detectedKind === "dark" ? darkCapture.tokens : lightCapture.tokens
      lightTokens = lightCapture.detectedKind === "light" ? lightCapture.tokens : darkCapture.tokens
    } else if (darkCapture.detectedKind === "dark") {
      nativeModesSet.add("dark")
      darkTokens = darkCapture.tokens
      lightTokens = deriveCompanionMode(darkTokens, "light")
    } else {
      nativeModesSet.add("light")
      lightTokens = lightCapture.tokens
      darkTokens = deriveCompanionMode(lightTokens, "dark")
    }

    const auditedDark = auditAndRepairMode(darkTokens, "dark")
    const auditedLight = auditAndRepairMode(lightTokens, "light")

    const customerAliases: Record<string, SemanticSlot> = {
      ...darkCapture.customerAliases,
      ...lightCapture.customerAliases
    }

    const primaryCapture = darkCapture.detectedKind === "dark" ? darkCapture : lightCapture

    const brandSpec = BrandSpecSchema.parse({
      version: 1,
      source: {
        kind: "url",
        value: safeUrl.toString(),
        capturedAt: new Date().toISOString(),
        nativeModes: Array.from(nativeModesSet)
      },
      modes: {
        dark: auditedDark.mode,
        light: auditedLight.mode
      },
      typography: primaryCapture.typography,
      radii: primaryCapture.radii,
      shadows: primaryCapture.shadows,
      customerAliases
    })

    const roleToForgekitId: Record<string, string> = {
      dialog: "dialog",
      tabs: "tabs",
      combobox: "combobox",
      menu: "menu",
      switch: "switch",
      accordion: "accordion",
      table: "table",
      navigation: "sidebar-nav"
    }

    const matched = primaryCapture.domWidgetHints
      .filter((hint) => Boolean(roleToForgekitId[hint.role]))
      .map((hint) => ({
        sourceName: `DOM [role="${hint.role}"]`,
        sourcePackage: "dom",
        forgekitId: roleToForgekitId[hint.role],
        forgekitKind: "component" as const,
        occurrences: hint.count,
        files: [hint.sampleSelector],
        migrationNotes: `Detected ${hint.count} rendered "${hint.role}" pattern(s); maps directly to ForgeKit "${roleToForgekitId[hint.role]}".`
      }))

    const gaps: ComponentGap[] = []

    return {
      brandSpec,
      inventory: {
        detectedLibraries: [],
        filesScanned: 1,
        matched,
        gaps
      },
      contrastAudit: [...auditedDark.audit, ...auditedLight.audit]
    }
  } finally {
    await browser.close()
  }
}
