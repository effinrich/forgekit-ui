import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy } from "lucide-react"
import { css } from "styled-system/css"
import { COMPONENT_CALLABLE_MAP, COMPONENT_PROPS_MAP } from "../../../shared/ai/generated-artifacts"
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from "../../../shared/catalog/component-registry"
import {
  getAdjacentComponents,
  getComponentA11yNotes,
  getComponentAnatomyRows,
} from "../../../shared/catalog/component-source-loader"
import { renderComponentPreview } from "../../../shared/catalog/previews"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Badge, Breadcrumb, Button, Clipboard, Code, Table, Tabs } from "../../../shared/ui"

interface ComponentDocViewProps {
  componentId: string
  onNavigate: (route: DocsRoute) => void
}

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  pb: "6",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
})
const titleStyle = css({
  fontFamily: "display",
  fontSize: "2xl",
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong",
})
const summaryStyle = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", maxW: "2xl" })
const metaRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.subtle",
  fontVariantNumeric: "tabular-nums",
})
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "3" })
const sectionHeaderRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong",
})
const sectionLead = css({ fontSize: "xs", color: "fg.muted", lineHeight: "1.5" })
const previewStage = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minH: "12rem",
  p: { base: "5", md: "8" },
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
})
const codeWrap = css({ display: "flex", flexDirection: "column", gap: "2.5" })
const codeToolbar = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})
const codeFileLabel = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" })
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
const propNameCell = css({ display: "inline-flex", alignItems: "center", gap: "1.5" })
const requiredStar = css({ color: "accent.default", fontFamily: "mono", fontSize: "xs" })
const mutedCell = css({ color: "fg.muted" })
const emptyPropsBox = css({
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  fontSize: "xs",
  color: "fg.muted",
})
const a11yList = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  pl: "4",
  fontSize: "sm",
  color: "fg.default",
  lineHeight: "1.6",
})
const pagerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  pt: "6",
  borderTopWidth: "1px",
  borderTopStyle: "solid",
  borderTopColor: "border.default",
})
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover" })

