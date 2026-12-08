import { useEffect, useState, type FormEvent } from "react"
import { css } from "styled-system/css"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Alert, Button, Clipboard, Code, Field, Link } from "../../../shared/ui"
import { claimApiKey, locationWithoutClaimToken, readClaimToken, requestApiKey } from "../api"

export interface ApiKeysViewProps {
  onNavigate: (route: DocsRoute) => void
}

type KeysPhase =
  | { kind: "form"; email: string; error: string | null }
  | { kind: "submitting"; email: string }
  | { kind: "sent"; email: string }
  | { kind: "claiming"; token: string }
  | { kind: "revealed"; apiKey: string }
  | { kind: "claim-error"; token: string; message: string }

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({ display: "flex", flexDirection: "column", gap: "2" })
const titleStyle = css({
  fontFamily: "display",
  fontSize: { base: "2xl", md: "3xl" },
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong",
  margin: "0",
})
const leadStyle = css({
  fontSize: "sm",
  color: "fg.muted",
  lineHeight: "1.6",
  maxW: "40rem",
  margin: "0",
})
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "3", maxW: "32rem" })
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0",
})
const prose = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", margin: "0" })
const formStack = css({ display: "flex", flexDirection: "column", gap: "3" })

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

export function ApiKeysView({ onNavigate }: ApiKeysViewProps) {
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
          locationWithoutClaimToken(window.location.href),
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
          message: errorText(error, "Could not claim this key."),
        })
      },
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
          error: errorText(error, "Could not send the magic link."),
        })
      },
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
          locationWithoutClaimToken(window.location.href),
        )
        setPhase({ kind: "revealed", apiKey })
      },
      (error: unknown) => {
        setPhase({
          kind: "claim-error",
          token,
          message: errorText(error, "Could not claim this key."),
        })
      },
    )
  }

  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>API keys</h1>
        <p className={leadStyle}>
          Request a free key by email. The link proves you can read that inbox and reveals the key
          once. It is not an account login. Use it as <Code>Authorization: Bearer fk_…</Code>.
        </p>
      </header>

      <section id="request" className={sectionBlock}>
        <h2 className={sectionTitle}>Request a key</h2>
        <RequestPanel
          phase={phase}
          onSubmit={handleSubmit}
          onReset={resetForm}
          onEmailChange={setEmail}
        />
      </section>

      <section id="claim" className={sectionBlock}>
        <h2 className={sectionTitle}>One-time key</h2>
        <ClaimPanel phase={phase} onRetry={retryClaim} onNavigate={onNavigate} />
      </section>
    </div>
  )
}

function RequestPanel({
  phase,
  onSubmit,
  onReset,
  onEmailChange,
}: {
  phase: KeysPhase
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onReset: () => void
  onEmailChange: (email: string) => void
}) {
  switch (phase.kind) {
    case "form":
    case "submitting":
      return (
        <form className={formStack} onSubmit={onSubmit}>
          <Field.Root
            required
            disabled={phase.kind === "submitting"}
            invalid={phase.kind === "form" && Boolean(phase.error)}
          >
            <Field.Label>Email</Field.Label>
            <Field.Input
              type="email"
              name="email"
              autoComplete="email"
              value={phase.email}
              onChange={(event) => onEmailChange(event.target.value)}
            />
            <Field.HelperText>We only use this address to send the magic link.</Field.HelperText>
            {phase.kind === "form" && phase.error ? (
              <Field.ErrorText>{phase.error}</Field.ErrorText>
            ) : null}
          </Field.Root>
          <Button type="submit" variant="solid" size="sm" loading={phase.kind === "submitting"}>
            Email me a key
          </Button>
        </form>
      )
    case "sent":
      return (
        <>
          <Alert
            tone="success"
            title="Check your inbox"
            description={`A magic link is on its way to ${phase.email}. Open it in this browser. The key is shown once and is not saved here.`}
          />
          <Button variant="ghost" size="sm" onClick={onReset}>
            Use a different email
          </Button>
        </>
      )
    case "claiming":
      return <p className={prose}>The magic link is being checked.</p>
    case "revealed":
    case "claim-error":
      return (
        <Button variant="ghost" size="sm" onClick={onReset}>
          Request a different key
        </Button>
      )
    default: {
      const exhaustiveCheck: never = phase
      return exhaustiveCheck
    }
  }
}

function ClaimPanel({
  phase,
  onRetry,
  onNavigate,
}: {
  phase: KeysPhase
  onRetry: (token: string) => void
  onNavigate: (route: DocsRoute) => void
}) {
  switch (phase.kind) {
    case "form":
    case "submitting":
    case "sent":
      return (
        <p className={prose}>
          After you open the magic link, the key appears here once. Calls and parameters are
          documented on the{" "}
          <Link
            href="#/docs/api"
            onClick={(event) => {
              event.preventDefault()
              onNavigate({ kind: "docs-api" })
            }}
          >
            HTTP API page
          </Link>
          .
        </p>
      )
    case "claiming":
      return <p className={prose}>Checking the magic link…</p>
    case "revealed":
      return (
        <>
          <Alert
            tone="warning"
            title="Copy this key now"
            description="This is the only time it is shown. Leave this page and it is gone. Store it somewhere you control."
          />
          <Clipboard label="API key" value={phase.apiKey} />
        </>
      )
    case "claim-error":
      return (
        <>
          <Alert tone="danger" title="Could not reveal a key" description={phase.message} />
          <Button variant="outline" size="sm" onClick={() => onRetry(phase.token)}>
            Try the link again
          </Button>
        </>
      )
    default: {
      const exhaustiveCheck: never = phase
      return exhaustiveCheck
    }
  }
}
