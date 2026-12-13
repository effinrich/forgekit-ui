import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, userEvent, waitFor, within } from "storybook/test"
import { AiChatWorkspace } from "./ai-chat-workspace"

const meta: Meta<typeof AiChatWorkspace> = {
  title: "Blocks/AiChatWorkspace",
  component: AiChatWorkspace
}

export default meta
type Story = StoryObj<typeof AiChatWorkspace>

export const SeededMessageIds: Story = {
  args: {
    initialMessages: [
      { id: "seed", role: "user", author: "User", initials: "U", content: "Seed prompt" },
      {
        id: "turn-msg-4",
        role: "assistant",
        author: "Assistant",
        initials: "A",
        content: "Seed reply"
      }
    ],
    onFeedback: fn()
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const send = async () => {
      await userEvent.type(canvas.getByRole("textbox", { name: "Ask ForgeKit Copilot" }), "Hello")
      await userEvent.click(canvas.getByRole("button", { name: "Send Prompt" }))
      await waitFor(() =>
        expect(canvas.getAllByRole("button", { name: "Mark response helpful" })).toHaveLength(2)
      )
    }

    await send()
    const [seedFeedback, replyFeedback] = canvas.getAllByRole("button", {
      name: "Mark response helpful"
    })
    await userEvent.click(replyFeedback)
    await expect(args.onFeedback).toHaveBeenLastCalledWith("turn-msg-5", "up")
    await expect(seedFeedback).toHaveAttribute("aria-pressed", "false")
    await expect(replyFeedback).toHaveAttribute("aria-pressed", "true")

    await userEvent.click(canvas.getByRole("button", { name: "Reset conversation" }))
    await send()
    await userEvent.click(canvas.getAllByRole("button", { name: "Mark response helpful" })[1])
    await expect(args.onFeedback).toHaveBeenLastCalledWith("turn-msg-7", "up")
  }
}

export const UserAndReplyIdCollisions: Story = {
  args: {
    initialMessages: [
      {
        id: "turn-user-3",
        role: "assistant",
        author: "Assistant",
        initials: "A",
        content: "First seed"
      },
      {
        id: "turn-msg-5",
        role: "assistant",
        author: "Assistant",
        initials: "A",
        content: "Second seed"
      }
    ],
    onFeedback: fn()
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole("textbox", { name: "Ask ForgeKit Copilot" }), "Hello")
    await userEvent.click(canvas.getByRole("button", { name: "Send Prompt" }))
    await waitFor(() =>
      expect(canvas.getAllByRole("button", { name: "Mark response helpful" })).toHaveLength(3)
    )
    await userEvent.click(canvas.getAllByRole("button", { name: "Mark response helpful" })[2])
    await expect(args.onFeedback).toHaveBeenLastCalledWith("turn-msg-6", "up")
  }
}
