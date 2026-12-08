import { useCallback, useEffect, useState } from "react"
import { fetchGitHubSuggestions } from "./api"
import type { SuggestionItem, SuggestionsStatus } from "./types"

export interface UseSuggestionsResult {
  items: SuggestionItem[]
  status: SuggestionsStatus
  errorMessage: string | null
  refresh: () => void
}

export function useSuggestions(initialItems?: SuggestionItem[]): UseSuggestionsResult {
  const [items, setItems] = useState<SuggestionItem[]>(initialItems ?? [])
  const [status, setStatus] = useState<SuggestionsStatus>(initialItems ? "ready" : "loading")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [reloadTick, setReloadTick] = useState(0)

  const refresh = useCallback(() => {
    setStatus("loading")
    setErrorMessage(null)
    setReloadTick((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (initialItems && reloadTick === 0) {
      return undefined
    }

    const controller = new AbortController()
    let active = true

    fetchGitHubSuggestions(controller.signal)
      .then((nextItems) => {
        if (!active) return
        setItems(nextItems)
        setStatus("ready")
      })
      .catch((error: unknown) => {
        if (!active) return
        if (error instanceof DOMException && error.name === "AbortError") {
          return
        }
        const message =
          error instanceof Error ? error.message : "Unable to load GitHub suggestions right now."
        setErrorMessage(message)
        setStatus("error")
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [initialItems, reloadTick])

  return { items, status, errorMessage, refresh }
}
