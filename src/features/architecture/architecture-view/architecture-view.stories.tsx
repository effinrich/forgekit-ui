import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, spyOn, userEvent, waitFor, within } from "storybook/test"
import { ArchitectureView } from "./architecture-view"

const meta: Meta<typeof ArchitectureView> = {
  title: "Studio/ArchitectureView",
  component: ArchitectureView
}

export default meta
type Story = StoryObj<typeof ArchitectureView>

export const InspectRecipeAndCopySnippet: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const writeTextSpy = spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined)

    try {
      const searchInput = canvas.getByRole("textbox", { name: /Search component recipes/i })
      await userEvent.type(searchInput, "Table")

      await userEvent.click(canvas.getByRole("button", { name: /^Table\b/ }))
      await expect(
        canvas.getByText(/High-density data table with tabular numerals/i)
      ).toBeInTheDocument()

      await userEvent.click(canvas.getByRole("button", { name: /Copy TSX/i }))
      await waitFor(async () => {
        await expect(canvas.getByRole("button", { name: /Copied/i })).toBeInTheDocument()
      })
    } finally {
      writeTextSpy.mockRestore()
    }
  }
}
