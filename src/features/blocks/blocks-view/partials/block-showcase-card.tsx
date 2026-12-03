import { useState } from "react"
import { Check, Copy, Download, Monitor, Smartphone, Tablet } from "lucide-react"
import { css, cva } from "styled-system/css"
import { BLOCK_PROPS_MAP } from "../../../../shared/ai/generated-artifacts"
import { renderBlockPreview } from "../../../../shared/blocks"
import type { BlockCatalogItem } from "../../../../shared/types/design-system"
import {
  Badge,
  Clipboard,
  Code,
  DownloadTrigger,
  Skeleton,
  Table,
  Tabs,
} from "../../../../shared/ui"
import { useBlockSource } from "../../hooks"

type ViewportSize = "desktop" | "tablet" | "mobile"

interface BlockShowcaseCardProps {
  block: BlockCatalogItem
}

const cardShell = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: { base: "4", md: "5" },
  borderRadius: "lg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
})

const headerRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "3",
})

const titleRow = css({ display: "flex", alignItems: "center", gap: "2", flexWrap: "wrap" })
const blockTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "700",
  color: "fg.strong",
  margin: "0",
})
const blockSummary = css({
  mt: "1",
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.55",
  maxW: "2xl",
  margin: "0",
})
const primitivesRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "1.5",
  mt: "2",
})
const toolbarRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2.5",
})
const viewportGroup = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1",
  p: "0.5",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
})
const vpBtnBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  px: "2",
  py: "1",
  borderRadius: "sm",
  fontSize: "2xs",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
})
const vpBtnActive = css({ bg: "bg.subtle", color: "accent.hover" })
const vpBtnIdle = css({ bg: "transparent", color: "fg.muted", _hover: { color: "fg.strong" } })

const actionsRow = css({ display: "flex", alignItems: "center", gap: "2" })

const previewBackdrop = css({
  p: { base: "3", md: "5" },
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  overflowX: "auto",
})

const viewportFrame = cva({
  base: {
    mx: "auto",
    w: "full",
    containerType: "inline-size",
    transition: "max-width 180ms ease",
  },
  variants: {
    viewport: {
      desktop: { maxW: "full" },
      tablet: {
        maxW: "38rem",
        p: "2",
        borderRadius: "lg",
        borderWidth: "1px",
        borderStyle: "dashed",
        borderColor: "border.strong",
        bg: "bg.panel",
      },
      mobile: {
        maxW: "23.5rem",
        p: "2",
        borderRadius: "lg",
        borderWidth: "1px",
        borderStyle: "dashed",
        borderColor: "border.strong",
        bg: "bg.panel",
      },
    },
  },
  defaultVariants: {
    viewport: "desktop",
  },
})

const preBlock = css({
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.default",
  overflowX: "auto",
  maxH: "24rem",
  overflowY: "auto",
  lineHeight: "1.6",
  margin: "0",
})
const propsStack = css({ display: "flex", flexDirection: "column", gap: "3" })
const tableWrap = css({ overflowX: "auto", borderRadius: "md" })
const monoType = css({ fontFamily: "mono", fontSize: "2xs", color: "accent.hover" })
const descCell = css({ fontSize: "xs", color: "fg.muted" })
const skeletonStack = css({ display: "flex", flexDirection: "column", gap: "2", p: "4" })
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover" })

const VIEWPORT_OPTIONS: Array<{ id: ViewportSize; label: string; icon: typeof Monitor }> = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "tablet", label: "Tablet", icon: Tablet },
  { id: "mobile", label: "Mobile", icon: Smartphone },
]

