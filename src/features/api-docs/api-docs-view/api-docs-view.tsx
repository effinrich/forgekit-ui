import { css } from "styled-system/css"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Button, Code, Link } from "../../../shared/ui"
import { ADOPT_API_ENDPOINTS, API_BASE, API_ENDPOINTS, OPENAPI_PATH } from "../consts"

export interface ApiDocsViewProps {
  onNavigate: (route: DocsRoute) => void
}

const pageStack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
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
  color: "fg.strong",
  margin: "0"
})
const leadStyle = css({
  fontSize: "sm",
  color: "fg.muted",
  lineHeight: "1.6",
  maxW: "2xl",
  margin: "0"
})
const headerActions = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "3" })
const sectionBlock = css({ display: "flex", flexDirection: "column", gap: "3.5" })
const sectionTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0"
})
const prose = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", margin: "0" })
const endpointList = css({ display: "flex", flexDirection: "column", gap: "6" })
const endpointBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  pt: "4",
  borderTopWidth: "1px",
  borderTopStyle: "solid",
  borderTopColor: "border.default"
})
const endpointHeading = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  margin: "0",
  fontFamily: "mono",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong"
})
const metaLine = css({
  margin: "0",
  fontSize: "sm",
  color: "fg.default",
  lineHeight: "1.5"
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
  lineHeight: "1.6",
  margin: "0"
})

export function ApiDocsView({ onNavigate }: ApiDocsViewProps) {
  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>HTTP API</h1>
        <p className={leadStyle}>
          Keyed catalog API at <Code>{API_BASE}</Code>. It wraps the same seven catalog tools as the
          local MCP server: components, blocks, tokens, and snippet validation, plus an account
          probe. Static files such as <Code>/registry.json</Code> stay public.
        </p>
        <div className={headerActions}>
          <Button variant="solid" size="sm" onClick={() => onNavigate({ kind: "keys" })}>
            Get an API key
          </Button>
          <Link href={OPENAPI_PATH}>OpenAPI contract</Link>
          <Link
            href="/pricing"
            onClick={(event) => {
              event.preventDefault()
              onNavigate({ kind: "pricing" })
            }}
          >
            Pricing
          </Link>
        </div>
      </header>

      <section id="auth" className={sectionBlock}>
        <h2 className={sectionTitle}>Authentication</h2>
        <p className={prose}>
          Send the key on catalog routes and <Code>GET /api/v1/account</Code>. Both headers are
          accepted. Keys look like <Code>fk_live_…</Code>.
        </p>
        <pre className={preBlock}>
          <code>{`Authorization: Bearer $FORGEKIT_API_KEY
X-Api-Key: $FORGEKIT_API_KEY`}</code>
        </pre>
        <p className={prose}>
          <Code>POST /api/v1/keys/request</Code> and <Code>GET /api/v1/openapi.json</Code> are
          public. <Code>GET /api/v1/keys/claim</Code> uses the one-time <Code>token</Code> query
          from the magic link, not a Bearer key.
        </p>
      </section>

      <section id="endpoints" className={sectionBlock}>
        <h2 className={sectionTitle}>Endpoints</h2>
        <div className={endpointList}>
          {API_ENDPOINTS.map((endpoint) => (
            <article key={endpoint.id} id={endpoint.id} className={endpointBlock}>
              <h3 className={endpointHeading}>
                <Code>{endpoint.method}</Code>
                <Code>{endpoint.path}</Code>
              </h3>
              <p className={prose}>{endpoint.summary}</p>
              <p className={metaLine}>Auth: {endpoint.auth}</p>
              <p className={metaLine}>Params: {endpoint.params}</p>
              <pre className={preBlock}>
                <code>{endpoint.curl}</code>
              </pre>
            </article>
          ))}
        </div>
      </section>

      <section id="adopt-api" className={sectionBlock}>
        <h2 className={sectionTitle}>Brand Adoption Worker API (/api/adopt/*)</h2>
        <p className={prose}>
          Served by <Code>server.ts</Code> alongside the docs app. All compute routes enforce a
          256 KB body limit, per-IP sliding-window rate limiting (<Code>429</Code> with{" "}
          <Code>Retry-After</Code>), and strict SSRF/DNS validation blocking private networks and
          cloud metadata hosts before launching Chromium.
        </p>
        <div>
          <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "adopt" })}>
            Try Adopt Your Brand Interactive UI
          </Button>
        </div>
        <div className={endpointList}>
          {ADOPT_API_ENDPOINTS.map((endpoint) => (
            <article key={endpoint.id} id={endpoint.id} className={endpointBlock}>
              <h3 className={endpointHeading}>
                <Code>{endpoint.method}</Code>
                <Code>{endpoint.path}</Code>
              </h3>
              <p className={prose}>{endpoint.summary}</p>
              <p className={metaLine}>Auth / Gate: {endpoint.auth}</p>
              <p className={metaLine}>Params: {endpoint.params}</p>
              <pre className={preBlock}>
                <code>{endpoint.curl}</code>
              </pre>
            </article>
          ))}
        </div>
      </section>

      <section id="limits" className={sectionBlock}>
        <h2 className={sectionTitle}>Limits</h2>
        <p className={prose}>
          The free catalog API plan allows 1,000 requests per day for each key. The{" "}
          <Code>/api/adopt/*</Code> worker defaults to 10 requests per minute per IP (configurable
          via <Code>ADOPT_API_RATE_LIMIT_MAX</Code>). Over either limit the API returns{" "}
          <Code>429</Code>. The component kit itself stays open source.
        </p>
        <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "pricing" })}>
          View pricing
        </Button>
      </section>
    </div>
  )
}
