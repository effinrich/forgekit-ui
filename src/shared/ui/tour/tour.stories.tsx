import type { Meta, StoryObj } from "@storybook/react-vite"
import { X } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { Button } from "../button/button"
import { Tour, useTour, type TourStepDetails } from "./tour"

const meta: Meta = {
  title: "DesignSystem/Overlay/Tour",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

const STEPS: TourStepDetails[] = [
  {
    id: "welcome",
    type: "dialog",
    title: "Welcome to ForgeKit UI",
    description: "84 pure Ark UI v5 + Panda CSS v2 components with zero inline styles.",
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "finish",
    type: "dialog",
    title: "Ready to Ship",
    description: "Import forgekitPreset into any Panda CSS v2 project.",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Done", action: "dismiss" },
    ],
  },
]

function GuidedTourDemo() {
  const tour = useTour({ steps: STEPS })

  return (
    <div>
      <Button variant="solid" size="sm" onClick={() => tour.start()}>
        Start Studio Tour
      </Button>
      <Tour.Root tour={tour}>
        <Tour.Backdrop />
        <Tour.Spotlight />
        <Tour.Positioner>
          <Tour.Content>
            <Tour.Title />
            <Tour.Description />
            <Tour.Control>
              <Tour.ProgressText />
              <div className={css({ display: "flex", alignItems: "center", gap: "2" })}>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger key={action.label} action={action} />
                    ))
                  }
                </Tour.Actions>
              </div>
            </Tour.Control>
            <Tour.CloseTrigger aria-label="Close tour">
              <X className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
            </Tour.CloseTrigger>
          </Tour.Content>
        </Tour.Positioner>
      </Tour.Root>
    </div>
  )
}

export const GuidedWalkthroughTour: Story = {
  render: () => <GuidedTourDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Start Studio Tour" }))
    await waitFor(async () => {
      await expect(canvas.getByText("Welcome to ForgeKit UI")).toBeVisible()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await waitFor(async () => {
      await expect(canvas.getByText("Ready to Ship")).toBeVisible()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Done" }))
    await waitFor(async () => {
      await expect(canvas.queryByText("Ready to Ship")).not.toBeVisible()
    })
  },
}
