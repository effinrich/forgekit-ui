import { useEffect, useState } from "react"
import { Check, Copy, Download } from "lucide-react"
import { css } from "styled-system/css"
import { Card, Clipboard, Code, DownloadTrigger, Table, Tabs } from "../../../shared/ui"
import { FORGEKIT_MCP_TOOLS, IDE_MCP_CONFIGS, UPSTREAM_LINKS } from "../consts"

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  pb: "6",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})
const titleStyle = css({
  fontFamily: "display",
  fontSize: "2xl",
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong"
})
const leadStyle = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", maxW: "2xl" })
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "3.5" })
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong"
})
const prose = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6" })
const upstreamGrid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "3"
})
const toolbarRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2"
})
const toolbarActions = css({ display: "flex", alignItems: "center", gap: "2" })
const fileHint = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" })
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
  margin: "0"
})
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover" })

const GENERATED_ARTIFACTS = [
  {
    id: "registry",
    label: "registry.json",
    fileName: "registry.json",
    pathHint: "/registry.json · forgekit://registry · Machine-readable schemas & variants",
    mimeType: "application/json",
    url: "/registry.json"
  },
  {
    id: "skill",
    label: "SKILL.md",
    fileName: "SKILL.md",
    pathHint: "/SKILL.md · forgekit://skill",
    mimeType: "text/markdown",
    url: "/SKILL.md"
  },
  {
    id: "llms",
    label: "llms.txt",
    fileName: "llms.txt",
    pathHint: "/llms.txt · forgekit://llms",
    mimeType: "text/plain",
    url: "/llms.txt"
  },
  {
    id: "llms-full",
    label: "llms-full.txt",
    fileName: "llms-full.txt",
    pathHint: "/llms-full.txt · Full 85-component API & token manual",
    mimeType: "text/plain",
    url: "/llms-full.txt"
  }
] as const

type ArtifactId = (typeof GENERATED_ARTIFACTS)[number]["id"]

type ArtifactLoadState = {
  status: "loading" | "ready" | "error"
  content: string
  error: string | null
}

function initialArtifactStates(): Record<ArtifactId, ArtifactLoadState> {
  return {
    registry: { status: "loading", content: "", error: null },
    skill: { status: "loading", content: "", error: null },
    llms: { status: "loading", content: "", error: null },
    "llms-full": { status: "loading", content: "", error: null }
  }
}

function isArtifactId(value: string): value is ArtifactId {
  return GENERATED_ARTIFACTS.some((artifact) => artifact.id === value)
}

async function fetchArtifactText(url: string): Promise<string> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  return response.text()
}

function artifactPreviewText(state: ArtifactLoadState): string {
  switch (state.status) {
    case "loading":
      return "Loading…"
    case "error":
      return state.error ?? "Failed to load file."
    case "ready":
      return state.content
    default:
      return "Loading…"
  }
}

