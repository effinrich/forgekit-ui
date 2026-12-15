import { useEffect } from "react"
import { buildThemeOverrideCss } from "../../shared/theme/theme-presets"
import type { ThemeBuilderConfig, TypographyPresetId } from "../../shared/types/design-system"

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
