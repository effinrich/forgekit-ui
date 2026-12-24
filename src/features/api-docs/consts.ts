export const API_ORIGIN = "https://ui.forgekit.cloud"
export const API_BASE = `${API_ORIGIN}/api/v1`
export const OPENAPI_PATH = "/api/v1/openapi.json"

export interface ApiEndpointDoc {
  id: string
  method: "GET" | "POST"
  path: string
  auth: "None" | "API key" | "Claim token" | "Per-IP rate limit" | "Rate limit + optional Pro token"
  summary: string
  params: string
  curl: string
}

export const API_ENDPOINTS: readonly ApiEndpointDoc[] = [
  {
    id: "account",
    method: "GET",
    path: "/api/v1/account",
    auth: "API key",
    summary:
      'Probe. A valid key returns 200 { "plan": "free", "email" }. A missing or invalid key returns 401.',
    params: "None",
    curl: `curl -s ${API_BASE}/account \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "keys-request",
    method: "POST",
    path: "/api/v1/keys/request",
    auth: "None",
    summary:
      "Send a magic link to the given email. Body is JSON { email }. No session login is created.",
    params: "JSON body: email (string)",
    curl: `curl -s ${API_BASE}/keys/request \\
  -H "Content-Type: application/json" \\
  -d '{"email":"you@example.com"}'`
  },
  {
    id: "keys-claim",
    method: "GET",
    path: "/api/v1/keys/claim",
    auth: "Claim token",
    summary:
      'Exchange the magic-link token for a key. JSON success is { "key": "fk_live_…" }. The key is revealed once.',
    params: "Query: token (string)",
    curl: `curl -s "${API_BASE}/keys/claim?token=TOKEN" \\
  -H "Accept: application/json"`
  },
  {
    id: "components",
    method: "GET",
    path: "/api/v1/components",
    auth: "API key",
    summary: "List components. Optional filters match the catalog category and recipe type.",
    params:
      "Query: category (primitives | forms | overlays | navigation | data-display), recipeType (cva | sva)",
    curl: `curl -s "${API_BASE}/components?category=forms&recipeType=sva" \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "components-search",
    method: "GET",
    path: "/api/v1/components/search",
    auth: "API key",
    summary: "Search components by name, engine, part, or summary.",
    params: "Query: q (string)",
    curl: `curl -s "${API_BASE}/components/search?q=button" \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "component",
    method: "GET",
    path: "/api/v1/components/:id",
    auth: "API key",
    summary: "One component: parts, variants, usage, and source.",
    params: "Path: id (string)",
    curl: `curl -s ${API_BASE}/components/button \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "blocks",
    method: "GET",
    path: "/api/v1/blocks",
    auth: "API key",
    summary: "List page blocks.",
    params: "Query: category (shells | auth | forms | saas | ai)",
    curl: `curl -s "${API_BASE}/blocks?category=auth" \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "block",
    method: "GET",
    path: "/api/v1/blocks/:id",
    auth: "API key",
    summary: "One page block: primitives, CLI command, and source.",
    params: "Path: id (string)",
    curl: `curl -s ${API_BASE}/blocks/auth-sign-in \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "tokens",
    method: "GET",
    path: "/api/v1/tokens",
    auth: "API key",
    summary: "Obsidian and light semantic color tokens and the typography scale.",
    params: "None",
    curl: `curl -s ${API_BASE}/tokens \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`
  },
  {
    id: "validate",
    method: "POST",
    path: "/api/v1/validate",
    auth: "API key",
    summary:
      "Validate a TSX snippet for inline styles, semantic tokens, and forgekit-ui imports. Body is JSON { code }.",
    params: "JSON body: code (string)",
    curl: `curl -s ${API_BASE}/validate \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"code":"export function Example() { return null }"}'`
  },
  {
    id: "openapi",
    method: "GET",
    path: "/api/v1/openapi.json",
    auth: "None",
    summary: "OpenAPI contract for this API. Public, no key.",
    params: "None",
    curl: `curl -s ${API_ORIGIN}${OPENAPI_PATH}`
  }
]

export const ADOPT_API_ENDPOINTS: readonly ApiEndpointDoc[] = [
  {
    id: "adopt-status",
    method: "GET",
    path: "/api/adopt/status",
    auth: "None",
    summary:
      "Safe worker capability probe returning { ok, worker, stripeConfigured, exportGateEnabled, endpoints }. Never exposes secrets.",
    params: "None",
    curl: `curl -s ${API_ORIGIN}/api/adopt/status`
  },
  {
    id: "adopt-extract",
    method: "POST",
    path: "/api/adopt/extract",
    auth: "Per-IP rate limit",
    summary:
      "Inspect a public URL via hardened Playwright + CDP (blocks loopback, private networks, metadata hosts, and non-http(s) schemes; 15s timeout). Returns BrandSpec, WCAG contrast audit, nearest preset, and token artifacts.",
    params: "JSON body: { url: string, packageName?: string, baseUrl?: string }",
    curl: `curl -s ${API_ORIGIN}/api/adopt/extract \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://example.com","packageName":"@acme/ui"}'`
  },
  {
    id: "adopt-package",
    method: "POST",
    path: "/api/adopt/package",
    auth: "Rate limit + optional Pro token",
    summary:
      "Build and stream a deterministic branded ForgeKit ZIP (application/zip) containing all 85 components, 10 blocks, src/brand/brand.preset.ts, Figma Variables JSON, Paper artboards, and adopt/report.md.",
    params:
      "JSON body: { brandSpec, inventory?, packageName, framework: 'react'|'vite'|'next'|'nx'|'turbo', designTargets: ('figma'|'paper')[], privateOnly?: boolean }",
    curl: `curl -s ${API_ORIGIN}/api/adopt/package \\
  -H "Content-Type: application/json" \\
  -H "x-forgekit-export-token: $ADOPT_PRO_EXPORT_TOKEN" \\
  -d @package-request.json --output acme-forgekit-ui.zip`
  },
  {
    id: "adopt-checkout",
    method: "POST",
    path: "/api/adopt/checkout",
    auth: "Per-IP rate limit",
    summary:
      "Create a server-side Stripe Checkout session for Pro Branded Kit Export ($149 one-time) or Team Migration ($499/mo), or return { mode: 'unconfigured' } when Stripe env vars are unset.",
    params: "JSON body: { tier: 'pro-export' | 'team-migration', packageName?: string }",
    curl: `curl -s ${API_ORIGIN}/api/adopt/checkout \\
  -H "Content-Type: application/json" \\
  -d '{"tier":"pro-export","packageName":"@acme/ui"}'`
  },
  {
    id: "adopt-migration-plan",
    method: "POST",
    path: "/api/adopt/migration-plan",
    auth: "Per-IP rate limit",
    summary:
      "Group a repository component inventory into 4 dependency-ordered PR waves (Leaf Primitives -> Form Controls -> Navigation & Overlays -> Page Blocks) plus .github/workflows/forgekit-migration.yml.",
    params: "JSON body: { packageName: string, inventory: InventoryReport }",
    curl: `curl -s ${API_ORIGIN}/api/adopt/migration-plan \\
  -H "Content-Type: application/json" \\
  -d @inventory-request.json`
  }
]
