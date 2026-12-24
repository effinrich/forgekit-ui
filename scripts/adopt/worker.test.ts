import assert from "node:assert/strict"
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http"
import type { AddressInfo } from "node:net"
import { describe, it } from "node:test"
import { buildMigrationManifest } from "./migration-planner.ts"
import { SEMANTIC_SLOTS, type BrandSpec, type InventoryReport, type ModeTokens } from "./schema.ts"
import { extractBrandFromUrlHttp } from "./url-extractor.ts"
import { UrlGuardError } from "./url-guard.ts"
import {
  SlidingWindowRateLimiter,
  createAdoptApiHandler,
  createVercelAdoptRouteHandler
} from "./worker-server.ts"
import { readZipEntries } from "./zip.ts"

function makeModeTokens(overrides: Partial<Record<(typeof SEMANTIC_SLOTS)[number], string>>): ModeTokens {
  const defaults: Record<(typeof SEMANTIC_SLOTS)[number], string> = {
    "bg.canvas": "#0B1120",
    "bg.panel": "#0F172A",
    "bg.subtle": "#1E293B",
    "bg.muted": "#273549",
    "fg.strong": "#F8FAFC",
    "fg.default": "#E2E8F0",
    "fg.muted": "#94A3B8",
    "fg.subtle": "#64748B",
    "border.subtle": "#1E293B",
    "border.default": "#334155",
    "border.strong": "#475569",
    "accent.default": "#3B82F6",
    "accent.hover": "#60A5FA",
    "accent.subtle": "#172554",
    "accent.fg": "#FFFFFF"
  }
  const result = {} as ModeTokens
  for (const slot of SEMANTIC_SLOTS) {
    result[slot] = {
      slot,
      resolvedHex: overrides[slot] ?? defaults[slot],
      oklch: [0.5, 0.1, 240],
      confidence: 0.9,
      wcagRepaired: false
    }
  }
  return result
}

function makeSampleBrandSpec(): BrandSpec {
  return {
    version: 1,
    source: {
      kind: "url",
      value: "https://example.com",
      capturedAt: "2026-01-01T00:00:00.000Z",
      nativeModes: ["dark", "light"]
    },
    modes: {
      dark: makeModeTokens({}),
      light: makeModeTokens({
        "bg.canvas": "#F8FAFC",
        "bg.panel": "#FFFFFF",
        "bg.subtle": "#F1F5F9",
        "bg.muted": "#E2E8F0",
        "fg.strong": "#090C10",
        "fg.default": "#0F172A",
        "fg.muted": "#334155",
        "fg.subtle": "#475569",
        "border.subtle": "#E2E8F0",
        "border.default": "#CBD5E1",
        "border.strong": "#94A3B8",
        "accent.default": "#1D4ED8",
        "accent.hover": "#1E40AF",
        "accent.subtle": "#DBEAFE",
        "accent.fg": "#FFFFFF"
      })
    },
    typography: {
      display: "'Manrope', ui-sans-serif, system-ui, sans-serif",
      heading: "'Manrope', ui-sans-serif, system-ui, sans-serif",
      sans: "'Public Sans', ui-sans-serif, system-ui, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, monospace"
    },
    radii: { xs: "2px", sm: "4px", md: "6px", lg: "8px" },
    shadows: { elevated: "0 12px 32px rgba(0, 0, 0, 0.32)" },
    customerAliases: { "--brand-primary": "accent.default" }
  }
}

function makeSampleInventory(): InventoryReport {
  return {
    detectedLibraries: ["@radix-ui/react-dialog", "tailwindcss"],
    filesScanned: 14,
    matched: [
      {
        sourceName: "Button",
        sourcePackage: "@/components/ui/button",
        forgekitId: "button",
        forgekitKind: "component",
        occurrences: 12,
        files: ["src/a.tsx", "src/b.tsx"],
        migrationNotes: "Swap variant props."
      },
      {
        sourceName: "Input",
        sourcePackage: "@/components/ui/input",
        forgekitId: "input",
        forgekitKind: "component",
        occurrences: 8,
        files: ["src/form.tsx"],
        migrationNotes: "Wrap with Field."
      },
      {
        sourceName: "Dialog",
        sourcePackage: "@radix-ui/react-dialog",
        forgekitId: "dialog",
        forgekitKind: "component",
        occurrences: 4,
        files: ["src/modal.tsx"],
        migrationNotes: "Adopt Dialog compound parts."
      },
      {
        sourceName: "AppShell",
        sourcePackage: "@/layouts/app-shell",
        forgekitId: "app-shell",
        forgekitKind: "block",
        occurrences: 1,
        files: ["src/layout.tsx"],
        migrationNotes: "Replace with ForgeKit AppShell."
      }
    ],
    gaps: []
  }
}

