import { useState } from 'react';
import { CheckCircle2, Trash2, Upload, X } from 'lucide-react';
import { css } from 'styled-system/css';
import { Alert, AlertDialog, Button, Card, Field, Fieldset, FileUpload, Switch } from '../../ui';

const stackLg = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '4',
  maxW: '2xl',
  mx: 'auto',
});
const stackMd = css({ display: 'flex', flexDirection: 'column', gap: '3' });
const switchRow = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '3',
  py: '2',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.subtle',
});
const switchMeta = css({ display: 'flex', flexDirection: 'column', gap: '0.5' });
const switchTitle = css({ fontSize: 'xs', fontWeight: '600', color: 'fg.strong' });
const switchDesc = css({ fontSize: 'xs', color: 'fg.muted' });
const dangerRow = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '3',
});
const iconSm = css({ h: '3.5', w: '3.5' });
const iconMd = css({ h: '4', w: '4' });

export function SettingsPageSection() {
  const [displayName, setDisplayName] = useState('Rich Tillman');
  const [handle, setHandle] = useState('@richtillman');
  const [releaseAlerts, setReleaseAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [banner, setBanner] = useState<{
    tone: 'success' | 'danger';
    title: string;
    body: string;
  } | null>(null);

  return (
    <div className={stackLg}>
      <Card.Root variant="outline">
        <Card.Header>
          <Card.Title>Profile &amp; Workspace Settings</Card.Title>
          <Card.Description>
            Manage maintainer profile, workspace brand mark, and notification preferences.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <div className={stackMd}>
            <Fieldset.Root>
              <Fieldset.Legend>Maintainer Identity</Fieldset.Legend>
              <Fieldset.HelperText>
                Displayed on published preset headers and audit history.
              </Fieldset.HelperText>
              <Field.Root>
                <Field.Label>Display Name</Field.Label>
                <Field.Input
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Registry Handle</Field.Label>
                <Field.Input value={handle} onChange={(event) => setHandle(event.target.value)} />
              </Field.Root>
            </Fieldset.Root>

            <FileUpload.Root maxFiles={1} accept="image/*">
              <FileUpload.Label>Workspace Logo Asset</FileUpload.Label>
              <FileUpload.Dropzone>
                <Upload className={iconMd} aria-hidden="true" />
                <span>Drop an SVG or PNG mark here, or browse local files</span>
                <FileUpload.Trigger>Choose Asset</FileUpload.Trigger>
              </FileUpload.Dropzone>
              <FileUpload.ItemGroup>
                <FileUpload.Context>
                  {({ acceptedFiles }) =>
                    acceptedFiles.map((file) => (
                      <FileUpload.Item key={file.name} file={file}>
                        <FileUpload.ItemName />
                        <FileUpload.ItemSizeText />
                        <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                          <X className={iconSm} aria-hidden="true" />
                        </FileUpload.ItemDeleteTrigger>
                      </FileUpload.Item>
                    ))
                  }
                </FileUpload.Context>
              </FileUpload.ItemGroup>
              <FileUpload.HiddenInput />
            </FileUpload.Root>

            <div className={stackMd}>
              <div className={switchRow}>
                <div className={switchMeta}>
                  <span className={switchTitle}>Token Contrast Warnings</span>
                  <span className={switchDesc}>
                    Notify when custom theme edits drop below WCAG AA 4.5:1.
                  </span>
                </div>
                <Switch.Root
                  checked={releaseAlerts}
                  onCheckedChange={(details) => setReleaseAlerts(Boolean(details.checked))}
                >
                  <Switch.Control>
                    <Switch.Thumb />
                  </Switch.Control>
                  <Switch.Label>Enable contrast alerts</Switch.Label>
                  <Switch.HiddenInput />
                </Switch.Root>
              </div>

              <div className={switchRow}>
                <div className={switchMeta}>
                  <span className={switchTitle}>Weekly Component Digest</span>
                  <span className={switchDesc}>
                    Summary of Ark UI v5 upstream updates and recipe diffs.
                  </span>
                </div>
                <Switch.Root
                  checked={weeklyDigest}
                  onCheckedChange={(details) => setWeeklyDigest(Boolean(details.checked))}
                >
                  <Switch.Control>
                    <Switch.Thumb />
                  </Switch.Control>
                  <Switch.Label>Enable weekly digest</Switch.Label>
                  <Switch.HiddenInput />
                </Switch.Root>
              </div>
            </div>
          </div>
        </Card.Body>
        <Card.Footer>
          <Button
            variant="solid"
            size="sm"
            onClick={() =>
              setBanner({
                tone: 'success',
                title: 'Settings saved',
                body: `Updated profile for ${displayName} (${handle}).`,
              })
            }
          >
            Save Changes
          </Button>
        </Card.Footer>
      </Card.Root>

      {banner && (
        <Alert.Root tone={banner.tone}>
          {banner.tone === 'success' && (
            <Alert.Icon>
              <CheckCircle2 className={iconMd} aria-hidden="true" />
            </Alert.Icon>
          )}
          <Alert.Content>
            <Alert.Title>{banner.title}</Alert.Title>
            <Alert.Description>{banner.body}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <Card.Root variant="subtle">
        <Card.Body>
          <div className={dangerRow}>
            <div className={switchMeta}>
              <span className={switchTitle}>Archive Workspace</span>
              <span className={switchDesc}>
                Permanently remove local presets and revoke workspace tokens.
              </span>
            </div>

            <AlertDialog.Root>
              <AlertDialog.Trigger>
                <Trash2 className={iconSm} aria-hidden="true" />
                <span>Archive Workspace</span>
              </AlertDialog.Trigger>
              <AlertDialog.Backdrop />
              <AlertDialog.Positioner>
                <AlertDialog.Content>
                  <AlertDialog.Title>Archive {displayName}&apos;s workspace?</AlertDialog.Title>
                  <AlertDialog.Description>
                    This removes saved local presets and invalidates active MCP workspace tokens.
                    You can re-import your DTCG JSON at any time.
                  </AlertDialog.Description>
                  <AlertDialog.Footer>
                    <AlertDialog.CancelTrigger>Cancel</AlertDialog.CancelTrigger>
                    <AlertDialog.ActionTrigger
                      onClick={() =>
                        setBanner({
                          tone: 'danger',
                          title: 'Workspace archived',
                          body: 'Local workspace preset state has been scheduled for cleanup.',
                        })
                      }
                    >
                      Confirm Archive
                    </AlertDialog.ActionTrigger>
                  </AlertDialog.Footer>
                </AlertDialog.Content>
              </AlertDialog.Positioner>
            </AlertDialog.Root>
          </div>
        </Card.Body>
      </Card.Root>
    </div>
  );
}
