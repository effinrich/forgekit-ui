import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { css } from 'styled-system/css';
import { Alert, Button, Card, PinInput, Separator, Timer } from '../../ui';

const centerWrap = css({ w: 'full', maxW: 'md', mx: 'auto' });
const stack = css({ display: 'flex', flexDirection: 'column', gap: '4' });
const headerRow = css({ display: 'flex', alignItems: 'center', gap: '2' });
const timerRow = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '3',
});
const hintCopy = css({ fontSize: 'xs', color: 'fg.muted', margin: '0' });
const iconMd = css({ h: '4', w: '4' });
const iconAccent = css({ h: '4', w: '4', color: 'accent.hover' });

export function TwoFactorVerify() {
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const [status, setStatus] = useState<'idle' | 'verified' | 'resent'>('idle');

  const joined = code.join('');

  const handleVerify = () => {
    if (joined.length === 6) {
      setStatus('verified');
    }
  };

  return (
    <div className={centerWrap}>
      <Card.Root variant="outline">
        <Card.Header>
          <div className={headerRow}>
            <ShieldCheck className={iconAccent} aria-hidden="true" />
            <Card.Title>Two-Factor Verification</Card.Title>
          </div>
          <Card.Description>
            Enter the 6-digit code from your authenticator app to confirm this deployment.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <div className={stack}>
            <PinInput.Root
              value={code}
              onValueChange={(details) => {
                setCode(details.value);
                if (details.valueAsString.length < 6 && status === 'verified') {
                  setStatus('idle');
                }
              }}
              onValueComplete={() => setStatus('verified')}
            >
              <PinInput.Label>Authenticator Code</PinInput.Label>
              <PinInput.Control>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <PinInput.Input key={index} index={index} />
                ))}
              </PinInput.Control>
              <PinInput.HiddenInput />
            </PinInput.Root>

            {status === 'verified' && (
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

            {status === 'resent' && (
              <Alert.Root tone="info">
                <Alert.Content>
                  <Alert.Title>Recovery code dispatched</Alert.Title>
                  <Alert.Description>
                    A fresh one-time verification code was sent to your backup channel.
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}

            <Button variant="solid" size="md" disabled={joined.length < 6} onClick={handleVerify}>
              Verify Code
            </Button>

            <Separator.Root>
              <Separator.Line />
            </Separator.Root>

            <div className={timerRow}>
              <div>
                <p className={hintCopy}>Next TOTP rotation window</p>
                <Timer.Root countdown startMs={30_000} autoStart>
                  <Timer.Area>
                    <Timer.Item type="minutes" />
                    <Timer.Separator>:</Timer.Separator>
                    <Timer.Item type="seconds" />
                  </Timer.Area>
                  <Timer.Control>
                    <Timer.ActionTrigger action="restart" onClick={() => setStatus('resent')}>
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
  );
}
