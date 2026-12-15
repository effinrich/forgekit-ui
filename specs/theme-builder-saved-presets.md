# Theme Builder LocalStorage Presets Specification (SDD)

## Goal
Allow users in `ThemeBuilderView` to save named custom `ThemeBuilderConfig` presets to `window.localStorage`, hydrate saved presets automatically on mount/reload, load any saved preset back into the live customizer and exporter, overwrite an existing preset by name, and delete saved presets.

## Scope
- `src/features/theme-builder/types.ts` — `SavedThemePreset` type definition.
- `src/features/theme-builder/consts.ts` — `SAVED_THEME_PRESETS_STORAGE_KEY` (`"forgekit-saved-theme-presets-v1"`).
- `src/features/theme-builder/hooks.ts` — `useSavedThemePresets` hook with runtime schema validation (zero `any` or unchecked casts) and `useEffect` `localStorage` persistence.
- `src/features/theme-builder/theme-builder-view/partials/saved-theme-presets-panel.tsx` — single-component UI panel for naming, saving, loading, and deleting presets.
- `src/features/theme-builder/theme-builder-view/theme-builder-view.tsx` — integrates `useSavedThemePresets` and `SavedThemePresetsPanel`.

## Acceptance Criteria
1. **Save to LocalStorage**: Entering a preset name (or falling back to `<packageSlug>-<neutral>-<accent>`) and clicking `Save Current Theme` (or `Save Preset`) persists a validated `SavedThemePreset` entry under `forgekit-saved-theme-presets-v1` in `window.localStorage`. Saving with an existing preset name updates that preset in place without duplicates.
2. **Hydrate on Mount**: When `ThemeBuilderView` mounts with existing valid presets in `window.localStorage`, all saved presets render immediately without user interaction; malformed JSON or invalid fields fall back safely without throwing.
3. **Load Preset**: Clicking `Load preset <name>` restores all `ThemeBuilderConfig` properties (`neutral`, `accent`, `customAccentHex`, `radius`, `typography`, `applyGlobally`, `packageName`, `includeLightTheme`, `enforceZeroInlineStyles`), updates the live preview override stylesheet, and updates exported artifact filenames/code.
4. **Delete Preset**: Clicking `Delete preset <name>` removes the preset from state and updates `window.localStorage`.
5. **Repo Gates**: `validate:arch` (`useEffect` confined to `hooks.ts`, one React component per file), `oxfmt --check`, `oxlint --deny-warnings`, `tsc --noEmit`, `vite build`, and Storybook Chromium tests pass with 0 errors and 0 warnings.
