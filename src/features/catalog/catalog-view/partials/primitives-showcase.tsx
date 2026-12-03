import { useState } from "react"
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
} from "../../../../shared/ui"

const gridStyles = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
  gap: "4",
})

const tileStyles = css({
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "4",
})

const tileHeaderStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: "3",
})

const tileTitleStyles = css({
  fontFamily: "display",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
})

const tileMetaStyles = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
})

const rowWrapStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
})

const stackStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
})

const verticalSepRow = css({
  display: "flex",
  alignItems: "center",
  gap: "3",
  h: "6",
  fontSize: "xs",
  color: "fg.muted",
})

const iconSizeStyles = css({ h: "4", w: "4" })
const smallIconStyles = css({ h: "3.5", w: "3.5" })
const accentIconStyles = css({ h: "3.5", w: "3.5", color: "accent.hover" })

const containerPreviewShell = css({
  w: "full",
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "dashed",
  borderColor: "border.strong",
  bg: "bg.subtle",
})

const containerPreviewBody = css({
  borderRadius: "sm",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "2.5",
  fontSize: "xs",
  color: "fg.muted",
})

const presetExportPayload = JSON.stringify(
  { preset: "forgekit-ui", components: 85, inlineStyles: 0 },
  null,
  2,
)

export function PrimitivesShowcase() {
  const [swapped, setSwapped] = useState(false)

  return (
    <div className={gridStyles}>
      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Button</h3>
          <span className={tileMetaStyles}>cva</span>
        </div>
        <div className={rowWrapStyles}>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>IconButton &amp; Toggle</h3>
          <span className={tileMetaStyles}>cva + Ark Toggle</span>
        </div>
        <div className={rowWrapStyles}>
          <IconButton variant="solid" size="sm" aria-label="Create component">
            <Plus className={iconSizeStyles} aria-hidden="true" />
          </IconButton>
          <IconButton variant="outline" size="sm" aria-label="Open documentation">
            <ArrowUpRight className={iconSizeStyles} aria-hidden="true" />
          </IconButton>
          <Toggle.Root variant="outline" size="sm" aria-label="Mute studio sounds">
            <Toggle.Indicator fallback={<Volume2 className={smallIconStyles} aria-hidden="true" />}>
              <VolumeX className={smallIconStyles} aria-hidden="true" />
            </Toggle.Indicator>
            <span>Mute</span>
          </Toggle.Root>
          <Toggle.Root variant="subtle" size="sm" defaultPressed aria-label="Pin preset">
            <Bookmark className={smallIconStyles} aria-hidden="true" />
            <span>Pinned</span>
          </Toggle.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Badge</h3>
          <span className={tileMetaStyles}>cva</span>
        </div>
        <div className={rowWrapStyles}>
          <Badge tone="neutral">Neutral</Badge>
          <Badge tone="emerald">Verified</Badge>
          <Badge tone="amber">Warning</Badge>
          <Badge tone="crimson">Critical</Badge>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Heading &amp; Text</h3>
          <span className={tileMetaStyles}>cva</span>
        </div>
        <div className={stackStyles}>
          <Heading size="md">Obsidian Preset</Heading>
          <Text size="xs" tone="muted">
            Zero runtime styling overhead with statically extracted Panda CSS v2 layers.
          </Text>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Icon &amp; Link</h3>
          <span className={tileMetaStyles}>cva</span>
        </div>
        <div className={rowWrapStyles}>
          <Icon size="md" tone="accent">
            <Sparkles className={iconSizeStyles} aria-hidden="true" />
          </Icon>
          <Link href="#preset-docs" tone="accent">
            Inspect preset tokens
            <ArrowUpRight className={smallIconStyles} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Code &amp; Kbd</h3>
          <span className={tileMetaStyles}>cva</span>
        </div>
        <div className={rowWrapStyles}>
          <Code>definePreset(obsidianPreset)</Code>
          <Kbd>⌘K</Kbd>
          <Kbd>Esc</Kbd>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Container</h3>
          <span className={tileMetaStyles}>cva · 1200px default</span>
        </div>
        <div className={containerPreviewShell}>
          <Container size="xl" padding="sm">
            <div className={containerPreviewBody}>
              Centered 75rem (1200px) max-width with responsive padding.
            </div>
          </Container>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Separator</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <div className={stackStyles}>
          <Separator.Root tone="default">
            <Separator.Line />
          </Separator.Root>
          <Separator.Root tone="strong">
            <Separator.Line />
            <Separator.Label>Layer Split</Separator.Label>
            <Separator.Line />
          </Separator.Root>
          <div className={verticalSepRow}>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Clipboard</h3>
          <span className={tileMetaStyles}>Ark Clipboard</span>
        </div>
        <Clipboard.Root value="npm install @ark-ui/react @pandacss/dev">
          <Clipboard.Label>Install Command</Clipboard.Label>
          <Clipboard.Control>
            <Clipboard.Input readOnly />
            <Clipboard.Trigger aria-label="Copy install command">
              <Clipboard.Indicator
                copied={
                  <>
                    <Check className={accentIconStyles} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                }
              >
                <Copy className={smallIconStyles} aria-hidden="true" />
                <span>Copy</span>
              </Clipboard.Indicator>
            </Clipboard.Trigger>
          </Clipboard.Control>
        </Clipboard.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>QrCode</h3>
          <span className={tileMetaStyles}>Ark QrCode</span>
        </div>
        <div className={rowWrapStyles}>
          <QrCode.Root value="https://obsidian-ui.dev/preset" size="sm">
            <QrCode.Frame aria-label="Obsidian preset QR code">
              <QrCode.Pattern />
            </QrCode.Frame>
            <QrCode.DownloadTrigger fileName="obsidian-preset.svg" mimeType="image/svg+xml">
              <Download className={smallIconStyles} aria-hidden="true" />
              <span>Export SVG</span>
            </QrCode.DownloadTrigger>
          </QrCode.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>DownloadTrigger</h3>
          <span className={tileMetaStyles}>Ark DownloadTrigger</span>
        </div>
        <div className={rowWrapStyles}>
          <DownloadTrigger
            variant="solid"
            size="sm"
            data={presetExportPayload}
            fileName="obsidian-preset.json"
            mimeType="application/json"
          >
            <Download className={smallIconStyles} aria-hidden="true" />
            <span>Export JSON</span>
          </DownloadTrigger>
          <DownloadTrigger
            variant="outline"
            size="sm"
            data="/* Obsidian Panda CSS v2 Preset */"
            fileName="obsidian-tokens.css"
            mimeType="text/css"
          >
            <span>Download CSS</span>
          </DownloadTrigger>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Swap</h3>
          <span className={tileMetaStyles}>Ark Swap</span>
        </div>
        <div className={rowWrapStyles}>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSwapped((prev) => !prev)}
            aria-label="Toggle icon swap preview"
          >
            <Swap.Root swap={swapped}>
              <Swap.Indicator type="on">
                <Sun className={smallIconStyles} aria-hidden="true" />
              </Swap.Indicator>
              <Swap.Indicator type="off">
                <Moon className={smallIconStyles} aria-hidden="true" />
              </Swap.Indicator>
            </Swap.Root>
            <span>{swapped ? "Alabaster Light" : "Obsidian Dark"}</span>
          </Button>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Status</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <div className={rowWrapStyles}>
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
      </section>
    </div>
  )
}
