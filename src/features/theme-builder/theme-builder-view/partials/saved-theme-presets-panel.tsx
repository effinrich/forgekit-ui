import { BookmarkPlus, Trash2, Upload } from "lucide-react"
import { css } from "styled-system/css"
import type { ThemeBuilderConfig } from "../../../../shared/types/design-system"
import { Button, Heading, Input, Text } from "../../../../shared/ui"
import type { SavedThemePreset } from "../../types"

export interface SavedThemePresetsPanelProps {
  presets: readonly SavedThemePreset[]
  currentConfig: ThemeBuilderConfig
  presetName: string
  onPresetNameChange: (next: string) => void
  onSaveCurrent: () => void
  onLoadPreset: (preset: SavedThemePreset) => void
  onDeletePreset: (preset: SavedThemePreset) => void
}

const panelRoot = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})

const headerRow = css({
  display: "flex",
  flexDirection: { base: "column", md: "row" },
  alignItems: { base: "flex-start", md: "center" },
  justifyContent: "space-between",
  gap: "3"
})

const saveFormRow = css({
  display: "flex",
  flexDirection: { base: "column", sm: "row" },
  alignItems: { base: "stretch", sm: "center" },
  gap: "2",
  w: { base: "full", md: "auto" }
})

const nameInputStyle = css({
  w: { base: "full", sm: "64" }
})

const presetList = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "repeat(2, minmax(0, 1fr))" },
  gap: "3"
})

const presetRowBase = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  p: "3",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  bg: "bg.canvas"
})

const presetRowActive = css({
  borderColor: "accent.default"
})

const presetRowIdle = css({
  borderColor: "border.default"
})

const presetInfo = css({
  display: "flex",
  flexDirection: "column",
  gap: "1",
  minW: "0"
})

const presetTitle = css({
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
})

const presetMeta = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "1.5",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const activeLabel = css({
  color: "accent.hover",
  fontWeight: "600"
})

const rowActions = css({
  display: "flex",
  alignItems: "center",
  gap: "1.5",
  flexShrink: 0
})

const emptyNote = css({
  p: "3",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "dashed",
  borderColor: "border.default",
  bg: "bg.canvas",
  fontSize: "xs",
  color: "fg.muted"
})

const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

function configsMatch(a: ThemeBuilderConfig, b: ThemeBuilderConfig): boolean {
  return (
    a.neutral === b.neutral &&
    a.accent === b.accent &&
    (a.accent !== "custom" ||
      a.customAccentHex.toLowerCase() === b.customAccentHex.toLowerCase()) &&
    a.radius === b.radius &&
    a.typography === b.typography &&
    a.packageName.trim() === b.packageName.trim() &&
    a.includeLightTheme === b.includeLightTheme &&
    a.enforceZeroInlineStyles === b.enforceZeroInlineStyles
  )
}

export function SavedThemePresetsPanel({
  presets,
  currentConfig,
  presetName,
  onPresetNameChange,
  onSaveCurrent,
  onLoadPreset,
  onDeletePreset
}: SavedThemePresetsPanelProps) {
  return (
    <section id="saved-presets" aria-label="Saved theme presets" className={panelRoot}>
      <div className={headerRow}>
        <div>
          <Heading size="sm">Saved Theme Presets ({presets.length})</Heading>
          <Text size="xs" tone="muted">
            Store named custom presets in browser local storage and switch between them at any time.
          </Text>
        </div>

        <form
          className={saveFormRow}
          onSubmit={(event) => {
            event.preventDefault()
            onSaveCurrent()
          }}
        >
          <Input
            size="sm"
            value={presetName}
            onChange={(event) => onPresetNameChange(event.target.value)}
            placeholder="Preset name (e.g. Acme Amber)"
            aria-label="Custom preset name"
            className={nameInputStyle}
          />
          <Button type="submit" variant="solid" size="sm">
            <BookmarkPlus className={iconSm} aria-hidden="true" />
            <span>Save Current Theme</span>
          </Button>
        </form>
      </div>

      {presets.length === 0 ? (
        <div className={emptyNote}>
          No saved presets yet. Enter a name above and click Save Current Theme to store your
          configuration in local storage.
        </div>
      ) : (
        <div className={presetList}>
          {presets.map((preset) => {
            const isActive = configsMatch(preset.config, currentConfig)
            const accentSummary =
              preset.config.accent === "custom"
                ? preset.config.customAccentHex
                : preset.config.accent
            return (
              <article
                key={preset.id}
                className={`${presetRowBase} ${isActive ? presetRowActive : presetRowIdle}`}
              >
                <div className={presetInfo}>
                  <span className={presetTitle}>{preset.name}</span>
                  <div className={presetMeta}>
                    <span>{preset.config.neutral}</span>
                    <span aria-hidden="true">·</span>
                    <span>{accentSummary}</span>
                    <span aria-hidden="true">·</span>
                    <span>radius {preset.config.radius}</span>
                    <span aria-hidden="true">·</span>
                    <span>{preset.config.packageName}</span>
                    {isActive ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={activeLabel}>Active</span>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className={rowActions}>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={`Load preset ${preset.name}`}
                    onClick={() => onLoadPreset(preset)}
                  >
                    <Upload className={iconSm} aria-hidden="true" />
                    <span>Load</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Delete preset ${preset.name}`}
                    onClick={() => onDeletePreset(preset)}
                  >
                    <Trash2 className={iconSm} aria-hidden="true" />
                    <span>Delete</span>
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
