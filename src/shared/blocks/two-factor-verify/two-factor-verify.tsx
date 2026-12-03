import { useState } from "react"
import { CheckCircle2, ShieldCheck } from "lucide-react"
import { css } from "styled-system/css"
import { Alert, Button, Card, PinInput, Separator, Timer } from "forgekit-ui"

export interface TwoFactorVerifyProps {
  /** Card header title. @default "Two-Factor Verification" */
  title?: string
  /** Explanatory copy below the title. @default "Enter the 6-digit code from your authenticator app to confirm this deployment." */
  description?: string
  /** Number of PIN/OTP digits. @default 6 */
  length?: number
  /** Rotation/resend countdown duration in milliseconds. @default 30000 */
  resendCooldownMs?: number
  /** Disables verification button and shows loading state. @default false */
  loading?: boolean
  /** Optional external verification error message. */
  error?: string | null
  /** Callback fired when the full code is verified or completed. */
  onVerify?: (code: string) => void
  /** Callback fired when the user requests a backup/resend code. */
  onResend?: () => void
}

const centerWrap = css({ w: "full", maxW: "md", mx: "auto" })
const stack = css({ display: "flex", flexDirection: "column", gap: "4" })
const headerRow = css({ display: "flex", alignItems: "center", gap: "2" })
const timerRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
})
const hintCopy = css({ fontSize: "xs", color: "fg.muted", margin: "0" })
const iconMd = css({ h: "4", w: "4" })
const iconAccent = css({ h: "4", w: "4", color: "accent.hover" })

export function TwoFactorVerify({
  title = "Two-Factor Verification",
  description = "Enter the 6-digit code from your authenticator app to confirm this deployment.",
  length = 6,
  resendCooldownMs = 30_000,
  loading = false,
  error = null,
  onVerify,
  onResend,
}: TwoFactorVerifyProps = {}) {
  const [code, setCode] = useState<string[]>(() => Array.from({ length }, () => ""))
  const [status, setStatus] = useState<"idle" | "verified" | "resent">("idle")

  const joined = code.join("")
  const indices = Array.from({ length }, (_, index) => index)

  const handleVerify = (submittedCode: string) => {
    if (submittedCode.length === length) {
      setStatus("verified")
      onVerify?.(submittedCode)
    }
  }

  return (
    <div className={centerWrap}>
      <Card.Root variant="outline">
        <Card.Header>
          <div className={headerRow}>
            <ShieldCheck className={iconAccent} aria-hidden="true" />
            <Card.Title>{title}</Card.Title>
          </div>
          <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Body>
          <div className={stack}>
            <PinInput.Root
              value={code}
              onValueChange={(details) => {
                setCode(details.value)
                if (details.valueAsString.length < length && status === "verified") {
                  setStatus("idle")
                }
              }}
              onValueComplete={(details) => handleVerify(details.valueAsString)}
            >
              <PinInput.Label>Authenticator Code</PinInput.Label>
              <PinInput.Control>
                {indices.map((index) => (
                  <PinInput.Input key={index} index={index} />
                ))}
              </PinInput.Control>
              <PinInput.HiddenInput />
            </PinInput.Root>

            {error && (
              <Alert.Root tone="danger">
                <Alert.Content>
                  <Alert.Title>Verification failed</Alert.Title>
                  <Alert.Description>{error}</Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}

            {status === "verified" && !error && (
              <Alert.Root tone="success">
                <Alert.Icon>
                  <CheckCircle2 className={iconMd} aria-hidden="true" />
                </Alert.Icon>
                <Alert.Content>
                  <Alert.Title>Code verified</Alert.Title>
                  <Alert.Description>
                    Hardware-backed MFA token {joined} accepted.
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}

            {status === "resent" && (
              <Alert.Root tone="info">
                <Alert.Content>
                  <Alert.Title>Recovery code dispatched</Alert.Title>
                  <Alert.Description>
                    A fresh one-time verification code was sent to your backup channel.
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}

            <Button
              variant="solid"
              size="md"
              loading={loading}
              disabled={joined.length < length}
              onClick={() => handleVerify(joined)}
            >
              Verify Code
            </Button>

            <Separator.Root>
              <Separator.Line />
            </Separator.Root>

            <div className={timerRow}>
              <div>
                <p className={hintCopy}>Next TOTP rotation window</p>
                <Timer.Root countdown startMs={resendCooldownMs} autoStart>
                  <Timer.Area>
                    <Timer.Item type="minutes" />
                    <Timer.Separator>:</Timer.Separator>
                    <Timer.Item type="seconds" />
                  </Timer.Area>
                  <Timer.Control>
                    <Timer.ActionTrigger
                      action="restart"
                      onClick={() => {
                        setStatus("resent")
                        onResend?.()
                      }}
                    >
                      Resend Backup Code
                    </Timer.ActionTrigger>
                  </Timer.Control>
                </Timer.Root>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card.Root>
    </div>
  )
}
