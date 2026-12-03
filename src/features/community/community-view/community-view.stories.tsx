import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import type { SuggestionItem } from "../types"
import { CommunityView } from "./community-view"

const SAMPLE_SUGGESTIONS: SuggestionItem[] = [
  {
    id: 101,
    number: 12,
    title: "[Component]: Virtualized DataGrid with sticky headers",
    body: "High-density data grid recipe built on Panda CSS v2 with column resize and keyboard cell navigation.",
    url: "https://github.com/effinrich/forgekit-ui/issues/12",
    author: "effinrich",
    authorUrl: "https://github.com/effinrich",
    createdAt: "2026-11-30T12:00:00Z",
    updatedAt: "2026-12-01T12:00:00Z",
    votes: 18,
    comments: 4,
    labels: ["enhancement", "component-request"],
    category: "component",
  },
  {
    id: 102,
    number: 15,
    title: "[Block]: Billing & Usage Dashboard Page Block",
    body: "Open-code billing overview composing Stat, Progress, Table, and DownloadTrigger for invoices.",
    url: "https://github.com/effinrich/forgekit-ui/issues/15",
    author: "contributor",
    authorUrl: "https://github.com/effinrich",
    createdAt: "2026-12-01T08:00:00Z",
    updatedAt: "2026-12-01T10:00:00Z",
    votes: 9,
    comments: 7,
    labels: ["enhancement", "block-request"],
    category: "block",
  },
]

const meta: Meta<typeof CommunityView> = {
  title: "Features/CommunityView",
  component: CommunityView,
}

export default meta
type Story = StoryObj<typeof CommunityView>

export const SuggestionBoardAndDiscord: Story = {
  args: {
    initialSuggestions: SAMPLE_SUGGESTIONS,
    discordInviteUrlOverride: "https://discord.gg/forgekit-preview",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole("heading", { name: /Public Suggestion Board & Community/i }),
    ).toBeInTheDocument()

    await expect(canvas.getByText(/Virtualized DataGrid/i)).toBeInTheDocument()
    await expect(canvas.getByText(/Billing & Usage Dashboard/i)).toBeInTheDocument()

    // Filter to Page Blocks only
    await userEvent.click(canvas.getByRole("tab", { name: "Page Blocks" }))
    await expect(canvas.getByText(/Billing & Usage Dashboard/i)).toBeInTheDocument()
    await expect(canvas.queryByText(/Virtualized DataGrid/i)).not.toBeInTheDocument()

    // Fill suggestion composer and assert generated pre-filled GitHub Issue URL
    const titleInput = canvas.getByLabelText("Title")
    await userEvent.type(titleInput, "DateRangePicker with presets")

    const submitLink = canvas.getByRole("link", { name: /Open Pre-filled GitHub Issue/i })
    const href = submitLink.getAttribute("href") ?? ""
    await expect(href).toContain("https://github.com/effinrich/forgekit-ui/issues/new?")
    await expect(href).toContain("DateRangePicker+with+presets")

    // Verify Discord CTA renders when invite URL is configured
    const discordLink = canvas.getByRole("link", { name: /Join Discord Server/i })
    await expect(discordLink).toHaveAttribute("href", "https://discord.gg/forgekit-preview")
  },
}

export const EmptyBoardAndDiscordPending: Story = {
  args: {
    initialSuggestions: [],
    discordInviteUrlOverride: null,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText(/No open suggestions yet/i)).toBeInTheDocument()
    await expect(canvas.getByText(/Opening Soon/i)).toBeInTheDocument()
  },
}