async function withWorkerServer(
  options: Parameters<typeof createAdoptApiHandler>[0],
  fn: (baseUrl: string) => Promise<void>
): Promise<void> {
  const handler = createAdoptApiHandler(options)
  const server: Server = createServer((req, res) => {
    void handler(req, res).then((handled) => {
      if (!handled && !res.writableEnded) {
        res.writeHead(404)
        res.end("not handled")
      }
    })
  })
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  const { port } = server.address() as AddressInfo
  try {
    await fn(`http://127.0.0.1:${port}`)
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()))
  }
}

describe("Phase D adopt worker & migration planner", () => {
  it("exposes safe status capabilities without leaking secrets", async () => {
    await withWorkerServer({ proExportToken: "secret-token-value" }, async (baseUrl) => {
      const resp = await fetch(`${baseUrl}/api/adopt/status`)
      assert.equal(resp.status, 200)
      const body = (await resp.json()) as Record<string, unknown>
      assert.equal(body.ok, true)
      assert.equal(body.exportGateEnabled, true)
      assert.equal(JSON.stringify(body).includes("secret-token-value"), false)
    })
  })

  it("rejects loopback, cloud metadata, and non-http(s) schemes on /api/adopt/extract", async () => {
    await withWorkerServer({ allowLocal: false }, async (baseUrl) => {
      for (const badUrl of [
        "http://127.0.0.1:3000",
        "http://169.254.169.254/latest/meta-data/",
        "file:///etc/passwd"
      ]) {
        const resp = await fetch(`${baseUrl}/api/adopt/extract`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: badUrl, packageName: "@acme/ui" })
        })
        assert.equal(resp.status, 400, `Expected 400 for ${badUrl}`)
        const data = (await resp.json()) as { error: string }
        assert.ok(
          ["DISALLOWED_SCHEME", "PRIVATE_IP_RESOLVED", "INVALID_URL"].includes(data.error),
          `Unexpected error code for ${badUrl}: ${data.error}`
        )
      }
    })
  })

  it("enforces sliding-window per-IP rate limiting with HTTP 429 and Retry-After", async () => {
    const limiter = new SlidingWindowRateLimiter({ windowMs: 60_000, maxRequests: 2 })
    await withWorkerServer({ rateLimiter: limiter }, async (baseUrl) => {
      const payload = JSON.stringify({ tier: "pro-export", packageName: "@acme/ui" })
      const r1 = await fetch(`${baseUrl}/api/adopt/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.10" },
        body: payload
      })
      assert.equal(r1.status, 200)

      const r2 = await fetch(`${baseUrl}/api/adopt/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.10" },
        body: payload
      })
      assert.equal(r2.status, 200)

      const r3 = await fetch(`${baseUrl}/api/adopt/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.10" },
        body: payload
      })
      assert.equal(r3.status, 429)
      assert.ok(Number(r3.headers.get("retry-after")) >= 1)
    })
  })

  it("gates /api/adopt/package with HTTP 402 when proExportToken is set and streams a deterministic ZIP when authorized", async () => {
    const brandSpec = makeSampleBrandSpec()
    await withWorkerServer({ proExportToken: "pro-token-123" }, async (baseUrl) => {
      const denied = await fetch(`${baseUrl}/api/adopt/package`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandSpec,
          packageName: "@ledger/ui",
          framework: "vite",
          designTargets: ["figma"]
        })
      })
      assert.equal(denied.status, 402)

      const allowed = await fetch(`${baseUrl}/api/adopt/package`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forgekit-export-token": "pro-token-123"
        },
        body: JSON.stringify({
          brandSpec,
          packageName: "@ledger/ui",
          framework: "vite",
          designTargets: ["figma"]
        })
      })
      assert.equal(allowed.status, 200)
      assert.equal(allowed.headers.get("content-type"), "application/zip")
      const zipBuf = Buffer.from(await allowed.arrayBuffer())
      const entries = readZipEntries(zipBuf)
      const paths = Array.from(entries.keys())
      assert.ok(
        paths.some((p) => p.endsWith("/src/brand/brand.preset.ts")),
        "ZIP must contain src/brand/brand.preset.ts"
      )
      assert.ok(
        paths.some((p) => p.endsWith("/figma-variables.json")),
        "ZIP must contain Figma variables JSON"
      )
      assert.ok(
        paths.some((p) => p.endsWith("/adopt/report.md")),
        "ZIP must contain adopt/report.md"
      )
    })
  })

  it("returns clean unconfigured mode on /api/adopt/checkout when Stripe env vars are absent", async () => {
    await withWorkerServer({ stripeSecretKey: "", stripePriceId: "" }, async (baseUrl) => {
      const resp = await fetch(`${baseUrl}/api/adopt/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: "pro-export", packageName: "@acme/ui" })
      })
      assert.equal(resp.status, 200)
      const body = (await resp.json()) as { mode: string; message: string }
      assert.equal(body.mode, "unconfigured")
      assert.ok(body.message.includes("STRIPE_SECRET_KEY"))
    })
  })

  it("builds dependency-ordered migration PR waves and GitHub Actions YAML", async () => {
    const inventory = makeSampleInventory()
    const direct = buildMigrationManifest(inventory, "@acme/ui")
    assert.equal(direct.totalWaves, 4)
    assert.deepEqual(
      direct.waves.map((w) => w.wave),
      [1, 2, 3, 4]
    )
    assert.equal(direct.waves[0].components[0].forgekitId, "button")
    assert.equal(direct.waves[1].components[0].forgekitId, "input")
    assert.equal(direct.waves[2].components[0].forgekitId, "dialog")
    assert.equal(direct.waves[3].components[0].forgekitId, "app-shell")
    assert.ok(direct.githubWorkflowYaml.includes("npm run panda:css"))

    await withWorkerServer({}, async (baseUrl) => {
      const resp = await fetch(`${baseUrl}/api/adopt/migration-plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageName: "@acme/ui", inventory })
      })
      assert.equal(resp.status, 200)
      const body = (await resp.json()) as { manifest: typeof direct }
      assert.equal(body.manifest.totalWaves, 4)
      assert.equal(body.manifest.packageName, "@acme/ui")
    })
  })

  it("extracts brand tokens via serverless HTTP/CSS fallback and blocks unsafe redirect schemes", async () => {
    const fixtureServer: Server = createServer((req, res) => {
      if (req.url === "/theme.css") {
        res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" })
        res.end(`
          :root {
            --brand-bg: #0A101E;
            --brand-surface: #121B2E;
            --brand-text: #F1F5F9;
            --brand-accent: #635BFF;
            --font-mono: 'JetBrains Mono', monospace;
          }
          body {
            background-color: #0A101E;
            color: #F1F5F9;
            font-family: 'Inter', system-ui, sans-serif;
          }
          button {
            border-radius: 8px;
          }
        `)
        return
      }
      if (req.url === "/bad-redirect") {
        res.writeHead(302, { Location: "file:///etc/passwd" })
        res.end()
        return
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
      res.end(`<!doctype html>
        <html>
          <head>
            <meta name="theme-color" content="#635BFF" />
            <link rel="stylesheet" href="/theme.css" />
          </head>
          <body><h1>Ledger</h1></body>
        </html>`)
    })

    await new Promise<void>((resolve) => fixtureServer.listen(0, "127.0.0.1", resolve))
    const { port } = fixtureServer.address() as AddressInfo

    try {
      const extracted = await extractBrandFromUrlHttp(`http://127.0.0.1:${port}/`, {
        allowLocal: true
      })
      assert.equal(extracted.brandSpec.modes.dark["bg.canvas"].resolvedHex, "#0A101E")
      assert.equal(extracted.brandSpec.modes.dark["accent.default"].resolvedHex, "#635BFF")
      assert.equal(extracted.brandSpec.customerAliases["--brand-accent"], "accent.default")
      assert.equal(extracted.inventory.filesScanned, 2)
      assert.ok(extracted.contrastAudit.length > 0)

      await assert.rejects(
        () =>
          extractBrandFromUrlHttp(`http://127.0.0.1:${port}/bad-redirect`, {
            allowLocal: true
          }),
        (err: unknown) => err instanceof UrlGuardError && err.code === "DISALLOWED_SCHEME"
      )
    } finally {
      await new Promise<void>((resolve) => fixtureServer.close(() => resolve()))
    }
  })

  it("handles Vercel serverless pre-parsed req.body and rejects non-http checkout URLs", async () => {
    const routeHandler = createVercelAdoptRouteHandler("/api/adopt/checkout")

    const invoke = async (body: unknown) => {
      let statusCode = 0
      let responseBody = ""
      const mockReq = {
        method: "POST",
        url: "/checkout",
        headers: { "x-forwarded-for": "198.51.100.42" },
        socket: { remoteAddress: "198.51.100.42" },
        body
      } as unknown as IncomingMessage
      const mockRes = {
        writeHead(code: number) {
          statusCode = code
          return mockRes
        },
        end(chunk?: unknown) {
          responseBody = typeof chunk === "string" ? chunk : Buffer.isBuffer(chunk) ? chunk.toString("utf8") : ""
        }
      } as unknown as ServerResponse

      await routeHandler(mockReq, mockRes)
      return { statusCode, data: JSON.parse(responseBody) as Record<string, unknown> }
    }

    const okResp = await invoke({ tier: "pro-export", packageName: "@ledger/ui" })
    assert.equal(okResp.statusCode, 200)
    assert.equal(okResp.data.mode, "unconfigured")

    const badUrlResp = await invoke({
      tier: "pro-export",
      packageName: "@ledger/ui",
      successUrl: "javascript:alert(1)"
    })
    assert.equal(badUrlResp.statusCode, 400)
    assert.equal(badUrlResp.data.error, "INVALID_REQUEST")
  })
})
