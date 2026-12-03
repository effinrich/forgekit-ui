import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, userEvent, within } from "storybook/test"
import { ComponentDocView } from "./component-doc-view"

const meta: Meta<typeof ComponentDocView> = {
  title: "Features/ComponentDocView",
  component: ComponentDocView,
  args: {
    componentId: "accordion",
    onNavigate: fn(),
  },
}

export default meta
type Story = StoryObj<typeof ComponentDocView>

export const PreviewUsagePropsAndAnatomy: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole("heading", { name: "Accordion", level: 1 })).toBeInTheDocument()
    await expect(canvas.getByRole("heading", { name: /Props API/i })).toBeInTheDocument()
    await expect(canvas.getByRole("heading", { name: /Compound Anatomy/i })).toBeInTheDocument()
    await expect(canvas.getByText("Accordion.Root")).toBeInTheDocument()

    await userEvent.click(canvas.getByRole("tab", { name: "Usage" }))
    const usagePanel = canvas.getByRole("tabpanel", { name: "Usage" })
    await expect(
      within(usagePanel).getAllByText(/import \{ Accordion \} from 'forgekit-ui'/i).length,
    ).toBeGreaterThan(0)
    await expect(within(usagePanel).getByText(/export function Example\(\)/)).toBeInTheDocument()

    const pager = canvas.getByRole("navigation", { name: /Adjacent components/i })
    const nextButtons = within(pager).getAllByRole("button")
    await userEvent.click(nextButtons[nextButtons.length - 1])
    await expect(args.onNavigate).toHaveBeenCalled()
  },
}
