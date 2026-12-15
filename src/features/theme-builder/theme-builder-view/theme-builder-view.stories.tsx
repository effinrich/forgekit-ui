import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { DEFAULT_THEME_CONFIG } from "../../../shared/theme/theme-presets"
import type { ThemeBuilderConfig } from "../../../shared/types/design-system"
import { useThemeBuilderStyleSheet } from "../hooks"
import { ThemeBuilderView } from "./theme-builder-view"

const SAVED_STORAGE_KEY = "forgekit-saved-theme-presets-v1"

function InteractiveThemeBuilder() {
  const [config, setConfig] = useState<ThemeBuilderConfig>(DEFAULT_THEME_CONFIG)
  useThemeBuilderStyleSheet(config, true)
  return <ThemeBuilderView config={config} onChange={setConfig} />
}

const meta: Meta<typeof InteractiveThemeBuilder> = {
  title: "Features/ThemeBuilderView",
  component: InteractiveThemeBuilder
}

export default meta
type Story = StoryObj<typeof InteractiveThemeBuilder>

export const CustomizeAndExportTheme: Story = {
  beforeEach: () => {
    window.localStorage.removeItem(SAVED_STORAGE_KEY)
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole("heading", { name: /Theme Builder & Exporter/i })
    ).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Slate" }))
    await userEvent.click(canvas.getByRole("button", { name: "Cobalt" }))

    await waitFor(async () => {
      const styleEl = document.getElementById("forgekit-theme-overrides")
      await expect(styleEl).not.toBeNull()
      await expect(styleEl?.textContent).toContain("#3B82F6")
    })

    await expect(canvas.getByText("forgekit-slate-cobalt-preset.ts")).toBeInTheDocument()
    await expect(canvas.getByText(/createForgekitPreset\(/i)).toBeInTheDocument()

    const pkgInput = canvas.getByLabelText("Design System Package")
    await userEvent.clear(pkgInput)
    await userEvent.type(pkgInput, "@acme/design")
    await expect(canvas.getByText("acme-design-slate-cobalt-preset.ts")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("checkbox", { name: /Include Alabaster light theme/i }))
    await expect(canvas.getByText("Dark Only")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Save Preset" }))
    await expect(canvas.getByText("Preset saved for @acme/design")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("tab", { name: /CSS Variables/i }))
    await expect(canvas.getByText("acme-design-slate-cobalt.css")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("tab", { name: /W3C DTCG/i }))
    await expect(canvas.getByText("acme-design-slate-cobalt.tokens.json")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Reset" }))
    await expect(canvas.getByText("Reset to Obsidian defaults")).toBeInTheDocument()
    await expect(canvas.getByText("forgekit-obsidian-emerald.tokens.json")).toBeInTheDocument()
    await expect(canvas.getByText("Dual Theme")).toBeInTheDocument()
  }
}

export const SaveLoadAndDeleteCustomThemePresets: Story = {
  beforeEach: () => {
    window.localStorage.setItem(
      SAVED_STORAGE_KEY,
      JSON.stringify([
        {
          id: "seeded-violet",
          name: "Seeded Violet",
          savedAt: "2026-12-12T00:00:00.000Z",
          config: {
            ...DEFAULT_THEME_CONFIG,
            neutral: "zinc",
            accent: "violet",
            packageName: "@seeded/ui"
          }
        }
      ])
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText("Seeded Violet")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Stone" }))
    await userEvent.click(canvas.getByRole("button", { name: "Amber" }))

    const pkgInput = canvas.getByLabelText("Design System Package")
    await userEvent.clear(pkgInput)
    await userEvent.type(pkgInput, "@acme/tokens")

    const nameInput = canvas.getByLabelText("Custom preset name")
    await userEvent.clear(nameInput)
    await userEvent.type(nameInput, "Acme Amber")
    await userEvent.click(canvas.getByRole("button", { name: "Save Current Theme" }))

    await expect(canvas.getByText("Acme Amber")).toBeInTheDocument()

    await waitFor(async () => {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
      await expect(raw).not.toBeNull()
      const parsed: unknown = JSON.parse(raw ?? "[]")
      await expect(Array.isArray(parsed)).toBe(true)
      if (Array.isArray(parsed)) {
        await expect(parsed.length).toBe(2)
      }
    })

    await userEvent.click(canvas.getByRole("button", { name: "Reset" }))
    await expect(canvas.getByText("forgekit-obsidian-emerald-preset.ts")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Load preset Acme Amber" }))
    await expect(canvas.getByText("acme-tokens-stone-amber-preset.ts")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Load preset Seeded Violet" }))
    await expect(canvas.getByText("seeded-ui-zinc-violet-preset.ts")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("button", { name: "Delete preset Acme Amber" }))
    await expect(canvas.queryByText("Acme Amber")).toBeNull()

    await waitFor(async () => {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
      const parsed: unknown = JSON.parse(raw ?? "[]")
      await expect(Array.isArray(parsed) && parsed.length === 1).toBe(true)
    })
  }
}
