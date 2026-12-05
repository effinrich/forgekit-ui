import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { AlertDialog } from "./alert-dialog"

const meta: Meta = {
  title: "DesignSystem/Overlay/AlertDialog",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

function DestructiveConfirmDemo() {
  const [status, setStatus] = useState("Active")
  return (
    <div className={css({ display: "flex", alignItems: "center", gap: "3" })}>
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete Preset</AlertDialog.Trigger>
        <AlertDialog.Backdrop />
        <AlertDialog.Positioner>
          <AlertDialog.Content>
            <AlertDialog.Title>Delete custom preset?</AlertDialog.Title>
            <AlertDialog.Description>
              This permanently removes the token overrides and cannot be undone.
            </AlertDialog.Description>
            <AlertDialog.Footer>
              <AlertDialog.CancelTrigger>Cancel</AlertDialog.CancelTrigger>
              <AlertDialog.ActionTrigger onClick={() => setStatus("Deleted")}>
                Confirm Delete
              </AlertDialog.ActionTrigger>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Positioner>
      </AlertDialog.Root>
      <output className={css({ fontFamily: "mono", fontSize: "xs", color: "fg.muted" })}>
        Status: {status}
      </output>
    </div>
  )
}

export const ConfirmDestructiveAction: Story = {
  render: () => <DestructiveConfirmDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Delete Preset" }))
    const alertDialog = await canvas.findByRole("alertdialog")
    await waitFor(async () => {
      await expect(alertDialog).toBeVisible()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Confirm Delete" }))
    await waitFor(async () => {
      await expect(canvas.getByText("Status: Deleted")).toBeInTheDocument()
    })
  },
}
