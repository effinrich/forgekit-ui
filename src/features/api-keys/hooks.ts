import { useEffect, useState, type FormEvent } from "react"
import { claimApiKey, locationWithoutClaimToken, readClaimToken, requestApiKey } from "./api"

export type KeysPhase =
  | { kind: "form"; email: string; error: string | null }
  | { kind: "submitting"; email: string }
  | { kind: "sent"; email: string }
  | { kind: "claiming"; token: string }
  | { kind: "revealed"; apiKey: string }
  | { kind: "claim-error"; token: string; message: string }

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function errorText(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) {
    return error.message
  }
  return fallback
}

function initialPhase(): KeysPhase {
  const token = readClaimToken(window.location)
  if (!token) {
    return { kind: "form", email: "", error: null }
  }
  return { kind: "claiming", token }
}

export function useApiKeysFlow() {
  const [phase, setPhase] = useState<KeysPhase>(initialPhase)

  useEffect(() => {
    const token = readClaimToken(window.location)
    if (!token) {
      return () => undefined
    }
    let cancelled = false
    void claimApiKey(token).then(
      (apiKey) => {
        if (cancelled) {
          return
        }
        window.history.replaceState(
          window.history.state,
          "",
          locationWithoutClaimToken(window.location.href)
        )
        setPhase({ kind: "revealed", apiKey })
      },
      (error: unknown) => {
        if (cancelled) {
          return
        }
        setPhase({
          kind: "claim-error",
          token,
          message: errorText(error, "Could not claim this key.")
        })
      }
    )
    return () => {
      cancelled = true
    }
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (phase.kind !== "form") {
      return
    }
    const email = phase.email.trim()
    if (!isEmail(email)) {
      setPhase({ kind: "form", email, error: "Enter a valid email address." })
      return
    }
    setPhase({ kind: "submitting", email })
    void requestApiKey(email).then(
      () => {
        setPhase({ kind: "sent", email })
      },
      (error: unknown) => {
        setPhase({
          kind: "form",
          email,
          error: errorText(error, "Could not send the magic link.")
        })
      }
    )
  }

  const resetForm = () => {
    setPhase({ kind: "form", email: "", error: null })
  }

  const setEmail = (email: string) => {
    setPhase((current) => {
      if (current.kind !== "form") {
        return current
      }
      return { kind: "form", email, error: null }
    })
  }

  const retryClaim = (token: string) => {
    setPhase({ kind: "claiming", token })
    void claimApiKey(token, true).then(
      (apiKey) => {
        window.history.replaceState(
          window.history.state,
          "",
          locationWithoutClaimToken(window.location.href)
        )
        setPhase({ kind: "revealed", apiKey })
      },
      (error: unknown) => {
        setPhase({
          kind: "claim-error",
          token,
          message: errorText(error, "Could not claim this key.")
        })
      }
    )
  }

  return {
    phase,
    handleSubmit,
    resetForm,
    setEmail,
    retryClaim
  }
}