export function ComponentDocView({ componentId, onNavigate }: ComponentDocViewProps) {
  const item = COMPONENT_REGISTRY.find((entry) => entry.id === componentId) ?? COMPONENT_REGISTRY[0]
  const category = CATALOG_CATEGORIES.find((cat) => cat.id === item.category)
  const propsList = COMPONENT_PROPS_MAP[item.id] ?? []
  const isCallable = Boolean(COMPONENT_CALLABLE_MAP[item.id])
  const anatomyRows = getComponentAnatomyRows(item)
  const a11yNotes = getComponentA11yNotes(item)
  const { prev, next } = getAdjacentComponents(item.id)

  const importSnippet = `import { ${item.name} } from 'forgekit-ui';`
  const usageSnippet = `${importSnippet}\n\nexport function Example() {\n  return (\n    ${item.usage}\n  );\n}`

  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <Breadcrumb.Root aria-label="Component trail">
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link
                href="#/docs/components"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate({ kind: "overview" })
                }}
              >
                Components
              </Breadcrumb.Link>
              <Breadcrumb.Separator aria-hidden="true">
                <ChevronRight className={iconSm} />
              </Breadcrumb.Separator>
            </Breadcrumb.Item>
            {category && (
              <Breadcrumb.Item>
                <Breadcrumb.Link
                  href={`#/docs/components/category/${category.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate({ kind: "overview", category: category.id })
                  }}
                >
                  {category.label}
                </Breadcrumb.Link>
                <Breadcrumb.Separator aria-hidden="true">
                  <ChevronRight className={iconSm} />
                </Breadcrumb.Separator>
              </Breadcrumb.Item>
            )}
            <Breadcrumb.Item>
              <Breadcrumb.CurrentPage aria-current="page">{item.name}</Breadcrumb.CurrentPage>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>

        <h1 className={titleStyle}>{item.name}</h1>
        <p className={summaryStyle}>{item.summary}</p>
        <div className={metaRow}>
          <span>forgekit-ui</span>
          <span aria-hidden="true">·</span>
          <span>{item.engine}</span>
          <span aria-hidden="true">·</span>
          <span>
            {propsList.length} {propsList.length === 1 ? "prop" : "props"}
          </span>
          {item.parts.length > 1 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.parts.length} compound parts</span>
            </>
          )}
        </div>
      </header>

      <section id="preview" className={sectionBlock}>
        <Tabs.Root defaultValue="preview">
          <Tabs.List>
            <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
            <Tabs.Trigger value="usage">Usage</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="preview">
            <div className={previewStage}>{renderComponentPreview(item.id)}</div>
          </Tabs.Content>

          <Tabs.Content value="usage">
            <div className={codeWrap}>
              <div className={codeToolbar}>
                <span className={codeFileLabel}>{importSnippet}</span>
                <Clipboard.Root value={usageSnippet}>
                  <Clipboard.Trigger aria-label={`Copy ${item.name} usage snippet`}>
                    <Clipboard.Indicator
                      copied={
                        <>
                          <Check className={iconAccent} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      }
                    >
                      <Copy className={iconSm} aria-hidden="true" />
                      <span>Copy Usage</span>
                    </Clipboard.Indicator>
                  </Clipboard.Trigger>
                </Clipboard.Root>
              </div>
              <pre className={preBlock}>
                <code>{usageSnippet}</code>
              </pre>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </section>

      <section id="props" className={sectionBlock}>
        <div className={sectionHeaderRow}>
          <h2 className={sectionTitle}>Props API</h2>
          {isCallable && <Badge tone="emerald">Prop-driven export</Badge>}
        </div>
        {propsList.length > 0 ? (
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
              {propsList.map((prop) => (
                <Table.Row key={prop.name}>
                  <Table.Cell>
                    <span className={propNameCell}>
                      <Code>{prop.name}</Code>
                      {prop.required && (
                        <span className={requiredStar} title="Required">
                          *
                        </span>
                      )}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Code>{prop.type}</Code>
                  </Table.Cell>
                  <Table.Cell className={mutedCell}>
                    {prop.defaultValue ? <Code>{prop.defaultValue}</Code> : "—"}
                  </Table.Cell>
                  <Table.Cell className={mutedCell}>
                    {prop.description ?? (prop.required ? "Required prop" : "Optional prop")}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        ) : (
          <div className={emptyPropsBox}>
            Accepts standard Ark UI / HTML element props (with inline <Code>style</Code> omitted via{" "}
            <Code>NoInlineStyle</Code>) and compound sub-parts listed below.
          </div>
        )}
      </section>

      <section id="anatomy" className={sectionBlock}>
        <h2 className={sectionTitle}>
          {item.parts.length > 1 ? "Compound Anatomy (Advanced)" : "Anatomy & Parts"}
        </h2>
        {item.parts.length > 1 && (
          <p className={sectionLead}>
            Reach for compound sub-parts when you need custom slot placement or granular Ark UI
            control.
          </p>
        )}
        <Table.Root>
          <Table.Head>
            <Table.Row>
              <Table.Header>Part</Table.Header>
              <Table.Header>Slot Key</Table.Header>
              <Table.Header>Contract</Table.Header>
              <Table.Header>Purpose</Table.Header>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {anatomyRows.map((row) => (
              <Table.Row key={row.part}>
                <Table.Cell>
                  <Code>{item.parts.length === 1 ? item.name : `${item.name}.${row.part}`}</Code>
                </Table.Cell>
                <Table.Cell>
                  <Code>{row.slotKey}</Code>
                </Table.Cell>
                <Table.Cell>{row.contract}</Table.Cell>
                <Table.Cell>{row.role}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </section>

      <section id="accessibility" className={sectionBlock}>
        <h2 className={sectionTitle}>Accessibility &amp; Styling Contract</h2>
        <ul className={a11yList}>
          {a11yNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <nav aria-label="Adjacent components" className={pagerRow}>
        {prev ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate({ kind: "component", componentId: prev.id })}
          >
            <ArrowLeft className={iconSm} aria-hidden="true" />
            <span>{prev.name}</span>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate({ kind: "component", componentId: next.id })}
          >
            <span>{next.name}</span>
            <ArrowRight className={iconSm} aria-hidden="true" />
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}
