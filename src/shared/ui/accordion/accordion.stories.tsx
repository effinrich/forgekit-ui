import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDown } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { Accordion } from "./accordion"

const meta: Meta = {
  title: "DesignSystem/Navigation/Accordion",
  tags: ["autodocs"]
}

export default meta
type Story = StoryObj

export const VariantsAndAnimatedDisclosure: Story = {
  render: () => (
    <div className={css({ display: "flex", flexDirection: "column", gap: "5", maxW: "md" })}>
      <Accordion.Root variant="outline" collapsible defaultValue={["tokens"]}>
        <Accordion.Item value="tokens">
          <Accordion.ItemTrigger>
            <span>Dual-Theme Semantic Tokens</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Obsidian dark and Alabaster high-contrast light values resolve via CSS variables.
          </Accordion.ItemContent>
        </Accordion.Item>
        <Accordion.Item value="styles">
          <Accordion.ItemTrigger>
            <span>Zero Inline Styles</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Blocked at both compile time and Oxlint lint time.
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>

      <Accordion.Root variant="subtle" size="sm" collapsible>
        <Accordion.Item value="subtle-1">
          <Accordion.ItemTrigger>
            <span>Subtle Card-Separated Variant</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={css({ h: "4", w: "4" })} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Each item renders with its own rounded subtle surface.
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const secondTrigger = canvas.getByRole("button", { name: "Zero Inline Styles" })
    await userEvent.click(secondTrigger)
    await waitFor(async () => {
      await expect(secondTrigger).toHaveAttribute("aria-expanded", "true")
      await expect(
        canvas.getByText("Blocked at both compile time and Oxlint lint time.")
      ).toBeVisible()
    })
  }
}
