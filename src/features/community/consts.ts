import type {
  ComposerCategory,
  SuggestionCategory,
  SuggestionComposerDraft,
  SuggestionSort,
} from "./types"

export const GITHUB_REPO_OWNER = "effinrich"
export const GITHUB_REPO_NAME = "forgekit-ui"
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`
export const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`
export const GITHUB_ISSUES_API_URL = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/issues?state=open&per_page=50`

export function getDiscordInviteUrl(): string | null {
  const raw = import.meta.env.VITE_DISCORD_INVITE_URL
  if (typeof raw !== "string") return null
  const trimmed = raw.trim()
  if (!trimmed) return null
  if (!trimmed.startsWith("https://discord.gg/") && !trimmed.startsWith("https://discord.com/")) {
    return null
  }
  return trimmed
}

export interface CategoryOption {
  id: SuggestionCategory
  label: string
}

export interface ComposerCategoryOption {
  id: ComposerCategory
  label: string
  titlePrefix: string
  githubLabels: string[]
  placeholder: string
}

export const BOARD_FILTER_CATEGORIES: CategoryOption[] = [
  { id: "all", label: "All" },
  { id: "component", label: "Components" },
  { id: "block", label: "Page Blocks" },
  { id: "ai-mcp", label: "AI & MCP" },
  { id: "bug", label: "Bugs & Polish" },
]

export const COMPOSER_CATEGORIES: ComposerCategoryOption[] = [
  {
    id: "component",
    label: "Component",
    titlePrefix: "[Component]: ",
    githubLabels: ["enhancement", "component-request"],
    placeholder: "e.g., DataGrid with sortable columns and row selection",
  },
  {
    id: "block",
    label: "Page Block",
    titlePrefix: "[Block]: ",
    githubLabels: ["enhancement", "block-request"],
    placeholder: "e.g., Billing & Usage Dashboard with invoice history",
  },
  {
    id: "ai-mcp",
    label: "AI / MCP",
    titlePrefix: "[AI/MCP]: ",
    githubLabels: ["enhancement", "ai-mcp"],
    placeholder: "e.g., MCP tool to scaffold full multi-route Vite starter",
  },
  {
    id: "bug",
    label: "Bug / Polish",
    titlePrefix: "[Bug]: ",
    githubLabels: ["bug"],
    placeholder: "e.g., Focus ring clipped inside ScrollArea on Safari",
  },
]

export const SORT_OPTIONS: Array<{ id: SuggestionSort; label: string }> = [
  { id: "votes", label: "Most Upvoted" },
  { id: "newest", label: "Newest" },
  { id: "discussed", label: "Most Discussed" },
]

export function inferSuggestionCategory(labels: string[], title: string): ComposerCategory {
  const haystack = `${labels.join(" ")} ${title}`.toLowerCase()
  if (haystack.includes("bug") || haystack.includes("fix") || haystack.includes("regression")) {
    return "bug"
  }
  if (haystack.includes("mcp") || haystack.includes("skill") || haystack.includes("llms")) {
    return "ai-mcp"
  }
  if (haystack.includes("block") || haystack.includes("template")) {
    return "block"
  }
  return "component"
}

export function buildGitHubSuggestionUrl(draft: SuggestionComposerDraft): string {
  const meta =
    COMPOSER_CATEGORIES.find((entry) => entry.id === draft.category) ?? COMPOSER_CATEGORIES[0]
  const rawTitle = draft.title.trim()
  const formattedTitle = rawTitle
    ? rawTitle.startsWith("[")
      ? rawTitle
      : `${meta.titlePrefix}${rawTitle}`
    : meta.titlePrefix

  const bodyLines = [
    "### Summary",
    draft.details.trim() || "_Describe the component, block, or workflow you want added._",
    "",
    "### Category",
    meta.label,
    "",
    "---",
    "_Submitted via the ForgeKit UI public suggestion board._",
  ]

  const params = new URLSearchParams({
    title: formattedTitle,
    labels: meta.githubLabels.join(","),
    body: bodyLines.join("\n"),
  })

  return `${GITHUB_ISSUES_URL}/new?${params.toString()}`
}

export function formatRelativeDate(isoDate: string): string {
  const parsed = Date.parse(isoDate)
  if (Number.isNaN(parsed)) return ""
  const diffDays = Math.max(0, Math.floor((Date.now() - parsed) / (1000 * 60 * 60 * 24)))
  if (diffDays === 0) return "today"
  if (diffDays === 1) return "1d ago"
  if (diffDays < 30) return `${diffDays}d ago`
  const diffMonths = Math.floor(diffDays / 30)
  return `${diffMonths}mo ago`
}
