import type { Meta, StoryObj } from "@storybook/react-vite"
import { X } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { Button } from "../button/button"
import { Sheet } from "./sheet"

const meta: Meta = {
  title: "DesignSystem/Overlay/Sheet",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

export const BottomActionSheet: Story = {
  render: () => (
    <Sheet.Root>
      <Sheet.Trigger>Open Action Sheet</Sheet.Trigger>
      <Sheet.Backdrop />
      <Sheet.Positioner>
        <Sheet.Content>
          <Sheet.Handle aria-hidden="true" />
          <Sheet.Header>
            <Sheet.Title>Export Theme Bundle</Sheet.Title>
            <Sheet.Description>Select formats to include in your preset release.</Sheet.Description>
          </Sheet.Header>
          <Sheet.Body>
            Includes static CSS layers, TypeScript semantic token declarations, and Storybook docs.
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.CloseTrigger asChild>
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            </Sheet.CloseTrigger>
            <Button variant="solid" size="sm">
              Download Bundle
            </Button>
          </Sheet.Footer>
          <Sheet.CloseTrigger aria-label="Close sheet">
            <X className={css({ h: "4", w: "4" })} aria-hidden="true" />
          </Sheet.CloseTrigger>
        </Sheet.Content>
      </Sheet.Positioner>
    </Sheet.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Open Action Sheet" }))
    const dialog = await canvas.findByRole("dialog")
    await waitFor(async () => {
      await expect(dialog).toBeVisible()
      await expect(getComputedStyle(dialog).animationName).toBe("drawerSlideInBottom")
    })
    await userEvent.click(canvas.getByRole("button", { name: "Close sheet" }))
  },
}