export function AiMcpView() {
  const [artifactStates, setArtifactStates] =
    useState<Record<ArtifactId, ArtifactLoadState>>(initialArtifactStates)
  const [activeArtifactId, setActiveArtifactId] = useState<ArtifactId>("registry")

  useEffect(() => {
    let cancelled = false


    void Promise.all(
      GENERATED_ARTIFACTS.map(async (artifact) => {
        try {
          const content = await fetchArtifactText(artifact.url)
          if (cancelled) {
            return
          }
          setArtifactStates((prev) => ({
            ...prev,
            [artifact.id]: { status: "ready", content, error: null }
          }))
        } catch (error: unknown) {
          if (cancelled) {
            return
          }
          const message =
            error instanceof Error && error.message
              ? `Failed to load ${artifact.url}: ${error.message}`
              : `Failed to load ${artifact.url}`
          setArtifactStates((prev) => ({
            ...prev,
            [artifact.id]: { status: "error", content: "", error: message }
          }))
        }
      })
    )

    return () => {
      cancelled = true
    }
  }, [])


  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>AI, Skills &amp; MCP Hub</h1>
        <p className={leadStyle}>
          Pair official upstream Ark UI &amp; Panda CSS MCP servers with ForgeKit&apos;s{" "}
          <Code>registry.json</Code>, <Code>SKILL.md</Code>, <Code>llms.txt</Code>, CLI scaffolder,
          and 7-tool stdio MCP server (including <Code>validate_snippet</Code>) so coding agents
          always emit valid, zero-inline-style recipes.
        </p>
      </header>

      <section id="upstream" className={sectionBlock}>
        <h2 className={sectionTitle}>01. Skills, CLI &amp; Upstream Ecosystem</h2>
        <p className={prose}>
          Install ForgeKit&apos;s root <Code>SKILL.md</Code> and block CLI alongside upstream Ark UI
          and Panda CSS tooling so agents resolve exact slot anatomy and token semantics.
        </p>
        <div className={upstreamGrid}>
          {UPSTREAM_LINKS.map((item) => (
            <Card.Root key={item.label} variant="outline" size="sm">
              <Card.Header>
                <Card.Title>{item.label}</Card.Title>
                <Card.Description>{item.detail}</Card.Description>
              </Card.Header>
              <Card.Body>
                <Code>{item.command}</Code>
              </Card.Body>
            </Card.Root>
          ))}
        </div>
      </section>

      <section id="mcp-setup" className={sectionBlock}>
        <h2 className={sectionTitle}>02. IDE &amp; CLI MCP Configuration</h2>
        <p className={prose}>
          Configure upstream <Code>@ark-ui/mcp</Code>, <Code>@pandacss/mcp</Code>, and our local{" "}
          <Code>forgekit-ui</Code> stdio server side by side.
        </p>
        <Tabs.Root defaultValue="claude-code">
          <Tabs.List>
            {IDE_MCP_CONFIGS.map((client) => (
              <Tabs.Trigger key={client.id} value={client.id}>
                {client.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {IDE_MCP_CONFIGS.map((client) => (
            <Tabs.Content key={client.id} value={client.id}>
              <div className={sectionBlock}>
                <div className={toolbarRow}>
                  <span className={fileHint}>{client.fileHint}</span>
                  <Clipboard.Root value={client.snippet}>
                    <Clipboard.Trigger aria-label={`Copy ${client.label} MCP configuration`}>
                      <Clipboard.Indicator
                        copied={
                          <>
                            <Check className={iconAccent} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        }
                      >
                        <Copy className={iconSm} aria-hidden="true" />
                        <span>Copy Config</span>
                      </Clipboard.Indicator>
                    </Clipboard.Trigger>
                  </Clipboard.Root>
                </div>
                <pre className={preBlock}>
                  <code>{client.snippet}</code>
                </pre>
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </section>

      <section id="mcp-tools" className={sectionBlock}>
        <h2 className={sectionTitle}>03. ForgeKit Local MCP Server Tools</h2>
        <p className={prose}>
          Run locally with <Code>npm run mcp</Code> (powered by{" "}
          <Code>@modelcontextprotocol/sdk</Code> over stdio). Exposes 7 live tools including{" "}
          <Code>validate_snippet</Code>, plus <Code>forgekit://registry</Code>,{" "}
          <Code>forgekit://skill</Code>, <Code>forgekit://llms</Code>, and{" "}
          <Code>forgekit://tokens</Code> resources.
        </p>
        <Table.Root>
          <Table.Head>
            <Table.Row>
              <Table.Header>Tool Name</Table.Header>
              <Table.Header>Arguments</Table.Header>
              <Table.Header>Response</Table.Header>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {FORGEKIT_MCP_TOOLS.map((tool) => (
              <Table.Row key={tool.name}>
                <Table.Cell>
                  <Code>{tool.name}</Code>
                </Table.Cell>
                <Table.Cell>
                  <Code>{tool.args}</Code>
                </Table.Cell>
                <Table.Cell>{tool.description}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </section>

      <section id="artifacts" className={sectionBlock}>
        <h2 className={sectionTitle}>04. Downloadable registry.json, SKILL.md &amp; llms.txt</h2>
        <p className={prose}>
          Generated directly from the 85-component and 10-block registry via{" "}
          <Code>npm run generate:ai</Code> and served statically from <Code>/registry.json</Code>,{" "}
          <Code>/SKILL.md</Code>, <Code>/llms.txt</Code>, and <Code>/llms-full.txt</Code>.
        </p>
        <Tabs.Root
          value={activeArtifactId}
          onValueChange={(details) => {
            const value = details.value
            if (value && isArtifactId(value)) {
              setActiveArtifactId(value)
            }
          }}
        >
          <Tabs.List>
            {GENERATED_ARTIFACTS.map((artifact) => (
              <Tabs.Trigger key={artifact.id} value={artifact.id}>
                {artifact.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {GENERATED_ARTIFACTS.map((artifact) => {
            const state = artifactStates[artifact.id]
            const preview = artifactPreviewText(state)
            const actionsReady = state.status === "ready"

            return (
              <Tabs.Content key={artifact.id} value={artifact.id}>
                <div className={sectionBlock}>
                  <div className={toolbarRow}>
                    <span className={fileHint}>{artifact.pathHint}</span>
                    <div className={toolbarActions}>
                      <Clipboard.Root value={actionsReady ? state.content : ""}>
                        <Clipboard.Trigger
                          aria-label={`Copy ${artifact.fileName}`}
                          disabled={!actionsReady}
                        >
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
                        variant="solid"
                        size="sm"
                        data={actionsReady ? state.content : ""}
                        fileName={artifact.fileName}
                        mimeType={artifact.mimeType}
                        disabled={!actionsReady}
                      >
                        <Download className={iconSm} aria-hidden="true" />
                        <span>Download {artifact.fileName}</span>
                      </DownloadTrigger>
                    </div>
                  </div>
                  <pre className={preBlock}>
                    <code>{preview}</code>
                  </pre>
                </div>
              </Tabs.Content>
            )
          })}
        </Tabs.Root>
      </section>
    </div>
  )
}