export function BlockShowcaseCard({ block }: BlockShowcaseCardProps) {
  const [viewport, setViewport] = useState<ViewportSize>("desktop")
  const { source, loading } = useBlockSource(block.id)
  const blockProps = BLOCK_PROPS_MAP[block.id] ?? []
  const importSnippet = `import { ${block.name} } from "forgekit-ui/blocks"\n\nexport function Page() {\n  return <${block.name} />\n}`

  return (
    <article id={block.id} className={cardShell}>
      <div className={headerRow}>
        <div>
          <div className={titleRow}>
            <h2 className={blockTitle}>{block.name}</h2>
            <Badge tone="neutral">{block.category}</Badge>
          </div>
          <p className={blockSummary}>{block.summary}</p>
          <div className={primitivesRow}>
            {block.primitives.map((primitive) => (
              <Code key={primitive}>{primitive}</Code>
            ))}
          </div>
        </div>
      </div>

      <Tabs.Root defaultValue="preview">
        <div className={toolbarRow}>
          <Tabs.List>
            <Tabs.Trigger value="preview">Live Preview</Tabs.Trigger>
            <Tabs.Trigger value="props">Props API ({blockProps.length})</Tabs.Trigger>
            <Tabs.Trigger value="source">Source Code</Tabs.Trigger>
          </Tabs.List>

          <div className={actionsRow}>
            <fieldset aria-label={`Preview width for ${block.name}`} className={viewportGroup}>
              {VIEWPORT_OPTIONS.map((opt) => {
                const IconComp = opt.icon
                const active = viewport === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewport(opt.id)}
                    className={`${vpBtnBase} ${active ? vpBtnActive : vpBtnIdle}`}
                  >
                    <IconComp className={iconSm} aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                )
              })}
            </fieldset>

            <Clipboard.Root value={source ?? ""}>
              <Clipboard.Trigger aria-label={`Copy ${block.name} source`}>
                <Clipboard.Indicator
                  copied={
                    <>
                      <Check className={iconAccent} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  }
                >
                  <Copy className={iconSm} aria-hidden="true" />
                  <span>Copy</span>
                </Clipboard.Indicator>
              </Clipboard.Trigger>
            </Clipboard.Root>

            <DownloadTrigger
              variant="outline"
              size="sm"
              data={source ?? ""}
              fileName={`${block.id}.tsx`}
              mimeType="text/plain"
            >
              <Download className={iconSm} aria-hidden="true" />
              <span>.tsx</span>
            </DownloadTrigger>
          </div>
        </div>

        <Tabs.Content value="preview">
          <div className={previewBackdrop}>
            <div data-viewport={viewport} className={viewportFrame({ viewport })}>
              {renderBlockPreview(block.id)}
            </div>
          </div>
        </Tabs.Content>

        <Tabs.Content value="props">
          <div className={propsStack}>
            <pre className={preBlock}>
              <code>{importSnippet}</code>
            </pre>

            {blockProps.length > 0 ? (
              <div className={tableWrap}>
                <Table.Root>
                  <Table.Head>
                    <Table.Row>
                      <Table.Header>Prop</Table.Header>
                      <Table.Header>Type</Table.Header>
                      <Table.Header>Default</Table.Header>
                      <Table.Header>Description</Table.Header>
                    </Table.Row>
                  </Table.Head>
                  <Table.Body>
                    {blockProps.map((prop) => (
                      <Table.Row key={prop.name}>
                        <Table.Cell>
                          <Code>{prop.name}</Code>
                        </Table.Cell>
                        <Table.Cell>
                          <span className={monoType}>{prop.type}</span>
                        </Table.Cell>
                        <Table.Cell>
                          {prop.defaultValue ? <Code>{prop.defaultValue}</Code> : "—"}
                        </Table.Cell>
                        <Table.Cell>
                          <span className={descCell}>{prop.description || "—"}</span>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </div>
            ) : null}
          </div>
        </Tabs.Content>

        <Tabs.Content value="source">
          {loading ? (
            <div className={skeletonStack}>
              <Skeleton height="sm" width="half" />
              <Skeleton height="xs" width="full" />
              <Skeleton height="xs" width="quarter" />
            </div>
          ) : (
            <pre className={preBlock}>
              <code>{source}</code>
            </pre>
          )}
        </Tabs.Content>
      </Tabs.Root>
    </article>
  )
}
