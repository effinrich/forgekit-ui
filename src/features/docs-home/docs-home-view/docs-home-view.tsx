import { ArrowRight, Check, Copy, Cpu, Layers, Palette, Sparkles } from "lucide-react"
import { css } from "styled-system/css"
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from "../../../shared/catalog/component-registry"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Button, Card, Clipboard, Heading, Stat, Text } from "../../../shared/ui"

interface DocsHomeViewProps {
  onNavigate: (route: DocsRoute) => void
}

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const heroSection = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  pb: "6",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})
const kickerMeta = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted"
})
const heroTitle = css({
  fontFamily: "display",
  fontSize: { base: "2xl", md: "3xl" },
  fontWeight: "700",
  letterSpacing: "-0.025em",
  color: "fg.strong",
  lineHeight: "1.15",
  maxW: "2xl",
  textWrap: "balance"
})
const heroLead = css({
  fontSize: "sm",
  lineHeight: "1.65",
  color: "fg.muted",
  maxW: "2xl"
})
const ctaRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2.5",
  pt: "1"
})
const installBox = css({ maxW: "lg", pt: "1" })
const statsGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "repeat(2, minmax(0, 1fr))",
    md: "repeat(4, minmax(0, 1fr))"
  },
  gap: "3"
})
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "4" })
const sectionHeader = css({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: "4"
})
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "lg",
  fontWeight: "600",
  color: "fg.strong"
})
const featureGrid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "4"
})
const categoryGrid = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    sm: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))"
  },
  gap: "3"
})
const categoryButton = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "1.5",
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  textAlign: "left",
  cursor: "pointer",
  transition: "border-color 140ms ease, background-color 140ms ease",
  _hover: { borderColor: "accent.default", bg: "bg.subtle" },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})
const catTopRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  w: "full"
})
const catTitle = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong"
})
const catCount = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "accent.hover",
  fontVariantNumeric: "tabular-nums"
})
const catDesc = css({ fontSize: "xs", color: "fg.muted", lineHeight: "1.5" })
const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })
const iconAccent = css({ h: "4", w: "4", color: "accent.hover", flexShrink: 0 })
const cardMetaRow = css({ display: "flex", alignItems: "center", gap: "2", mb: "1" })

