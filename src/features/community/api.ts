import { GITHUB_ISSUES_API_URL, inferSuggestionCategory } from "./consts"
import type { SuggestionItem } from "./types"

interface RawGitHubLabel {
  name?: unknown
}

interface RawGitHubUser {
  login?: unknown
  html_url?: unknown
}

interface RawGitHubReactions {
  "+1"?: unknown
  total_count?: unknown
}

interface RawGitHubIssue {
  id?: unknown
  number?: unknown
  title?: unknown
  body?: unknown
  html_url?: unknown
  created_at?: unknown
  updated_at?: unknown
  comments?: unknown
  pull_request?: unknown
  user?: RawGitHubUser | null
  labels?: unknown
  reactions?: RawGitHubReactions | null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function parseIssue(raw: unknown): SuggestionItem | null {
  if (!isRecord(raw)) return null
  const issue = raw as RawGitHubIssue
  if (issue.pull_request !== undefined) return null

  if (
    typeof issue.id !== "number" ||
    typeof issue.number !== "number" ||
    typeof issue.title !== "string" ||
    typeof issue.html_url !== "string"
  ) {
    return null
  }

  const labels: string[] = Array.isArray(issue.labels)
    ? issue.labels
        .map((entry) => {
          if (typeof entry === "string") return entry
          if (isRecord(entry) && typeof (entry as RawGitHubLabel).name === "string") {
            return (entry as RawGitHubLabel).name as string
          }
          return null
        })
        .filter((name): name is string => Boolean(name))
    : []

  const plusOne =
    issue.reactions && typeof issue.reactions["+1"] === "number" ? issue.reactions["+1"] : 0
  const totalReactions =
    issue.reactions && typeof issue.reactions.total_count === "number"
      ? issue.reactions.total_count
      : 0

  return {
    id: issue.id,
    number: issue.number,
    title: issue.title,
    body: typeof issue.body === "string" ? issue.body : "",
    url: issue.html_url,
    author: issue.user && typeof issue.user.login === "string" ? issue.user.login : "community",
    authorUrl:
      issue.user && typeof issue.user.html_url === "string"
        ? issue.user.html_url
        : "https://github.com/effinrich/forgekit-ui",
    createdAt: typeof issue.created_at === "string" ? issue.created_at : "",
    updatedAt: typeof issue.updated_at === "string" ? issue.updated_at : "",
    votes: Math.max(plusOne, totalReactions),
    comments: typeof issue.comments === "number" ? issue.comments : 0,
    labels,
    category: inferSuggestionCategory(labels, issue.title),
  }
}

export async function fetchGitHubSuggestions(signal?: AbortSignal): Promise<SuggestionItem[]> {
  const response = await fetch(GITHUB_ISSUES_API_URL, {
    headers: {
      Accept: "application/vnd.github+json",
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (!Array.isArray(payload)) {
    return []
  }

  return payload
    .map((entry) => parseIssue(entry))
    .filter((item): item is SuggestionItem => item !== null)
}
