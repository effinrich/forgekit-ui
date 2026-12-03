import { useState, type ReactNode } from "react"
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Download,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react"
import { css } from "styled-system/css"
import {
  Badge,
  Button,
  Clipboard,
  Code,
  Container,
  DownloadTrigger,
  Heading,
  Icon,
  IconButton,
  Kbd,
  Link,
  QrCode,
  Separator,
  Status,
  Swap,
  Text,
  Toggle,
} from "../../ui"

const rowWrap = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2.5" })
const colStack = css({ display: "flex", flexDirection: "column", gap: "3", w: "full", maxW: "md" })
const vSepRow = css({
  display: "flex",
  alignItems: "center",
  gap: "3",
  h: "6",
  fontSize: "xs",
  color: "fg.muted",
})
const iconSm = css({ h: "3.5", w: "3.5" })
const iconMd = css({ h: "4", w: "4" })
const accentSm = css({ h: "3.5", w: "3.5", color: "accent.hover" })
const containerShell = css({
  w: "full",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "dashed",
  borderColor: "border.strong",
  bg: "bg.subtle",
})
const containerInner = css({
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "3",
  fontSize: "xs",
  color: "fg.muted",
})

function SwapPreview() {
  const [swapped, setSwapped] = useState(false)
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setSwapped((prev) => !prev)}
      aria-label="Toggle icon swap"
    >
      <Swap.Root swap={swapped}>
        <Swap.Indicator type="on">
          <Sun className={iconSm} aria-hidden="true" />
        </Swap.Indicator>
        <Swap.Indicator type="off">
          <Moon className={iconSm} aria-hidden="true" />
        </Swap.Indicator>
      </Swap.Root>
      <span>{swapped ? "Alabaster Light" : "Obsidian Dark"}</span>
    </Button>
  )
}

