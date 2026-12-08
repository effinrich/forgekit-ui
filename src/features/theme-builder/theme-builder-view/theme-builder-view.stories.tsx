import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { DEFAULT_THEME_CONFIG } from "../../../shared/theme/theme-presets"
import type { ThemeBuilderConfig } from "../../../shared/types/design-system"
import { useThemeBuilderStyleSheet } from "../hooks"
import { ThemeBuilderView } from "./theme-builder-view"

function InteractiveThemeBuilder() {
  const [config, setConfig] = useState<ThemeBuilderConfig>(DEFAULT_THEME_CONFIG)
  useThemeBuilderStyleSheet(config, true)
  return <ThemeBuilderView config={config} onChange={setConfig} />
}

const meta: Meta<typeof InteractiveThemeBuilder> = {
  title: "Features/ThemeBuilderView",
  component: InteractiveThemeBuilder,
}

export default meta
type Story = StoryObj<typeof InteractiveThemeBuilder>

export const CustomizeAndExportTheme: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole("heading", { name: /Theme Builder & Exporter/i }),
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
  },
}
