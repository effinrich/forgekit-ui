export const API_ORIGIN = "https://ui.forgekit.cloud"
export const API_BASE = `${API_ORIGIN}/api/v1`
export const OPENAPI_PATH = "/api/v1/openapi.json"

export interface ApiEndpointDoc {
  id: string
  method: "GET" | "POST"
  path: string
  auth: "None" | "API key" | "Claim token"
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
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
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
  -d '{"email":"you@example.com"}'`,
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
  -H "Accept: application/json"`,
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
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
  },
  {
    id: "components-search",
    method: "GET",
    path: "/api/v1/components/search",
    auth: "API key",
    summary: "Search components by name, engine, part, or summary.",
    params: "Query: q (string)",
    curl: `curl -s "${API_BASE}/components/search?q=button" \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
  },
  {
    id: "component",
    method: "GET",
    path: "/api/v1/components/:id",
    auth: "API key",
    summary: "One component: parts, variants, usage, and source.",
    params: "Path: id (string)",
    curl: `curl -s ${API_BASE}/components/button \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
  },
  {
    id: "blocks",
    method: "GET",
    path: "/api/v1/blocks",
    auth: "API key",
    summary: "List page blocks.",
    params: "Query: category (shells | auth | forms | saas | ai)",
    curl: `curl -s "${API_BASE}/blocks?category=auth" \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
  },
  {
    id: "block",
    method: "GET",
    path: "/api/v1/blocks/:id",
    auth: "API key",
    summary: "One page block: primitives, CLI command, and source.",
    params: "Path: id (string)",
    curl: `curl -s ${API_BASE}/blocks/auth-sign-in \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
  },
  {
    id: "tokens",
    method: "GET",
    path: "/api/v1/tokens",
    auth: "API key",
    summary: "Obsidian and light semantic color tokens and the typography scale.",
    params: "None",
    curl: `curl -s ${API_BASE}/tokens \\
  -H "Authorization: Bearer $FORGEKIT_API_KEY"`,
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
  -d '{"code":"export function Example() { return null }"}'`,
  },
  {
    id: "openapi",
    method: "GET",
    path: "/api/v1/openapi.json",
    auth: "None",
    summary: "OpenAPI contract for this API. Public, no key.",
    params: "None",
    curl: `curl -s ${API_ORIGIN}${OPENAPI_PATH}`,
  },
]
