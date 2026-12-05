import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { DateInput } from "./date-input"

const meta: Meta = {
  title: "DesignSystem/Form/DateInput",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

export const SegmentedKeyboardDateInput: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <DateInput.Root locale="en-US">
        <DateInput.Label>Release Freeze Date</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInput.Context>
              {(api) =>
                api
                  .getSegments()
                  .map((segment, index) => <DateInput.Segment key={index} segment={segment} />)
              }
            </DateInput.Context>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <DateInput.HiddenInput />
      </DateInput.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const monthSpin = canvas.getByRole("spinbutton", { name: /month/i })
    await userEvent.click(monthSpin)
    await userEvent.keyboard("{ArrowUp}")
    let firstMonth = 0
    await waitFor(async () => {
      const val = Number(monthSpin.getAttribute("aria-valuenow"))
      await expect(val).toBeGreaterThanOrEqual(1)
      await expect(val).toBeLessThanOrEqual(12)
      firstMonth = val
    })
    const expectedNext = String((firstMonth % 12) + 1)
    await userEvent.keyboard("{ArrowUp}")
    await waitFor(async () => {
      await expect(monthSpin).toHaveAttribute("aria-valuenow", expectedNext)
    })
  },
}