export function DocsHomeView({ onNavigate }: DocsHomeViewProps) {
  return (
    <div className={pageStack}>
      <section id="overview" className={heroSection}>
        <div className={kickerMeta}>
          <span>Ark UI v5</span>
          <span aria-hidden="true">·</span>
          <span>Panda CSS v2</span>
          <span aria-hidden="true">·</span>
          <span>{COMPONENT_REGISTRY.length} Components</span>
          <span aria-hidden="true">·</span>
          <span>Zero Inline Styles</span>
        </div>

        <h1 className={heroTitle}>ForgeKit UI — Accessible primitives, static CSS layers.</h1>

        <p className={heroLead}>
          An open-code React component library pairing Ark UI v5 headless state machines with
          statically extracted Panda CSS v2 recipes, dual Obsidian Dark &amp; Alabaster Light
          semantic tokens, URL-to-branded-kit adoption, and first-class MCP + Agent Skill support.
        </p>

        <div className={ctaRow}>
          <Button variant="solid" size="md" onClick={() => onNavigate({ kind: "overview" })}>
            <span>Browse Components</span>
            <ArrowRight className={iconSm} aria-hidden="true" />
          </Button>
          <Button variant="outline" size="md" onClick={() => onNavigate({ kind: "adopt" })}>
            <Sparkles className={iconSm} aria-hidden="true" />
            <span>Adopt Your Brand</span>
          </Button>
          <Button variant="ghost" size="md" onClick={() => onNavigate({ kind: "blocks" })}>
            <Layers className={iconSm} aria-hidden="true" />
            <span>Page Blocks (10)</span>
          </Button>
          <Button variant="ghost" size="md" onClick={() => onNavigate({ kind: "themes" })}>
            <Palette className={iconSm} aria-hidden="true" />
            <span>Theme Builder</span>
          </Button>
          <Button variant="ghost" size="md" onClick={() => onNavigate({ kind: "ai-mcp" })}>
            <Cpu className={iconSm} aria-hidden="true" />
            <span>AI &amp; MCP</span>
          </Button>
        </div>

        <div className={installBox}>
          <Clipboard.Root value="npm install forgekit-ui">
            <Clipboard.Label>Quick Install</Clipboard.Label>
            <Clipboard.Control>
              <Clipboard.Input readOnly />
              <Clipboard.Trigger aria-label="Copy install command">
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
            </Clipboard.Control>
          </Clipboard.Root>
        </div>
      </section>

      <section id="metrics" aria-label="Kit metrics" className={statsGrid}>
        <Stat.Root>
          <Stat.Label>Components</Stat.Label>
          <Stat.ValueRow>
            <Stat.ValueText>{COMPONENT_REGISTRY.length}</Stat.ValueText>
            <Stat.Unit>primitives</Stat.Unit>
          </Stat.ValueRow>
          <Stat.HelpText>Full Ark UI v5 parity</Stat.HelpText>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>Inline Styles</Stat.Label>
          <Stat.ValueRow>
            <Stat.ValueText>0</Stat.ValueText>
            <Stat.Unit>enforced</Stat.Unit>
          </Stat.ValueRow>
          <Stat.HelpText>NoInlineStyle + Oxlint</Stat.HelpText>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>Page Blocks</Stat.Label>
          <Stat.ValueRow>
            <Stat.ValueText>10</Stat.ValueText>
            <Stat.Unit>open-code</Stat.Unit>
          </Stat.ValueRow>
          <Stat.HelpText>Shells, auth, SaaS &amp; AI</Stat.HelpText>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>MCP Tools</Stat.Label>
          <Stat.ValueRow>
            <Stat.ValueText>7</Stat.ValueText>
            <Stat.Unit>stdio</Stat.Unit>
          </Stat.ValueRow>
          <Stat.HelpText>Components, blocks, tokens &amp; lint</Stat.HelpText>
        </Stat.Root>
      </section>

      <section id="pillars" className={sectionBlock}>
        <div className={sectionHeader}>
          <h2 className={sectionTitle}>Platform Pillars</h2>
        </div>
        <div className={featureGrid}>
          <Card.Root variant="outline">
            <Card.Header>
              <div className={cardMetaRow}>
                <Layers className={iconAccent} aria-hidden="true" />
                <Card.Title>85 Live Component Docs</Card.Title>
              </div>
              <Card.Description>Interactive previews, usage &amp; recipe source</Card.Description>
            </Card.Header>
            <Card.Body>
              Every component page renders an interactive live stage, copyable JSX usage, the exact
              Panda CSS v2 recipe source file, and an anatomy table.
            </Card.Body>
            <Card.Footer>
              <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "overview" })}>
                Explore All 85
              </Button>
            </Card.Footer>
          </Card.Root>

          <Card.Root variant="outline">
            <Card.Header>
              <div className={cardMetaRow}>
                <Palette className={iconAccent} aria-hidden="true" />
                <Card.Title>Theme Builder &amp; Exporter</Card.Title>
              </div>
              <Card.Description>Neutral ramps, accent hues, radius &amp; fonts</Card.Description>
            </Card.Header>
            <Card.Body>
              Customize ForgeKit tokens live with zero inline styles and export a drop-in Panda v2
              preset, CSS variables, or W3C DTCG JSON.
            </Card.Body>
            <Card.Footer>
              <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "themes" })}>
                Customize Theme
              </Button>
            </Card.Footer>
          </Card.Root>

          <Card.Root variant="outline">
            <Card.Header>
              <div className={cardMetaRow}>
                <Sparkles className={iconAccent} aria-hidden="true" />
                <Card.Title>Adopt Your Brand &amp; Migration</Card.Title>
              </div>
              <Card.Description>URL/repo extraction, ZIP kit, gap synthesis &amp; PR waves</Card.Description>
            </Card.Header>
            <Card.Body>
              Extract computed tokens from any public URL or existing repo, auto-repair WCAG 2.1 AA
              contrast across Dark and Light modes, synthesize missing components, download a
              branded kit ZIP with Figma &amp; Paper deliverables, and generate a 4-wave PR plan.
            </Card.Body>
            <Card.Footer>
              <Button variant="solid" size="sm" onClick={() => onNavigate({ kind: "adopt" })}>
                Adopt Your Brand
              </Button>
            </Card.Footer>
          </Card.Root>

          <Card.Root variant="outline">
            <Card.Header>
              <div className={cardMetaRow}>
                <Cpu className={iconAccent} aria-hidden="true" />
                <Card.Title>Skills, llms.txt &amp; MCP</Card.Title>
              </div>
              <Card.Description>Upstream Ark/Panda + ForgeKit local MCP</Card.Description>
            </Card.Header>
            <Card.Body>
              Combine official @ark-ui/mcp and @pandacss/mcp with our ForgeKit SKILL.md, llms.txt,
              and local stdio MCP server for coding agents.
            </Card.Body>
            <Card.Footer>
              <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "ai-mcp" })}>
                Configure Agents
              </Button>
            </Card.Footer>
          </Card.Root>
        </div>
      </section>

      <section id="categories" className={sectionBlock}>
        <div className={sectionHeader}>
          <Heading size="md">Component Categories</Heading>
          <Button variant="ghost" size="sm" onClick={() => onNavigate({ kind: "overview" })}>
            View full showcase grid
          </Button>
        </div>
        <div className={categoryGrid}>
          {CATALOG_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onNavigate({ kind: "overview", category: category.id })}
              className={categoryButton}
            >
              <div className={catTopRow}>
                <span className={catTitle}>{category.label}</span>
                <span className={catCount}>{category.count}</span>
              </div>
              <span className={catDesc}>{category.summary}</span>
            </button>
          ))}
        </div>
        <Text size="xs" tone="muted">
          Tip: Press ⌘K (or Ctrl+K) anywhere to jump directly to any of the{" "}
          {COMPONENT_REGISTRY.length} component pages.
        </Text>
      </section>
    </div>
  )
}
