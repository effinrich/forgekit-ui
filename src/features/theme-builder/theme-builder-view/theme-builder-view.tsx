import { useState } from "react"
import { Check, Copy, Download, RotateCcw } from "lucide-react"
import { css } from "styled-system/css"
import {
  ACCENT_PRESETS,
  DEFAULT_THEME_CONFIG,
  NEUTRAL_PRESETS,
  RADIUS_PRESETS,
  TYPOGRAPHY_PRESETS,
  exportCssVariables,
  exportDtcgJson,
  exportPandaPresetTs,
  getPresetSlug
} from "../../../shared/theme/theme-presets"
import type {
  AccentPresetId,
  NeutralPresetId,
  RadiusScaleId,
  ThemeBuilderConfig,
  TypographyPresetId
} from "../../../shared/types/design-system"
import {
  Button,
  Clipboard,
  ColorPicker,
  DownloadTrigger,
  SegmentGroup,
  Switch,
  Tabs,
  parseColor
} from "../../../shared/ui"
import { useSavedThemePresets } from "../hooks"
import type { SavedThemePreset } from "../types"
import { SavedThemePresetsPanel } from "./partials/saved-theme-presets-panel"
import { ThemePreviewCanvas } from "./partials/theme-preview-canvas"

function isRadiusScaleId(value: string): value is RadiusScaleId {
  return value === "none" || value === "sm" || value === "md" || value === "lg"
}

interface ThemeBuilderViewProps {
  config: ThemeBuilderConfig
  onChange: (next: ThemeBuilderConfig) => void
}

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: "4",
  pb: "6",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})
const titleStyle = css({
  fontFamily: "display",
  fontSize: "2xl",
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong"
})
const leadStyle = css({
  mt: "1.5",
  fontSize: "sm",
  color: "fg.muted",
  maxW: "2xl",
  lineHeight: "1.6"
})
const workspaceGrid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", xl: "320px minmax(0, 1fr)" },
  gap: "6",
  alignItems: "start"
})
const controlsPanel = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})
const controlGroup = css({ display: "flex", flexDirection: "column", gap: "2" })
const controlLabel = css({
  fontFamily: "mono",
  fontSize: "2xs",
  fontWeight: "600",
  color: "fg.muted",
  letterSpacing: "0.06em",
  textTransform: "uppercase"
})
const optionGrid2 = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "2"
})
const optionButtonBase = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  px: "3",
  py: "2",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  fontSize: "xs",
  fontWeight: "500",
  cursor: "pointer",
  textAlign: "left",
  transition: "border-color 140ms ease, background-color 140ms ease"
})
const optionButtonActive = css({
  borderColor: "accent.default",
  bg: "accent.subtle",
  color: "fg.strong",
  fontWeight: "600"
})
const optionButtonIdle = css({
  borderColor: "border.default",
  bg: "bg.canvas",
  color: "fg.muted",
  _hover: { borderColor: "border.strong", color: "fg.strong" }
})
const typographyList = css({ display: "flex", flexDirection: "column", gap: "2" })
const typeSub = css({ display: "block", fontFamily: "mono", fontSize: "2xs", color: "fg.subtle" })
const exportSection = css({ display: "flex", flexDirection: "column", gap: "3" })
const exportHeader = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2"
})
const exportTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong"
})
const toolbarActions = css({ display: "flex", alignItems: "center", gap: "2" })
const preBlock = css({
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.default",
  overflowX: "auto",
  maxH: "20rem",
  overflowY: "auto",
  lineHeight: "1.6",
  margin: "0"
})
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover" })

function jumpToExport() {
  document.getElementById("export")?.scrollIntoView({ behavior: "smooth" })
}

