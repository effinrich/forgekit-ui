import type { ThemeBuilderConfig } from "../../shared/types/design-system"

export interface SavedThemePreset {
  id: string
  name: string
  savedAt: string
  config: ThemeBuilderConfig
}
