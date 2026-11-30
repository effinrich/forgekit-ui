import { useState, type FormEvent } from "react";
import { Check, CheckCircle2, Eye, EyeOff, KeyRound } from "lucide-react";
import { css } from "styled-system/css";
import { Alert, Button, Card, Checkbox, Field, PasswordInput, Separator, Tabs } from "../../ui";

const centerWrap = css({
  w: "full",
  maxW: "md",
  mx: "auto",
});

const formStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3.5",
});

const rowBetween = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
});

const ssoGrid = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "2",
});

const iconXs = css({ h: "3", w: "3" });
const iconSm = css({ h: "3.5", w: "3.5" });
const iconMd = css({ h: "4", w: "4" });

export function AuthSignIn() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("rich@forgekit.dev");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Enter a valid work email address.");
      setSubmittedMessage(null);
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      setSubmittedMessage(null);
      return;
    }
    setError(null);
    setSubmittedMessage(
      mode === "signin"
        ? `Authenticated ${email}${remember ? " (session remembered)" : ""}.`
        : `Workspace account provisioned for ${email}.`,
    );
  };

  return (
    <div className={centerWrap}>
      <Card.Root variant="outline">
        <Card.Header>
          <Card.Title>ForgeKit Workspace Access</Card.Title>
          <Card.Description>
            Sign in or create an account to sync custom presets and team tokens.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <Tabs.Root
            value={mode}
            onValueChange={(details) => {
              if (details.value === "signin" || details.value === "signup") {
                setMode(details.value);
                setError(null);
                setSubmittedMessage(null);
              }
            }}
          >
            <Tabs.List>
              <Tabs.Trigger value="signin">Sign In</Tabs.Trigger>
              <Tabs.Trigger value="signup">Create Account</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value={mode}>
              <form onSubmit={handleSubmit} className={formStack} noValidate>
                <Field.Root invalid={Boolean(error && !email.includes("@"))}>
                  <Field.Label>Work Email</Field.Label>
                  <Field.Input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@company.com"
                  />
                  {error && !email.includes("@") && <Field.ErrorText>{error}</Field.ErrorText>}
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

                {error && email.includes("@") && (
                  <Alert.Root tone="danger">
                    <Alert.Content>
                      <Alert.Title>Validation failed</Alert.Title>
                      <Alert.Description>{error}</Alert.Description>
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

                <Button type="submit" variant="solid" size="md">
                  {mode === "signin" ? "Sign In to Workspace" : "Create Workspace Account"}
                </Button>

                <Separator.Root>
                  <Separator.Line />
                  <Separator.Label>Or continue with</Separator.Label>
                  <Separator.Line />
                </Separator.Root>

                <div className={ssoGrid}>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmittedMessage("SSO passkey challenge dispatched.")}
                  >
                    <KeyRound className={iconSm} aria-hidden="true" />
                    <span>Passkey</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmittedMessage("GitHub Enterprise OAuth initiated.")}
                  >
                    <span>GitHub SSO</span>
                  </Button>
                </div>
              </form>
            </Tabs.Content>
          </Tabs.Root>
        </Card.Body>
      </Card.Root>
    </div>
  );
}
