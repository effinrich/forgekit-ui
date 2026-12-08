import { Check, CheckCircle2, TrendingUp } from "lucide-react"
import { css } from "styled-system/css"
import type { ThemeBuilderConfig } from "../../../../shared/types/design-system"
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Field,
  Progress,
  Stat,
  Status,
  Switch,
  Table,
  Tabs,
} from "../../../../shared/ui"

interface ThemePreviewCanvasProps {
  config: ThemeBuilderConfig
  onChange: (next: ThemeBuilderConfig) => void
  onSavePreset: () => void
  onReset: () => void
  onJumpToExport: () => void
  statusTitle: string
  statusDescription: string
}

const canvasFrame = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: { base: "4", md: "5" },
  borderRadius: "lg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  color: "fg.default",
  fontFamily: "sans",
})
const topGrid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "4",
})
const rowWrap = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2" })
const stackMd = css({ display: "flex", flexDirection: "column", gap: "3" })
const betweenRow = css({ display: "flex", alignItems: "center", justifyContent: "space-between" })
const iconXs = css({ h: "3", w: "3" })
const iconMd = css({ h: "4", w: "4" })
const previewSectionTitle = css({
  fontFamily: "heading",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
})

export function ThemePreviewCanvas({
  config,
  onChange,
  onSavePreset,
  onReset,
  onJumpToExport,
  statusTitle,
  statusDescription,
}: ThemePreviewCanvasProps) {
  return (
    <div data-theme-preview="true" className={canvasFrame}>
      <div className={topGrid}>
        <Card.Root variant="outline">
          <Card.Header>
            <h2 className={previewSectionTitle}>Workspace Preferences</h2>
            <Card.Description>
              Controls exported preset metadata while previewing live tokens, radii, and typography.
            </Card.Description>
          </Card.Header>
          <Card.Body>
            <div className={stackMd}>
              <Field.Root>
                <Field.Label>Design System Package</Field.Label>
                <Field.Input
                  value={config.packageName}
                  onChange={(event) => onChange({ ...config, packageName: event.target.value })}
                  placeholder="forgekit-ui"
                />
                <Field.HelperText>
                  Sets the exported preset slug, CSS header, and DTCG package metadata.
                </Field.HelperText>
              </Field.Root>
              <Switch.Root
                checked={config.includeLightTheme}
                onCheckedChange={(details) =>
                  onChange({ ...config, includeLightTheme: details.checked })
                }
              >
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                <Switch.Label>Include Alabaster light theme</Switch.Label>
                <Switch.HiddenInput />
              </Switch.Root>
              <Checkbox.Root
                checked={config.enforceZeroInlineStyles}
                onCheckedChange={(details) =>
                  onChange({ ...config, enforceZeroInlineStyles: details.checked === true })
                }
              >
                <Checkbox.Control>
                  <Checkbox.Indicator>
                    <Check className={iconXs} aria-hidden="true" />
                  </Checkbox.Indicator>
                </Checkbox.Control>
                <Checkbox.Label>Enforce zero inline styles</Checkbox.Label>
                <Checkbox.HiddenInput />
              </Checkbox.Root>
            </div>
          </Card.Body>
          <Card.Footer>
            <div className={rowWrap}>
              <Button variant="solid" size="sm" onClick={onSavePreset}>
                Save Preset
              </Button>
              <Button variant="outline" size="sm" onClick={onReset}>
                Reset
              </Button>
              <Button variant="ghost" size="sm" onClick={onJumpToExport}>
                Export Code
              </Button>
            </div>
          </Card.Footer>
        </Card.Root>

        <div className={stackMd}>
          <Stat.Root>
            <Stat.Label>Components Covered</Stat.Label>
            <Stat.ValueRow>
              <Stat.ValueText>84</Stat.ValueText>
              <Stat.Trend data-trend="up">
                <TrendingUp className={iconXs} aria-hidden="true" />
                100%
              </Stat.Trend>
            </Stat.ValueRow>
            <Stat.HelpText>Adapts to custom neutral &amp; accent ramps</Stat.HelpText>
          </Stat.Root>

          <Card.Root variant="subtle" size="sm">
            <Card.Body>
              <div className={stackMd}>
                <div className={rowWrap}>
                  <Badge tone="emerald">
                    {config.includeLightTheme ? "Dual Theme" : "Dark Only"}
                  </Badge>
                  <Badge tone="neutral">{config.packageName.trim() || "forgekit-ui"}</Badge>
                  <Status.Root tone="emerald">
                    <Status.Dot />
                    <Status.Label>Live tokens</Status.Label>
                  </Status.Root>
                </div>
                <Progress.Root value={88} min={0} max={100}>
                  <div className={betweenRow}>
                    <Progress.Label>Contrast Budget</Progress.Label>
                    <Progress.ValueText />
                  </div>
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
              </div>
            </Card.Body>
          </Card.Root>

          <Alert.Root tone="success">
            <Alert.Icon>
              <CheckCircle2 className={iconMd} aria-hidden="true" />
            </Alert.Icon>
            <Alert.Content>
              <Alert.Title>{statusTitle}</Alert.Title>
              <Alert.Description>{statusDescription}</Alert.Description>
            </Alert.Content>
          </Alert.Root>
        </div>
      </div>

      <Tabs.Root defaultValue="table">
        <Tabs.List>
          <Tabs.Trigger value="table">Token Table</Tabs.Trigger>
          <Tabs.Trigger value="notes">Contrast Notes</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="table">
          <Table.Root>
            <Table.Head>
              <Table.Row>
                <Table.Header>Semantic Role</Table.Header>
                <Table.Header>Token</Table.Header>
                <Table.Header>Layer</Table.Header>
              </Table.Row>
            </Table.Head>
            <Table.Body>
              <Table.Row>
                <Table.Cell>Canvas Surface</Table.Cell>
                <Table.Cell>bg.canvas</Table.Cell>
                <Table.Cell>60% Base</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Panel Surface</Table.Cell>
                <Table.Cell>bg.panel</Table.Cell>
                <Table.Cell>30% Structure</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Primary Accent</Table.Cell>
                <Table.Cell>accent.default</Table.Cell>
                <Table.Cell>10% Action</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Root>
        </Tabs.Content>
        <Tabs.Content value="notes">
          All exported presets compute separate Obsidian dark and Alabaster light foreground ink
          tokens to preserve WCAG AA contrast on buttons, badges, and focus rings.
        </Tabs.Content>
      </Tabs.Root>
    </div>
  )
}
