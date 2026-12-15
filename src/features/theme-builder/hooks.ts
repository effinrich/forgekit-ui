import { useCallback, useEffect, useState } from "react"
import {
  DEFAULT_THEME_CONFIG,
  buildThemeOverrideCss,
  getPresetSlug
} from "../../shared/theme/theme-presets"
import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  ThemeBuilderConfig,
  TypographyPresetId
} from "../../shared/types/design-system"
import { SAVED_THEME_PRESETS_STORAGE_KEY } from "./consts"
import type { SavedThemePreset } from "./types"

const STYLE_ELEMENT_ID = "forgekit-theme-overrides"
const FONT_LINK_ID = "forgekit-theme-fonts"

/** Fonts already loaded via index.html for the Obsidian default pairing. */
const CRITICAL_FONT_FAMILIES = new Set(["Plus Jakarta Sans", "Public Sans", "JetBrains Mono"])

const TYPOGRAPHY_EXTRA_FONTS: Record<TypographyPresetId, string[]> = {
  obsidian: [],
  editorial: ["Bricolage Grotesque", "DM Sans"],
  technical: ["Manrope"]
}

function ensureThemeFonts(typography: TypographyPresetId) {
  const families = TYPOGRAPHY_EXTRA_FONTS[typography].filter(
    (family) => !CRITICAL_FONT_FAMILIES.has(family)
  )
  const existing = document.getElementById(FONT_LINK_ID)

  if (families.length === 0) {
    existing?.remove()
    return
  }

  const href = `https://fonts.googleapis.com/css2?${families
    .map((family) => `family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@400;500;600;700`)
    .join("&")}&display=swap`

  if (existing instanceof HTMLLinkElement) {
    if (existing.href !== href) {
      existing.href = href
    }
    return
  }

  const link = document.createElement("link")
  link.id = FONT_LINK_ID
  link.rel = "stylesheet"
  link.href = href
  document.head.appendChild(link)
}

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

function parseThemeBuilderConfig(raw: unknown): ThemeBuilderConfig | null {
  if (!isRecord(raw)) {
    return null
  }
  return {
    neutral: isNeutralPresetId(raw.neutral) ? raw.neutral : DEFAULT_THEME_CONFIG.neutral,
    accent: isAccentPresetId(raw.accent) ? raw.accent : DEFAULT_THEME_CONFIG.accent,
    customAccentHex:
      typeof raw.customAccentHex === "string"
        ? raw.customAccentHex
        : DEFAULT_THEME_CONFIG.customAccentHex,
    radius: isRadiusScaleId(raw.radius) ? raw.radius : DEFAULT_THEME_CONFIG.radius,
    typography: isTypographyPresetId(raw.typography)
      ? raw.typography
      : DEFAULT_THEME_CONFIG.typography,
    applyGlobally:
      typeof raw.applyGlobally === "boolean"
        ? raw.applyGlobally
        : DEFAULT_THEME_CONFIG.applyGlobally,
    packageName:
      typeof raw.packageName === "string" ? raw.packageName : DEFAULT_THEME_CONFIG.packageName,
    includeLightTheme:
      typeof raw.includeLightTheme === "boolean"
        ? raw.includeLightTheme
        : DEFAULT_THEME_CONFIG.includeLightTheme,
    enforceZeroInlineStyles:
      typeof raw.enforceZeroInlineStyles === "boolean"
        ? raw.enforceZeroInlineStyles
        : DEFAULT_THEME_CONFIG.enforceZeroInlineStyles
  }
}

function parseSavedThemePreset(raw: unknown): SavedThemePreset | null {
  if (!isRecord(raw)) {
    return null
  }
  if (typeof raw.id !== "string" || !raw.id.trim()) {
    return null
  }
  if (typeof raw.name !== "string" || !raw.name.trim()) {
    return null
  }
  const config = parseThemeBuilderConfig(raw.config)
  if (!config) {
    return null
  }
  return {
    id: raw.id,
    name: raw.name.trim(),
    savedAt: typeof raw.savedAt === "string" ? raw.savedAt : new Date(0).toISOString(),
    config
  }
}

function loadSavedPresets(storageKey: string): SavedThemePreset[] {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) {
      return []
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }
    const valid: SavedThemePreset[] = []
    for (const item of parsed) {
      const preset = parseSavedThemePreset(item)
      if (preset) {
        valid.push(preset)
      }
    }
    return valid
  } catch {
    return []
  }
}

function createPresetId(name: string): string {
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "preset"
  return `${slug}-${Date.now().toString(36)}`
}

export function useSavedThemePresets(storageKey = SAVED_THEME_PRESETS_STORAGE_KEY) {
  const [presets, setPresets] = useState<SavedThemePreset[]>(() => loadSavedPresets(storageKey))

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(presets))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [presets, storageKey])

  const savePreset = useCallback(
    (rawName: string, config: ThemeBuilderConfig): SavedThemePreset => {
      const normalizedPkg = config.packageName.trim() || "forgekit-ui"
      const normalizedConfig: ThemeBuilderConfig = {
        ...config,
        packageName: normalizedPkg
      }
      const fallbackName = `${getPresetSlug(normalizedPkg)}-${normalizedConfig.neutral}-${normalizedConfig.accent}`
      const cleanName = rawName.trim() || fallbackName
      const nowIso = new Date().toISOString()

      let savedEntry: SavedThemePreset = {
        id: createPresetId(cleanName),
        name: cleanName,
        savedAt: nowIso,
        config: normalizedConfig
      }

      setPresets((prev) => {
        const matchIndex = prev.findIndex(
          (item) => item.name.toLowerCase() === cleanName.toLowerCase()
        )
        if (matchIndex === -1) {
          return [savedEntry, ...prev]
        }
        const existing = prev[matchIndex]
        savedEntry = {
          id: existing.id,
          name: cleanName,
          savedAt: nowIso,
          config: normalizedConfig
        }
        const remaining = prev.filter((_, idx) => idx !== matchIndex)
        return [savedEntry, ...remaining]
      })

      return savedEntry
    },
    []
  )

  const deletePreset = useCallback((presetId: string) => {
    setPresets((prev) => prev.filter((item) => item.id !== presetId))
  }, [])

  return {
    presets,
    savePreset,
    deletePreset
  }
}

export function useThemeBuilderStyleSheet(config: ThemeBuilderConfig, active: boolean) {
  useEffect(() => {
    const existing = document.getElementById(STYLE_ELEMENT_ID)

    if (!active && !config.applyGlobally) {
      if (existing) {
        existing.remove()
      }
      return undefined
    }

    ensureThemeFonts(config.typography)

    const styleEl =
      existing instanceof HTMLStyleElement
        ? existing
        : (() => {
            const created = document.createElement("style")
            created.id = STYLE_ELEMENT_ID
            document.head.appendChild(created)
            return created
          })()

    const scope = config.applyGlobally ? "global" : "preview"
    styleEl.textContent = buildThemeOverrideCss(config, scope)

    return () => {
      if (!config.applyGlobally) {
        const node = document.getElementById(STYLE_ELEMENT_ID)
        if (node) {
          node.remove()
        }
      }
    }
  }, [config, active])
}
