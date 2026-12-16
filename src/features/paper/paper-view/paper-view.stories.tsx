import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, spyOn, userEvent, within } from "storybook/test"
import { PaperView } from "./paper-view"

const meta: Meta<typeof PaperView> = {
  title: "Features/PaperView",
  component: PaperView,
  args: {
    onNavigate: fn()
  }
}

export default meta
type Story = StoryObj<typeof PaperView>

export const RendersCompleteDesignSystemAndSwitchesArtboards: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole("heading", { name: /Paper Design System Canvas/i })
    ).toBeInTheDocument()

    const tokenNodes = canvasElement.querySelectorAll("[data-paper-token]")
    await expect(tokenNodes.length).toBe(143)

    for (const node of tokenNodes) {
      await expect(node.getAttribute("style")).toBeNull()
    }

    const componentNodes = canvasElement.querySelectorAll("[data-paper-component]")
    await expect(componentNodes.length).toBe(85)

    const dialogNode = canvasElement.querySelector<HTMLElement>('[data-paper-component="dialog"]')
    await expect(dialogNode).not.toBeNull()
    if (dialogNode) {
      await expect(within(dialogNode).getByText(/Preset Verification/i)).toBeVisible()
    }

    const blockNodes = canvasElement.querySelectorAll("[data-paper-block]")
    await expect(blockNodes.length).toBe(10)

    const artboardRoot = canvasElement.querySelector("[data-paper-canvas-theme]")
    await expect(artboardRoot).not.toBeNull()
    await expect(artboardRoot?.getAttribute("data-theme")).toBe("obsidian")

    const themeGroup = canvas.getByRole("group", { name: /Artboard surface theme/i })
    await userEvent.click(within(themeGroup).getByRole("button", { name: "Alabaster Light" }))
    await expect(artboardRoot?.getAttribute("data-theme")).toBe("light")

    const sectionTabs = canvas.getByRole("tablist", { name: /Paper artboard filter/i })
    await userEvent.click(within(sectionTabs).getByRole("tab", { name: /Foundations/i }))
    await expect(canvasElement.querySelectorAll("[data-paper-token]").length).toBe(143)
    await expect(canvasElement.querySelectorAll("[data-paper-component]").length).toBe(0)

    await userEvent.click(within(sectionTabs).getByRole("tab", { name: /All Artboards/i }))
    await expect(canvasElement.querySelectorAll("[data-paper-component]").length).toBe(85)
    await expect(canvasElement.querySelectorAll("[data-paper-block]").length).toBe(10)
  }
}

export const CopiesInlineStyledPaperHtmlAndExposesRealMcpTools: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const artifactsSection = canvas.getByRole("region", { name: /Paper import artifacts/i })
    await expect(artifactsSection.textContent ?? "").toContain("create_artboard")
    await expect(artifactsSection.textContent ?? "").toContain("write_html")
    await expect(artifactsSection.textContent ?? "").not.toContain("paper_create_tokens")

    const tokensJsonLink = within(artifactsSection).getByRole("link", {
      name: /paper-tokens\.json/i
    })
    await expect(tokensJsonLink.getAttribute("href")).toBe("/paper-tokens.json")

    const createObjectUrlSpy = spyOn(URL, "createObjectURL").mockReturnValue("blob:forgekit-paper")
    const revokeObjectUrlSpy = spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined)
    try {
      const artboardsJsonButton = within(artifactsSection).getByRole("button", {
        name: /paper-artboards\.json/i
      })
      await userEvent.click(artboardsJsonButton)
      await expect(createObjectUrlSpy).toHaveBeenCalledTimes(1)
      await expect(revokeObjectUrlSpy).toHaveBeenCalledWith("blob:forgekit-paper")

      const paperHtmlButton = within(artifactsSection).getByRole("button", {
        name: /paper-design-system\.html/i
      })
      await userEvent.click(paperHtmlButton)
      await expect(createObjectUrlSpy).toHaveBeenCalledTimes(2)
    } finally {
      createObjectUrlSpy.mockRestore()
      revokeObjectUrlSpy.mockRestore()
    }

    const writeTextSpy = spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined)
    try {
      const copyFoundationsButton = canvas.getByRole("button", {
        name: /Copy 01\. Foundations & Design Tokens HTML for Paper/i
      })
      await userEvent.click(copyFoundationsButton)

      await expect(writeTextSpy).toHaveBeenCalledTimes(1)
      const copiedHtml = writeTextSpy.mock.calls[0]?.[0] ?? ""
      await expect(copiedHtml).toContain('layer-name="01. Foundations &amp; Design Tokens"')
      await expect(copiedHtml).toContain('layer-name="Token / colors.bg.canvas"')
      await expect(copiedHtml).toContain("style=")
      await expect(copiedHtml).toContain("background-color:")
      await expect(copiedHtml).not.toContain("class=")
      await expect(copiedHtml).not.toContain("data-paper-token=")

      await expect(
        canvas.getByText(/Copied 01\. Foundations & Design Tokens for Paper paste/i)
      ).toBeVisible()

      for (const node of canvasElement.querySelectorAll("[data-paper-token]")) {
        await expect(node.getAttribute("style")).toBeNull()
      }
    } finally {
      writeTextSpy.mockRestore()
    }
  }
}