export function ThemeBuilderView({ config, onChange }: ThemeBuilderViewProps) {
  const { presets, savePreset, deletePreset } = useSavedThemePresets()
  const [presetName, setPresetName] = useState("")
  const [status, setStatus] = useState({
    title: "Tokens synchronized",
    description: "Zero inline styles injected into component markup."
  })

  const pandaCode = exportPandaPresetTs(config)
  const cssCode = exportCssVariables(config)
  const jsonCode = exportDtcgJson(config)
  const presetSlug = getPresetSlug(config.packageName)

  const updateNeutral = (neutral: NeutralPresetId) => onChange({ ...config, neutral })
  const updateAccent = (accent: AccentPresetId) => onChange({ ...config, accent })
  const updateRadius = (radius: RadiusScaleId) => onChange({ ...config, radius })
  const updateTypography = (typography: TypographyPresetId) => onChange({ ...config, typography })

  const handleReset = () => {
    onChange(DEFAULT_THEME_CONFIG)
    setStatus({
      title: "Reset to Obsidian defaults",
      description: "Restored forgekit-ui, Obsidian neutral ramp, Emerald accent, and dual themes."
    })
  }

  const handleSavePreset = () => {
    const pkg = config.packageName.trim() || "forgekit-ui"
    const normalizedConfig: ThemeBuilderConfig = { ...config, packageName: pkg }
    onChange(normalizedConfig)
    const saved = savePreset(presetName, normalizedConfig)
    setPresetName("")
    setStatus({
      title: `Preset saved for ${pkg}`,
      description: `${saved.name} (${presetSlug}-${config.neutral}-${config.accent}) persisted locally and ready to export.`
    })
  }

  const handleSaveNamedPreset = () => {
    const pkg = config.packageName.trim() || "forgekit-ui"
    const normalizedConfig: ThemeBuilderConfig = { ...config, packageName: pkg }
    onChange(normalizedConfig)
    const saved = savePreset(presetName, normalizedConfig)
    setPresetName("")
    setStatus({
      title: `Saved preset ${saved.name}`,
      description: `Stored ${saved.config.neutral} / ${saved.config.accent} configuration in local storage.`
    })
  }

  const handleLoadPreset = (preset: SavedThemePreset) => {
    onChange(preset.config)
    setStatus({
      title: `Loaded preset ${preset.name}`,
      description: `Applied ${preset.config.neutral} neutral, ${preset.config.accent} accent, and ${preset.config.packageName}.`
    })
  }

  const handleDeletePreset = (preset: SavedThemePreset) => {
    deletePreset(preset.id)
    setStatus({
      title: `Deleted preset ${preset.name}`,
      description: "Removed saved theme configuration from browser local storage."
    })
  }

  return (
    <div className={pageStack}>
      <header className={headerRow}>
        <div>
          <h1 className={titleStyle}>Theme Builder &amp; Exporter</h1>
          <p className={leadStyle}>
            Customize neutral surfaces, accent hue, border radius scale, and typography pairings in
            real time—then export a drop-in Panda CSS v2 preset, CSS variables, or W3C DTCG JSON.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          aria-label="Reset theme to Obsidian defaults"
        >
          <RotateCcw className={iconSm} aria-hidden="true" />
          <span>Reset Default</span>
        </Button>
      </header>

      <SavedThemePresetsPanel
        presets={presets}
        currentConfig={config}
        presetName={presetName}
        onPresetNameChange={setPresetName}
        onSaveCurrent={handleSaveNamedPreset}
        onLoadPreset={handleLoadPreset}
        onDeletePreset={handleDeletePreset}
      />

      <section id="customize" aria-label="Live theme workspace" className={workspaceGrid}>
        <aside aria-label="Theme customization controls" className={controlsPanel}>
          <div className={controlGroup}>
            <span className={controlLabel}>Neutral Ramp</span>
            <div className={optionGrid2}>
              {NEUTRAL_PRESETS.map((preset) => {
                const selected = config.neutral === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateNeutral(preset.id)}
                    className={`${optionButtonBase} ${selected ? optionButtonActive : optionButtonIdle}`}
                  >
                    <span>{preset.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={controlGroup}>
            <span className={controlLabel}>Accent Palette</span>
            <div className={optionGrid2}>
              {ACCENT_PRESETS.map((preset) => {
                const selected = config.accent === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateAccent(preset.id)}
                    className={`${optionButtonBase} ${selected ? optionButtonActive : optionButtonIdle}`}
                  >
                    <span>{preset.label}</span>
                  </button>
                )
              })}
            </div>
            <ColorPicker.Root
              value={parseColor(config.customAccentHex)}
              onValueChange={(details) =>
                onChange({
                  ...config,
                  accent: "custom",
                  customAccentHex: details.valueAsString
                })
              }
            >
              <ColorPicker.Label>Custom Accent Hex</ColorPicker.Label>
              <ColorPicker.Control>
                <ColorPicker.Trigger aria-label="Pick custom accent color">
                  <ColorPicker.ValueSwatch />
                  <ColorPicker.ValueText />
                </ColorPicker.Trigger>
                <ColorPicker.ChannelInput channel="hex" aria-label="Custom accent hex input" />
              </ColorPicker.Control>
              <ColorPicker.Positioner>
                <ColorPicker.Content>
                  <ColorPicker.Area>
                    <ColorPicker.AreaBackground />
                    <ColorPicker.AreaThumb />
                  </ColorPicker.Area>
                  <ColorPicker.ChannelSlider channel="hue">
                    <ColorPicker.ChannelSliderTrack />
                    <ColorPicker.ChannelSliderThumb />
                  </ColorPicker.ChannelSlider>
                  <ColorPicker.SwatchGroup>
                    {ACCENT_PRESETS.map((preset) => (
                      <ColorPicker.SwatchTrigger
                        key={preset.swatch}
                        value={preset.swatch}
                        aria-label={`Use ${preset.label} swatch`}
                      >
                        <ColorPicker.Swatch value={preset.swatch} />
                      </ColorPicker.SwatchTrigger>
                    ))}
                  </ColorPicker.SwatchGroup>
                </ColorPicker.Content>
              </ColorPicker.Positioner>
              <ColorPicker.HiddenInput />
            </ColorPicker.Root>
          </div>

          <div className={controlGroup}>
            <span className={controlLabel}>Border Radius</span>
            <SegmentGroup.Root
              value={config.radius}
              onValueChange={(details) => {
                if (details.value && isRadiusScaleId(details.value)) {
                  updateRadius(details.value)
                }
              }}
            >
              {RADIUS_PRESETS.map((preset) => (
                <SegmentGroup.Item key={preset.id} value={preset.id}>
                  <SegmentGroup.ItemText>{preset.id.toUpperCase()}</SegmentGroup.ItemText>
                  <SegmentGroup.ItemControl />
                  <SegmentGroup.ItemHiddenInput />
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.Root>
          </div>

          <div className={controlGroup}>
            <span className={controlLabel}>Typography Pairing</span>
            <div className={typographyList}>
              {TYPOGRAPHY_PRESETS.map((preset) => {
                const selected = config.typography === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateTypography(preset.id)}
                    className={`${optionButtonBase} ${selected ? optionButtonActive : optionButtonIdle}`}
                  >
                    <span>
                      {preset.label}
                      <span className={typeSub}>{preset.pairLabel}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={controlGroup}>
            <Switch.Root
              checked={config.applyGlobally}
              onCheckedChange={(details) => onChange({ ...config, applyGlobally: details.checked })}
            >
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.Label>Apply custom theme across entire docs site</Switch.Label>
              <Switch.HiddenInput />
            </Switch.Root>
          </div>
        </aside>

        <ThemePreviewCanvas
          config={config}
          onChange={onChange}
          onSavePreset={handleSavePreset}
          onReset={handleReset}
          onJumpToExport={jumpToExport}
          statusTitle={status.title}
          statusDescription={status.description}
        />
      </section>

      <section id="export" className={exportSection}>
        <div className={exportHeader}>
          <h2 className={exportTitle}>Export Theme Artifacts</h2>
        </div>
        <Tabs.Root defaultValue="panda">
          <Tabs.List>
            <Tabs.Trigger value="panda">Panda Preset (.ts)</Tabs.Trigger>
            <Tabs.Trigger value="css">CSS Variables (.css)</Tabs.Trigger>
            <Tabs.Trigger value="json">W3C DTCG (.json)</Tabs.Trigger>
          </Tabs.List>

          {[
            {
              id: "panda",
              fileName: `${presetSlug}-${config.neutral}-${config.accent}-preset.ts`,
              mimeType: "text/plain",
              content: pandaCode
            },
            {
              id: "css",
              fileName: `${presetSlug}-${config.neutral}-${config.accent}.css`,
              mimeType: "text/css",
              content: cssCode
            },
            {
              id: "json",
              fileName: `${presetSlug}-${config.neutral}-${config.accent}.tokens.json`,
              mimeType: "application/json",
              content: jsonCode
            }
          ].map((artifact) => (
            <Tabs.Content key={artifact.id} value={artifact.id}>
              <div className={exportSection}>
                <div className={exportHeader}>
                  <span className={typeSub}>{artifact.fileName}</span>
                  <div className={toolbarActions}>
                    <Clipboard.Root value={artifact.content}>
                      <Clipboard.Trigger aria-label={`Copy ${artifact.fileName}`}>
                        <Clipboard.Indicator
                          copied={
                            <>
                              <Check className={iconAccent} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          }
                        >
                          <Copy className={iconSm} aria-hidden="true" />
                          <span>Copy</span>
                        </Clipboard.Indicator>
                      </Clipboard.Trigger>
                    </Clipboard.Root>
                    <DownloadTrigger
                      variant="solid"
                      size="sm"
                      data={artifact.content}
                      fileName={artifact.fileName}
                      mimeType={artifact.mimeType}
                    >
                      <Download className={iconSm} aria-hidden="true" />
                      <span>Download</span>
                    </DownloadTrigger>
                  </div>
                </div>
                <pre className={preBlock}>
                  <code>{artifact.content}</code>
                </pre>
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </section>
    </div>
  )
}
