import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDown } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { Collapsible } from "./collapsible"

const meta: Meta = {
  title: "DesignSystem/Navigation/Collapsible",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

export const ToggleDisclosurePanel: Story = {
  render: () => (
    <div className={css({ maxW: "md" })}>
      <Collapsible.Root>
        <Collapsible.Trigger>
          <span>Static CSS Extraction Details</span>
          <Collapsible.Indicator>
            <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content>
          Panda CSS v2 scans recipes at build time and emits atomic CSS layers with zero runtime
          injection.
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "Static CSS Extraction Details" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await waitFor(async () => {
      await expect(trigger).toHaveAttribute("aria-expanded", "true")
      await expect(canvas.getByText(/Panda CSS v2 scans recipes at build time/i)).toBeVisible()
    })
  },
}
