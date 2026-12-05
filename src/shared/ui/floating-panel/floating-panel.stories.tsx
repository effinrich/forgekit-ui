import type { Meta, StoryObj } from "@storybook/react-vite"
import { GripHorizontal, Maximize2, Minimize2, X } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { FloatingPanel } from "./floating-panel"

const meta: Meta = {
  title: "DesignSystem/Overlay/FloatingPanel",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

export const DraggableInspectorPanel: Story = {
  render: () => (
    <FloatingPanel.Root defaultSize={{ width: 320, height: 180 }}>
      <FloatingPanel.Trigger>Open Token Inspector</FloatingPanel.Trigger>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.Header>
            <FloatingPanel.DragTrigger>
              <GripHorizontal className={css({ h: "3.5", w: "3.5", color: "fg.subtle" })} />
              <FloatingPanel.Title>Token Inspector</FloatingPanel.Title>
            </FloatingPanel.DragTrigger>
            <FloatingPanel.Control>
              <FloatingPanel.StageTrigger stage="minimized" aria-label="Minimize panel">
                <Minimize2 className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
              </FloatingPanel.StageTrigger>
              <FloatingPanel.StageTrigger stage="maximized" aria-label="Maximize panel">
                <Maximize2 className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
              </FloatingPanel.StageTrigger>
              <FloatingPanel.CloseTrigger aria-label="Close panel">
                <X className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
              </FloatingPanel.CloseTrigger>
            </FloatingPanel.Control>
          </FloatingPanel.Header>
          <FloatingPanel.Body>
            Inspect live CSS custom properties and drag this panel anywhere across the canvas.
          </FloatingPanel.Body>
          <FloatingPanel.ResizeTrigger axis="se" />
          <FloatingPanel.ResizeTrigger axis="e" />
          <FloatingPanel.ResizeTrigger axis="s" />
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </FloatingPanel.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Open Token Inspector" }))
    await waitFor(async () => {
      await expect(canvas.getByText(/Inspect live CSS custom properties/i)).toBeVisible()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Close panel" }))
    await waitFor(async () => {
      await expect(canvas.queryByText(/Inspect live CSS custom properties/i)).not.toBeVisible()
    })
  },
}
