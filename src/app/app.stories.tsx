import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import App from "./app"
import { THEME_BUILDER_STORAGE_KEY, THEME_STORAGE_KEY } from "./consts"

const meta: Meta<typeof App> = {
  title: "App/ForgeKitUI",
  component: App,
  parameters: {
    layout: "fullscreen"
  }
}

export default meta
type Story = StoryObj<typeof App>

export const EndToEndStudioNavigation: Story = {
  play: async ({ canvasElement }) => {
    window.localStorage.removeItem(THEME_BUILDER_STORAGE_KEY)
    window.location.hash = "#/docs"
    const canvas = within(canvasElement)

    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /ForgeKit UI — Accessible primitives/i })
      ).toBeInTheDocument()
    })

    const primaryNav = canvas.getByRole("navigation", { name: /Primary sections/i })
    const searchBtn = canvas.getByRole("button", { name: /Search docs/i })
    const themeBtn = canvas.getByRole("button", {
      name: /Switch to (high-contrast light|Obsidian dark) theme/i
    })
    await expect(Math.round(searchBtn.getBoundingClientRect().height)).toBe(40)
    await expect(Math.round(themeBtn.getBoundingClientRect().height)).toBe(40)

    await userEvent.click(within(primaryNav).getByRole("link", { name: "Blocks" }))
    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /Page Blocks & Sections/i })
      ).toBeInTheDocument()
    })

    await userEvent.click(within(primaryNav).getByRole("link", { name: "Themes" }))
    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /Theme Builder & Exporter/i })
      ).toBeInTheDocument()
    })

    await userEvent.click(within(primaryNav).getByRole("link", { name: "AI & MCP" }))
    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /AI, Skills & MCP Hub/i })
      ).toBeInTheDocument()
    })

    await userEvent.click(within(primaryNav).getByRole("link", { name: "Components" }))
    await waitFor(async () => {
      await expect(canvas.getByRole("heading", { name: "Component Library" })).toBeInTheDocument()
    })

    const sidebar = canvas.getByRole("navigation", { name: /Documentation sidebar/i })
    await userEvent.click(within(sidebar).getByRole("link", { name: "Accordion" }))
    await waitFor(async () => {
      await expect(canvas.getByRole("heading", { name: "Accordion", level: 1 })).toBeInTheDocument()
    })

    await userEvent.click(within(sidebar).getByRole("link", { name: "Design Tokens" }))
    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /Design Tokens & Dual Theme/i })
      ).toBeInTheDocument()
    })

    await userEvent.click(within(sidebar).getByRole("link", { name: "Preset & Recipes" }))
    await waitFor(async () => {
      await expect(
        canvas.getByRole("heading", { name: /Preset & Recipe Architecture/i })
      ).toBeInTheDocument()
    })

    window.location.hash = "#/docs"
  }
}

export const GlobalThemeToggleAdaptsComponents: Story = {
  play: async ({ canvasElement }) => {
    window.localStorage.removeItem(THEME_STORAGE_KEY)
    window.localStorage.removeItem(THEME_BUILDER_STORAGE_KEY)
    const existingOverrides = document.getElementById("forgekit-theme-overrides")
    if (existingOverrides) {
      existingOverrides.remove()
    }
    window.location.hash = "#/docs/components"

    const canvas = within(canvasElement)

    const toggleToLight = canvas.queryByRole("button", {
      name: /Switch to high-contrast light theme/i
    })
    if (!toggleToLight) {
      await userEvent.click(canvas.getByRole("button", { name: /Switch to Obsidian dark theme/i }))
    }

    await waitFor(async () => {
      await expect(document.documentElement.dataset.theme).toBe("obsidian")
    })

    await waitFor(async () => {
      await expect(canvas.getByRole("heading", { name: "Component Library" })).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByRole("tab", { name: /Data Display/i }))

    const shellRoot = canvasElement.firstElementChild
    if (!(shellRoot instanceof HTMLElement)) {
      throw new Error("Expected App shell root element")
    }

    const cardTitle = canvas.getByRole("heading", { name: "Outline Card" })
    const card = cardTitle.closest("[data-catalog-component='card']")
    if (!(card instanceof HTMLElement)) {
      throw new Error("Expected Outline Card catalog node")
    }
    const table = canvas.getByRole("table")

    await waitFor(async () => {
      await expect(getComputedStyle(shellRoot).backgroundColor).toBe("rgb(9, 12, 16)")
      await expect(getComputedStyle(shellRoot).color).toBe("rgb(230, 237, 243)")
      await expect(getComputedStyle(card).backgroundColor).toBe("rgb(17, 22, 29)")
      await expect(getComputedStyle(cardTitle).color).toBe("rgb(240, 246, 252)")
      await expect(getComputedStyle(table).backgroundColor).toBe("rgb(17, 22, 29)")
      await expect(getComputedStyle(table).color).toBe("rgb(230, 237, 243)")
    })

    await userEvent.click(
      canvas.getByRole("button", { name: /Switch to high-contrast light theme/i })
    )

    await waitFor(async () => {
      await expect(document.documentElement.dataset.theme).toBe("light")
      await expect(document.documentElement.classList.contains("light")).toBe(true)
      await expect(getComputedStyle(shellRoot).backgroundColor).toBe("rgb(248, 250, 252)")
      await expect(getComputedStyle(shellRoot).color).toBe("rgb(15, 23, 42)")
      await expect(getComputedStyle(card).backgroundColor).toBe("rgb(255, 255, 255)")
      await expect(getComputedStyle(cardTitle).color).toBe("rgb(9, 12, 16)")
      await expect(getComputedStyle(table).backgroundColor).toBe("rgb(255, 255, 255)")
      await expect(getComputedStyle(table).color).toBe("rgb(15, 23, 42)")
    })

    await userEvent.click(canvas.getByRole("tab", { name: /Overlays & Floating/i }))
    const alert = canvas.getByRole("alert")
    const alertTitle = within(alert).getByRole("heading", { name: /Style lint clean/i })

    await waitFor(async () => {
      await expect(getComputedStyle(alert).backgroundColor).toBe("rgba(4, 120, 87, 0.1)")
      await expect(getComputedStyle(alert).color).toBe("rgb(15, 23, 42)")
      await expect(getComputedStyle(alertTitle).color).toBe("rgb(9, 12, 16)")
    })

    await userEvent.click(canvas.getByRole("button", { name: /Switch to Obsidian dark theme/i }))

    await waitFor(async () => {
      await expect(document.documentElement.dataset.theme).toBe("obsidian")
      await expect(document.documentElement.classList.contains("dark")).toBe(true)
      await expect(getComputedStyle(alert).backgroundColor).toBe("rgba(16, 185, 129, 0.14)")
      await expect(getComputedStyle(alert).color).toBe("rgb(230, 237, 243)")
      await expect(getComputedStyle(alertTitle).color).toBe("rgb(240, 246, 252)")
    })

    window.localStorage.removeItem(THEME_STORAGE_KEY)
    window.location.hash = "#/docs"
  }
}
