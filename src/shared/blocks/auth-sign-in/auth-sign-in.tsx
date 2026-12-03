import { useState, type FormEvent } from "react"
import { Check, CheckCircle2, Eye, EyeOff, KeyRound } from "lucide-react"
import { css } from "styled-system/css"
import { Alert, Button, Card, Checkbox, Field, PasswordInput, Separator, Tabs } from "forgekit-ui"

export interface AuthSignInProvider {
  /** Unique SSO provider identifier. */
  id: string
  /** Button label for this provider. */
  label: string
}

export interface AuthSignInSubmitPayload {
  /** Active auth tab mode. */
  mode: "signin" | "signup"
  /** Submitted email address. */
  email: string
  /** Submitted password. */
  password: string
  /** Whether "Remember this device" was checked. */
  remember: boolean
}

export interface AuthSignInProps {
  /** Card header title. @default "ForgeKit Workspace Access" */
  title?: string
  /** Supporting subtitle under the header. @default "Sign in or create an account to sync custom presets and team tokens." */
  description?: string
  /** Initial authentication tab. @default "signin" */
  defaultMode?: "signin" | "signup"
  /** Initial email field value. @default "rich@forgekit.dev" */
  defaultEmail?: string
  /** Initial state for the "Remember this device" checkbox. @default true */
  defaultRemember?: boolean
  /** Third-party or passwordless SSO provider buttons. */
  providers?: readonly AuthSignInProvider[]
  /** Disables submit button and shows loading state. @default false */
  loading?: boolean
  /** External server-side validation or auth error message. */
  error?: string | null
  /** Callback fired on valid form submission. */
  onSubmit?: (payload: AuthSignInSubmitPayload) => void
  /** Callback fired when an SSO provider button is clicked. */
  onProviderClick?: (providerId: string) => void
}

const DEFAULT_PROVIDERS: readonly AuthSignInProvider[] = [
  { id: "passkey", label: "Passkey" },
  { id: "github", label: "GitHub SSO" },
]

const centerWrap = css({
  w: "full",
  maxW: "md",
  mx: "auto",
})

const formStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3.5",
})

const rowBetween = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})

const ssoGrid = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "2",
})

const iconXs = css({ h: "3", w: "3" })
const iconSm = css({ h: "3.5", w: "3.5" })
const iconMd = css({ h: "4", w: "4" })

export function AuthSignIn({
  title = "ForgeKit Workspace Access",
  description = "Sign in or create an account to sync custom presets and team tokens.",
  defaultMode = "signin",
  defaultEmail = "rich@forgekit.dev",
  defaultRemember = true,
  providers = DEFAULT_PROVIDERS,
  loading = false,
  error: externalError = null,
  onSubmit,
  onProviderClick,
}: AuthSignInProps = {}) {
  const [mode, setMode] = useState<"signin" | "signup">(defaultMode)
  const [email, setEmail] = useState(defaultEmail)
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(defaultRemember)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null)

  const activeError = externalError ?? validationError

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.includes("@")) {
      setValidationError("Enter a valid work email address.")
      setSubmittedMessage(null)
      return
    }
    if (password.length < 8) {
      setValidationError("Password must be at least 8 characters.")
      setSubmittedMessage(null)
      return
    }
    setValidationError(null)
    onSubmit?.({ mode, email, password, remember })
    setSubmittedMessage(
      mode === "signin"
        ? `Authenticated ${email}${remember ? " (session remembered)" : ""}.`
        : `Workspace account provisioned for ${email}.`,
    )
  }

  return (
    <div className={centerWrap}>
      <Card.Root variant="outline">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Body>
          <Tabs.Root
            value={mode}
            onValueChange={(details) => {
              if (details.value === "signin" || details.value === "signup") {
                setMode(details.value)
                setValidationError(null)
                setSubmittedMessage(null)
              }
            }}
          >
            <Tabs.List>
              <Tabs.Trigger value="signin">Sign In</Tabs.Trigger>
              <Tabs.Trigger value="signup">Create Account</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value={mode}>
              <form onSubmit={handleSubmit} className={formStack} noValidate>
                <Field.Root invalid={Boolean(activeError && !email.includes("@"))}>
                  <Field.Label>Work Email</Field.Label>
                  <Field.Input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@company.com"
                  />
                  {activeError && !email.includes("@") && (
                    <Field.ErrorText>{activeError}</Field.ErrorText>
                  )}
                </Field.Root>

                <PasswordInput.Root>
                  <PasswordInput.Label>Password</PasswordInput.Label>
                  <PasswordInput.Control>
                    <PasswordInput.Input
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Minimum 8 characters"
                    />
                    <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
                      <PasswordInput.Indicator
                        fallback={<EyeOff className={iconSm} aria-hidden="true" />}
                      >
                        <Eye className={iconSm} aria-hidden="true" />
                      </PasswordInput.Indicator>
                    </PasswordInput.VisibilityTrigger>
                  </PasswordInput.Control>
                </PasswordInput.Root>

                <div className={rowBetween}>
                  <Checkbox.Root
                    checked={remember}
                    onCheckedChange={(details) => setRemember(details.checked === true)}
                  >
                    <Checkbox.Control>
                      <Checkbox.Indicator>
                        <Check className={iconXs} aria-hidden="true" />
                      </Checkbox.Indicator>
                    </Checkbox.Control>
                    <Checkbox.Label>Remember this device</Checkbox.Label>
                    <Checkbox.HiddenInput />
                  </Checkbox.Root>
                </div>

                {activeError && email.includes("@") && (
                  <Alert.Root tone="danger">
                    <Alert.Content>
                      <Alert.Title>Validation failed</Alert.Title>
                      <Alert.Description>{activeError}</Alert.Description>
                    </Alert.Content>
                  </Alert.Root>
                )}

                {submittedMessage && (
                  <Alert.Root tone="success">
                    <Alert.Icon>
                      <CheckCircle2 className={iconMd} aria-hidden="true" />
                    </Alert.Icon>
                    <Alert.Content>
                      <Alert.Title>Access granted</Alert.Title>
                      <Alert.Description>{submittedMessage}</Alert.Description>
                    </Alert.Content>
                  </Alert.Root>
                )}

                <Button type="submit" variant="solid" size="md" loading={loading}>
                  {mode === "signin" ? "Sign In to Workspace" : "Create Workspace Account"}
                </Button>

                {providers.length > 0 && (
                  <>
                    <Separator.Root>
                      <Separator.Line />
                      <Separator.Label>Or continue with</Separator.Label>
                      <Separator.Line />
                    </Separator.Root>

                    <div className={ssoGrid}>
                      {providers.map((provider) => (
                        <Button
                          key={provider.id}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            onProviderClick?.(provider.id)
                            setSubmittedMessage(`${provider.label} challenge dispatched.`)
                          }}
                        >
                          {provider.id === "passkey" && (
                            <KeyRound className={iconSm} aria-hidden="true" />
                          )}
                          <span>{provider.label}</span>
                        </Button>
                      ))}
                    </div>
                  </>
                )}
              </form>
            </Tabs.Content>
          </Tabs.Root>
        </Card.Body>
      </Card.Root>
    </div>
  )
}
