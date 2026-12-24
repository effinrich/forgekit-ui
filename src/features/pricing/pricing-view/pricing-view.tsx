import { Check } from "lucide-react"
import { css } from "styled-system/css"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Button, Card, Code, Link } from "../../../shared/ui"

export interface PricingViewProps {
  onNavigate: (route: DocsRoute) => void
}

const INCLUDED = [
  "Account probe: GET /api/v1/account",
  "Component list, search, and detail",
  "Block list and detail",
  "Design tokens",
  "POST /api/v1/validate for a TSX snippet",
  "Public OpenAPI contract"
] as const

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({ display: "flex", flexDirection: "column", gap: "2" })
const titleStyle = css({
  fontFamily: "display",
  fontSize: { base: "2xl", md: "3xl" },
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong",
  margin: "0"
})
const leadStyle = css({
  fontSize: "sm",
  color: "fg.muted",
  lineHeight: "1.6",
  maxW: "40rem",
  margin: "0"
})
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "3" })
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0"
})
const prose = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", margin: "0" })
const planCard = css({ maxW: "28rem" })
const priceRow = css({ display: "flex", alignItems: "baseline", gap: "2" })
const priceFigure = css({
  fontFamily: "display",
  fontSize: "4xl",
  fontWeight: "700",
  letterSpacing: "-0.03em",
  color: "fg.strong",
  lineHeight: "1"
})
const priceUnit = css({ fontSize: "sm", color: "fg.muted" })
const featureList = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  m: "0",
  p: "0",
  listStyle: "none"
})
const featureItem = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "2",
  fontSize: "sm",
  color: "fg.default",
  lineHeight: "1.5"
})
const featureIcon = css({ h: "4", w: "4", mt: "0.5", flexShrink: 0, color: "accent.hover" })
const actionRow = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "3" })

export function PricingView({ onNavigate }: PricingViewProps) {
  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>API pricing</h1>
        <p className={leadStyle}>
          The hosted ForgeKit HTTP API is free. One plan, no seats, and no card. This is the price
          of <Code>https://ui.forgekit.cloud/api/v1</Code>, not a paid tier of the open-source
          component kit.
        </p>
      </header>

      <section id="plan" className={sectionBlock}>
        <h2 className={sectionTitle}>Free plan</h2>
        <Card.Root variant="outline" className={planCard}>
          <Card.Header>
            <Card.Title>Free</Card.Title>
            <Card.Description>
              Magic-link API keys. Email proves the address. It does not sign you into an app
              session.
            </Card.Description>
          </Card.Header>
          <Card.Body>
            <div className={priceRow}>
              <span className={priceFigure}>$0</span>
              <span className={priceUnit}>forever</span>
            </div>
            <p className={prose}>
              1,000 requests per day for each key. Past that, the API returns <Code>429</Code>. Send
              the key as <Code>Authorization: Bearer fk_…</Code> or <Code>X-Api-Key</Code>.
            </p>
          </Card.Body>
        </Card.Root>
      </section>

      <section id="included" className={sectionBlock}>
        <h2 className={sectionTitle}>What a key can call</h2>
        <ul className={featureList}>
          {INCLUDED.map((item) => (
            <li key={item} className={featureItem}>
              <Check className={featureIcon} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className={prose}>
          A valid key on <Code>GET /api/v1/account</Code> returns{" "}
          <Code>{'{ "plan": "free", "email" }'}</Code> with status 200. An invalid key returns 401.
          Registry files on this site stay public and do not need a key.
        </p>
      </section>

      <section id="get-key" className={sectionBlock}>
        <h2 className={sectionTitle}>Get a key</h2>
        <p className={prose}>
          Request a key with your email. The magic link opens this site once and shows the key.
          Endpoint details and curl examples are on the API page. The machine-readable contract is
          the OpenAPI document.
        </p>
        <div className={actionRow}>
          <Button variant="solid" size="sm" onClick={() => onNavigate({ kind: "keys" })}>
            Get an API key
          </Button>
          <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "adopt" })}>
            Brand Adoption &amp; Kit Export Tiers
          </Button>
          <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "docs-api" })}>
            Read the API docs
          </Button>
          <Link href="/api/v1/openapi.json">OpenAPI</Link>
        </div>
      </section>
    </div>
  )
}