export const PRIMITIVES_PREVIEWS: Record<string, () => ReactNode> = {
  button: () => (
    <div className={rowWrap}>
      <Button variant="solid" size="sm">
        Primary
      </Button>
      <Button variant="outline" size="sm">
        Outline
      </Button>
      <Button variant="ghost" size="sm">
        Ghost
      </Button>
      <Button variant="danger" size="sm">
        Danger
      </Button>
    </div>
  ),
  "icon-button": () => (
    <div className={rowWrap}>
      <IconButton variant="solid" size="sm" aria-label="Add token">
        <Plus className={iconMd} aria-hidden="true" />
      </IconButton>
      <IconButton variant="outline" size="md" aria-label="Open link">
        <ArrowUpRight className={iconMd} aria-hidden="true" />
      </IconButton>
      <IconButton variant="ghost" size="md" aria-label="Bookmark item">
        <Bookmark className={iconMd} aria-hidden="true" />
      </IconButton>
    </div>
  ),
  badge: () => (
    <div className={rowWrap}>
      <Badge tone="neutral">Neutral</Badge>
      <Badge tone="emerald">Verified</Badge>
      <Badge tone="amber">Warning</Badge>
      <Badge tone="crimson">Critical</Badge>
    </div>
  ),
  text: () => (
    <div className={colStack}>
      <Text size="md" tone="default">
        ForgeKit UI uses semantic typography tokens across Obsidian and Alabaster themes.
      </Text>
      <Text size="sm" tone="default">
        Body prose renders in Public Sans with relaxed line-height for technical documentation.
      </Text>
      <Text size="xs" tone="muted">
        Muted caption text maintains WCAG AA contrast against both dark and light panels.
      </Text>
    </div>
  ),
  heading: () => (
    <div className={colStack}>
      <Heading size="xl">ForgeKit Design System</Heading>
      <Heading size="lg">Composable Slot Recipes</Heading>
      <Heading size="md">Zero Runtime Overhead</Heading>
    </div>
  ),
  icon: () => (
    <div className={rowWrap}>
      <Icon size="sm" tone="muted">
        <Sparkles className={iconSm} aria-hidden="true" />
      </Icon>
      <Icon size="md" tone="accent">
        <Sparkles className={iconMd} aria-hidden="true" />
      </Icon>
      <Icon size="lg" tone="inherit">
        <Sparkles className={iconMd} aria-hidden="true" />
      </Icon>
    </div>
  ),
  link: () => (
    <div className={rowWrap}>
      <Link href="#/docs/tokens" tone="accent">
        Inspect Semantic Tokens
        <ArrowUpRight className={iconSm} aria-hidden="true" />
      </Link>
      <Link href="#/ai-mcp" tone="default">
        Configure MCP Servers
      </Link>
    </div>
  ),
  code: () => (
    <div className={rowWrap}>
      <Code>definePreset(forgekitPreset)</Code>
      <Code>npm run panda:css</Code>
    </div>
  ),
  kbd: () => (
    <div className={rowWrap}>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  ),
  container: () => (
    <div className={containerShell}>
      <Container size="xl" padding="sm">
        <div className={containerInner}>
          Centered <Code>1200px</Code> (<Code>75rem</Code>) default max-width with responsive
          top/bottom/left/right padding.
        </div>
      </Container>
    </div>
  ),
  clipboard: () => (
    <div className={colStack}>
      <Clipboard.Root value="npx skills add chakra-ui/panda">
        <Clipboard.Label>Install Official Panda CSS Skills</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input readOnly />
          <Clipboard.Trigger aria-label="Copy install command">
            <Clipboard.Indicator
              copied={
                <>
                  <Check className={accentSm} aria-hidden="true" />
                  <span>Copied</span>
                </>
              }
            >
              <Copy className={iconSm} aria-hidden="true" />
              <span>Copy</span>
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard.Root>
    </div>
  ),
  separator: () => (
    <div className={colStack}>
      <Separator.Root tone="default">
        <Separator.Line />
      </Separator.Root>
      <Separator.Root tone="strong">
        <Separator.Line />
        <Separator.Label>Layer Split</Separator.Label>
        <Separator.Line />
      </Separator.Root>
      <div className={vSepRow}>
        <span>Tokens</span>
        <Separator.Root orientation="vertical" tone="default">
          <Separator.Line />
        </Separator.Root>
        <span>Recipes</span>
        <Separator.Root orientation="vertical" tone="default">
          <Separator.Line />
        </Separator.Root>
        <span>Stories</span>
      </div>
    </div>
  ),
  toggle: () => (
    <div className={rowWrap}>
      <Toggle.Root variant="outline" size="sm" aria-label="Toggle mute">
        <Toggle.Indicator fallback={<Volume2 className={iconSm} aria-hidden="true" />}>
          <VolumeX className={iconSm} aria-hidden="true" />
        </Toggle.Indicator>
        <span>Mute</span>
      </Toggle.Root>
      <Toggle.Root variant="subtle" size="sm" defaultPressed aria-label="Toggle pin">
        <Bookmark className={iconSm} aria-hidden="true" />
        <span>Pinned</span>
      </Toggle.Root>
    </div>
  ),
  "qr-code": () => (
    <QrCode.Root value="https://forgekit.ui/preset" size="sm">
      <QrCode.Frame aria-label="ForgeKit preset QR code">
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.DownloadTrigger fileName="forgekit-preset.svg" mimeType="image/svg+xml">
        <Download className={iconSm} aria-hidden="true" />
        <span>Export SVG</span>
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  ),
  "download-trigger": () => (
    <div className={rowWrap}>
      <DownloadTrigger
        variant="solid"
        size="sm"
        data={JSON.stringify({ preset: "forgekit", components: 85 }, null, 2)}
        fileName="forgekit-preset.json"
        mimeType="application/json"
      >
        <Download className={iconSm} aria-hidden="true" />
        <span>Export JSON</span>
      </DownloadTrigger>
      <DownloadTrigger
        variant="outline"
        size="sm"
        data="/* ForgeKit CSS Variables */"
        fileName="forgekit-tokens.css"
        mimeType="text/css"
      >
        <span>Export CSS</span>
      </DownloadTrigger>
    </div>
  ),
  swap: () => <SwapPreview />,
  status: () => (
    <div className={rowWrap}>
      <Status.Root tone="emerald">
        <Status.Dot>
          <Status.Pulse />
        </Status.Dot>
        <Status.Label>Operational</Status.Label>
      </Status.Root>
      <Status.Root tone="amber">
        <Status.Dot />
        <Status.Label>Building</Status.Label>
      </Status.Root>
      <Status.Root tone="crimson">
        <Status.Dot />
        <Status.Label>Degraded</Status.Label>
      </Status.Root>
      <Status.Root tone="neutral">
        <Status.Dot />
        <Status.Label>Idle</Status.Label>
      </Status.Root>
    </div>
  ),
}
