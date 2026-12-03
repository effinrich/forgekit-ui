export type SuggestionCategory = "all" | "component" | "block" | "ai-mcp" | "bug"

export type ComposerCategory = Exclude<SuggestionCategory, "all">

export type SuggestionSort = "votes" | "newest" | "discussed"

export interface SuggestionItem {
  id: number
  number: number
  title: string
  body: string
  url: string
  author: string
  authorUrl: string
  createdAt: string
  updatedAt: string
  votes: number
  comments: number
  labels: string[]
  category: ComposerCategory
}

export interface SuggestionComposerDraft {
  category: ComposerCategory
  title: string
  details: string
}

export type SuggestionsStatus = "idle" | "loading" | "ready" | "error"
