import { useCallback, useEffect, useState } from "react"
import { useThemeBuilderStyleSheet } from "../features/theme-builder/hooks"
import {
    normalizePathname,
    parsePathnameRoute,
    pathnameForDocsRoute,
    publicPathHashSync,
    resolveLocationRoute,
    serializeDocsRoute
} from "../shared/routing/docs-route"
import { DEFAULT_THEME_CONFIG } from "../shared/theme/theme-presets"
import type {
    AccentPresetId,
    DocsRoute,
    NeutralPresetId,
    RadiusScaleId,
    ThemeBuilderConfig,
    ThemeMode,
    TypographyPresetId
} from "../shared/types/design-system"
import { THEME_BUILDER_STORAGE_KEY, THEME_STORAGE_KEY } from "./consts"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isNeutralPresetId(value: unknown): value is NeutralPresetId {
  return value === "obsidian" || value === "slate" || value === "zinc" || value === "stone"
}

function isAccentPresetId(value: unknown): value is AccentPresetId {
  return (
    value === "emerald" ||
    value === "cobalt" ||
    value === "amber" ||
    value === "rose" ||
    value === "violet" ||
    value === "custom"
  )
}

function isRadiusScaleId(value: unknown): value is RadiusScaleId {
  return value === "none" || value === "sm" || value === "md" || value === "lg"
}

function isTypographyPresetId(value: unknown): value is TypographyPresetId {
  return value === "obsidian" || value === "editorial" || value === "technical"
}

function loadInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === "light" || stored === "obsidian") {
      return stored
    }
  } catch {
    // Ignore storage access errors
  }
  return "obsidian"
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.classList.toggle("dark", theme === "obsidian")
    root.classList.toggle("light", theme === "light")
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage quota errors
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "obsidian" ? "light" : "obsidian"))
  }, [])

  return { theme, setTheme, toggleTheme }
}

function loadInitialThemeConfig(): ThemeBuilderConfig {
  try {
    const raw = window.localStorage.getItem(THEME_BUILDER_STORAGE_KEY)
    if (!raw) return DEFAULT_THEME_CONFIG
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) {
      return DEFAULT_THEME_CONFIG
    }
    return {
      neutral: isNeutralPresetId(parsed.neutral) ? parsed.neutral : DEFAULT_THEME_CONFIG.neutral,
      accent: isAccentPresetId(parsed.accent) ? parsed.accent : DEFAULT_THEME_CONFIG.accent,
      customAccentHex:
        typeof parsed.customAccentHex === "string"
          ? parsed.customAccentHex
          : DEFAULT_THEME_CONFIG.customAccentHex,
      radius: isRadiusScaleId(parsed.radius) ? parsed.radius : DEFAULT_THEME_CONFIG.radius,
      typography: isTypographyPresetId(parsed.typography)
        ? parsed.typography
        : DEFAULT_THEME_CONFIG.typography,
      applyGlobally:
        typeof parsed.applyGlobally === "boolean"
          ? parsed.applyGlobally
          : DEFAULT_THEME_CONFIG.applyGlobally,
      packageName:
        typeof parsed.packageName === "string"
          ? parsed.packageName
          : DEFAULT_THEME_CONFIG.packageName,
      includeLightTheme:
        typeof parsed.includeLightTheme === "boolean"
          ? parsed.includeLightTheme
          : DEFAULT_THEME_CONFIG.includeLightTheme,
      enforceZeroInlineStyles:
        typeof parsed.enforceZeroInlineStyles === "boolean"
          ? parsed.enforceZeroInlineStyles
          : DEFAULT_THEME_CONFIG.enforceZeroInlineStyles
    }
  } catch {
    return DEFAULT_THEME_CONFIG
  }
}

export function useThemeBuilderConfig(isThemeBuilderRoute: boolean) {
  const [config, setConfig] = useState<ThemeBuilderConfig>(loadInitialThemeConfig)

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_BUILDER_STORAGE_KEY, JSON.stringify(config))
    } catch {
      // Ignore storage quota errors
    }
  }, [config])

  useThemeBuilderStyleSheet(config, isThemeBuilderRoute)

  return { config, setConfig }
}

function writePublicPathHash(): void {
  const nextUrl = publicPathHashSync(window.location)
  if (!nextUrl) {
    return
  }
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (current !== nextUrl) {
    window.history.replaceState(window.history.state, "", nextUrl)
  }
}

export function useDocsRoute() {
  const [route, setRoute] = useState<DocsRoute>(() => resolveLocationRoute(window.location))

  useEffect(() => {
    writePublicPathHash()
    const applyLocation = () => {
      writePublicPathHash()
      setRoute(resolveLocationRoute(window.location))
    }
    window.addEventListener("hashchange", applyLocation)
    window.addEventListener("popstate", applyLocation)
    return () => {
      window.removeEventListener("hashchange", applyLocation)
      window.removeEventListener("popstate", applyLocation)
    }
  }, [])

  const navigate = useCallback((next: DocsRoute) => {
    const nextHash = serializeDocsRoute(next)
    const nextPath = pathnameForDocsRoute(next)
    const currentPath = normalizePathname(window.location.pathname)
    setRoute(next)
    // Only rewrite pathname on real app paths (`/` or dedicated public routes).
    // Storybook/Vitest Browser keep their host path (`/iframe.html`, tester URL, etc.).
    // Prefer history.pushState over `location.hash =` so `<base target="_parent">` cannot
    // escape the preview after aria-current already updates (CI sb-nopreview symptom).
    const onAppPath = currentPath === "/" || parsePathnameRoute(currentPath) !== null
    const pathForUrl = onAppPath && currentPath !== nextPath ? nextPath : currentPath
    const search =
      pathForUrl === currentPath
        ? window.location.search
        : next.kind === "keys" && currentPath === "/keys"
          ? window.location.search
          : ""
    const nextUrl = `${pathForUrl}${search}${nextHash}`
    const currentUrl = `${currentPath}${window.location.search}${window.location.hash}`
    if (currentUrl !== nextUrl) {
      window.history.pushState(window.history.state, "", nextUrl)
    }
    window.scrollTo({ top: 0 })
  }, [])

  return { route, navigate }
}

export function useCommandPaletteShortcut(onToggle: () => void) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onToggle()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onToggle])
}
