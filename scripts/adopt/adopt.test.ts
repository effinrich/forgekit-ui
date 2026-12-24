import assert from "node:assert/strict"
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import http from "node:http"
import type { AddressInfo } from "node:net"
import os from "node:os"
import path from "node:path"
import { describe, it } from "node:test"
import { parseDocsHash } from "../../src/shared/routing/docs-route.ts"
import { runAdopt, writeConfinedFile } from "./cli.ts"
import {
  contrastRatio,
  matchCssVarToSlot,
  normalizeHex,
  parseCssColor,
  repairContrast
} from "./color.ts"
import { extractBrandFromRepo } from "./repo-extractor.ts"
import {
  buildThemeBuilderUrl,
  serializeDtcgJson,
  serializePandaPresetTs,
  serializeTokensCss
} from "./serializers.ts"
import { extractBrandFromUrl } from "./url-extractor.ts"
import { UrlGuardError, assertSafePublicUrl } from "./url-guard.ts"

async function withHtmlServer(
  html: string,
  fn: (url: string) => Promise<void>
): Promise<void> {
  const server = http.createServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
    res.end(html)
  })
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve())
  })
  const addr = server.address() as AddressInfo
  const url = `http://127.0.0.1:${addr.port}/`
  try {
    await fn(url)
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()))
  }
}

describe("adopt/color (CSS Color 4 + WCAG AA repair + var matching)", () => {
  it("normalizes hex, rgb, hsl, oklch, lab, and display-p3 colors", () => {
    assert.equal(normalizeHex("#0f172a"), "#0F172A")
    assert.equal(normalizeHex("rgb(16, 185, 129)"), "#10B981")
    assert.equal(normalizeHex("hsl(221 83% 53%)"), "#2463EB")
    const oklchHex = normalizeHex("oklch(0.696 0.17 162.48)")
    assert.ok(oklchHex && /^#[0-9A-F]{6}$/.test(oklchHex))
    const p3Hex = normalizeHex("color(display-p3 0.2 0.5 0.9)")
    assert.ok(p3Hex && /^#[0-9A-F]{6}$/.test(p3Hex))
    const labHex = normalizeHex("lab(60% 40 30)")
    assert.ok(labHex && /^#[0-9A-F]{6}$/.test(labHex))
    assert.equal(parseCssColor("rgba(0, 0, 0, 0)")?.a, 0)
  })

  it("repairs low-contrast foreground colors to meet WCAG 2.1 AA", () => {
    // Low contrast gray on dark obsidian canvas
    const lowRatio = contrastRatio("#334155", "#090C10")
    assert.ok(lowRatio < 4.5)
    const repaired = repairContrast("#334155", "#090C10", 4.5)
    assert.equal(repaired.repaired, true)
    assert.ok(repaired.ratio >= 4.5)
    assert.ok(contrastRatio(repaired.hex, "#090C10") >= 4.5)
  })

  it("maps semantic CSS custom property names accurately and ignores status colors", () => {
    assert.equal(matchCssVarToSlot("--brand-primary")?.slot, "accent.default")
    assert.equal(matchCssVarToSlot("--accent-hover")?.slot, "accent.hover")
    assert.equal(matchCssVarToSlot("--surface-panel")?.slot, "bg.panel")
    assert.equal(matchCssVarToSlot("--border-subtle")?.slot, "border.subtle")
    assert.equal(matchCssVarToSlot("--text-muted")?.slot, "fg.muted")
    assert.equal(matchCssVarToSlot("--colors-danger-bg"), null)
    assert.equal(matchCssVarToSlot("--status-error-border"), null)
  })
})

describe("adopt/url-guard (SSRF and scheme protection)", () => {
  const blockedCases: Array<[string, string]> = [
    ["file:///etc/passwd", "DISALLOWED_SCHEME"],
    ["javascript:alert(1)", "DISALLOWED_SCHEME"],
    ["http://localhost:3000", "PRIVATE_HOST"],
    ["http://127.0.0.1:8080", "PRIVATE_IP_RESOLVED"],
    ["http://169.254.169.254/latest/meta-data/", "PRIVATE_IP_RESOLVED"],
    ["http://10.0.0.1/internal", "PRIVATE_IP_RESOLVED"],
    ["http://172.16.5.10/", "PRIVATE_IP_RESOLVED"],
    ["http://192.168.1.1/", "PRIVATE_IP_RESOLVED"],
    ["http://[::1]/", "PRIVATE_IP_RESOLVED"],
    ["http://[::ffff:127.0.0.1]/", "PRIVATE_IP_RESOLVED"],
    ["http://metadata.google.internal/", "PRIVATE_HOST"]
  ]

  for (const [badUrl, expectedCode] of blockedCases) {
    it(`rejects ${badUrl} with ${expectedCode}`, async () => {
      await assert.rejects(
        () => assertSafePublicUrl(badUrl),
        (err: unknown) => err instanceof UrlGuardError && err.code === expectedCode
      )
    })
  }

  it("rejects domains whose DNS resolves to a private IP", async () => {
    await assert.rejects(
      () =>
        assertSafePublicUrl("https://evil-rebind.example.com", {
          lookup: async () => [{ address: "169.254.169.254", family: 4 }]
        }),
      (err: unknown) => err instanceof UrlGuardError && err.code === "PRIVATE_IP_RESOLVED"
    )
  })

  it("permits public HTTPS URLs resolving to public IPs", async () => {
    const parsed = await assertSafePublicUrl("https://forgekit.cloud", {
      lookup: async () => [{ address: "93.184.216.34", family: 4 }]
    })
    assert.equal(parsed.hostname, "forgekit.cloud")
  })
})

describe("adopt/url-extractor (Playwright + CDP end-to-end)", () => {
  it("extracts true colors, CSS var names, forced :hover state, and dual modes via CDP", async () => {
    const html = `<!doctype html>
<html>
<head>
  <style>
    :root {
      --bg-canvas: #0B1120;
      --surface-panel: #131C31;
      --text-strong: #F8FAFC;
      --text-body: #CBD5E1;
      --text-muted: #94A3B8;
      --border-default: #334155;
      --brand-primary: oklch(0.62 0.21 259);
      --brand-primary-hover: #60A5FA;
      --on-brand: #FFFFFF;
    }
    @media (prefers-color-scheme: light) {
      :root {
        --bg-canvas: #F8FAFC;
        --surface-panel: #FFFFFF;
        --text-strong: #0F172A;
        --text-body: #1E293B;
        --text-muted: #475569;
        --border-default: #CBD5E1;
        --brand-primary: #1D4ED8;
        --brand-primary-hover: #1E40AF;
      }
    }
    body {
      margin: 0;
      background-color: var(--bg-canvas);
      color: var(--text-body);
      font-family: "Inter", sans-serif;
    }
    .card {
      background-color: var(--surface-panel);
      border: 1px solid var(--border-default);
      border-radius: 10px;
      padding: 24px;
    }
    h1 { color: var(--text-strong); font-family: "Space Grotesk", sans-serif; }
    small { color: var(--text-muted); }
    button.cta {
      background-color: var(--brand-primary);
      color: var(--on-brand);
      border: none;
      border-radius: 8px;
      padding: 10px 18px;
    }
    button.cta:hover {
      background-color: var(--brand-primary-hover);
    }
    input {
      background-color: var(--surface-panel);
      border: 1px solid var(--border-default);
      border-radius: 6px;
      padding: 8px;
    }
  </style>
</head>
<body>
  <main>
    <section class="card">
      <h1>Acme Telemetry</h1>
      <p>Real-time infrastructure observability with deterministic alerts.</p>
      <small>Updated 2 minutes ago</small>
      <input type="text" value="prod-us-east" />
      <button class="cta">Deploy Now</button>
    </section>
  </main>
</body>
</html>`

    await withHtmlServer(html, async (url) => {
      const { brandSpec, contrastAudit } = await extractBrandFromUrl(url, { allowLocal: true })
      assert.deepEqual(brandSpec.source.nativeModes.sort(), ["dark", "light"])
      assert.equal(brandSpec.modes.dark["bg.canvas"].resolvedHex, "#0B1120")
      assert.equal(brandSpec.modes.dark["bg.panel"].resolvedHex, "#131C31")
      assert.equal(brandSpec.modes.light["bg.canvas"].resolvedHex, "#F8FAFC")
      assert.equal(brandSpec.modes.dark["accent.default"].sourceVar, "--brand-primary")
      assert.equal(brandSpec.modes.dark["accent.hover"].resolvedHex, "#60A5FA")
      assert.equal(brandSpec.modes.dark["accent.hover"].sourceVar, "--brand-primary-hover")
      assert.equal(brandSpec.customerAliases["--brand-primary"], "accent.default")
      assert.equal(brandSpec.customerAliases["--surface-panel"], "bg.panel")
      assert.ok(contrastAudit.every((entry) => entry.passed))
    })
  })

  it("handles light-only compiled CSS without variables, repairs low contrast, and derives dark mode", async () => {
    const html = `<!doctype html>
<html>
<head>
  <style>
    body { margin: 0; background-color: #FFFDF7; color: #222222; font-family: Georgia, serif; }
    .box { background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 4px; padding: 20px; }
    .faint { color: #D1D5DB; }
    .btn { background-color: #E11D48; color: #FFFFFF; border-radius: 4px; padding: 8px 16px; border: 0; }
  </style>
</head>
<body>
  <section class="box">
    <h1>Compiled Light Brand</h1>
    <p>Paragraph copy using compiled classes without CSS variables.</p>
    <small class="faint">Too-faint caption that must be WCAG repaired</small>
    <button class="btn">Subscribe</button>
  </section>
</body>
</html>`

    await withHtmlServer(html, async (url) => {
      const { brandSpec, contrastAudit } = await extractBrandFromUrl(url, { allowLocal: true })
      assert.deepEqual(brandSpec.source.nativeModes, ["light"])
      assert.equal(brandSpec.modes.light["bg.canvas"].resolvedHex, "#FFFDF7")
      assert.equal(brandSpec.modes.light["fg.muted"].wcagRepaired, true)
      assert.ok(
        contrastRatio(
          brandSpec.modes.light["fg.muted"].resolvedHex,
          brandSpec.modes.light["bg.canvas"].resolvedHex
        ) >= 4.5
      )
      assert.ok(contrastAudit.every((entry) => entry.passed))
    })
  })
})

describe("adopt/repo-extractor (Tailwind+shadcn, MUI, Chakra + gap classification)", () => {
  it("extracts tokens, matched components, and classified gaps from a Tailwind + shadcn repo", () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), "fk-adopt-shadcn-"))
    try {
      writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({
          dependencies: {
            "@radix-ui/react-dialog": "^1.0.0",
            tailwindcss: "^4.0.0"
          }
        })
      )
      writeFileSync(path.join(tmpDir, "components.json"), "{}")
      mkdirSync(path.join(tmpDir, "src/components/ui"), { recursive: true })
      mkdirSync(path.join(tmpDir, "src/pages"), { recursive: true })
      writeFileSync(
        path.join(tmpDir, "src/globals.css"),
        `:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --border: 214.3 31.8% 91.4%;
  --radius: 0.5rem;
}
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  --border: 217.2 32.6% 17.5%;
}`
      )
      writeFileSync(
        path.join(tmpDir, "src/components/ui/button.tsx"),
        `export interface ButtonProps { variant?: string }\nexport function Button(_p: ButtonProps) { return null }\n`
      )
      writeFileSync(
        path.join(tmpDir, "src/components/ui/kanban-board.tsx"),
        `export interface KanbanBoardProps { columns: string[]; onMove?: () => void }\nexport function KanbanBoard(_p: KanbanBoardProps) { return null }\n`
      )
      writeFileSync(
        path.join(tmpDir, "src/components/ui/time-picker.tsx"),
        `export interface TimePickerProps { value: string; onChange: (v: string) => void }\nexport function TimePicker(_p: TimePickerProps) { return null }\n`
      )
      writeFileSync(
        path.join(tmpDir, "src/components/acme-billing-header.tsx"),
        `export function AcmeBillingHeader() { return null }\n`
      )
      writeFileSync(
        path.join(tmpDir, "src/pages/home.tsx"),
        `import { Button } from '../components/ui/button';\nimport * as Dialog from '@radix-ui/react-dialog';\nexport function Home() { return [Button, Dialog]; }\n`
      )

      const { brandSpec, inventory, contrastAudit } = extractBrandFromRepo(tmpDir)
      assert.ok(inventory.detectedLibraries.includes("shadcn/ui"))
      assert.ok(inventory.detectedLibraries.includes("Tailwind CSS"))
      assert.ok(inventory.matched.some((m) => m.forgekitId === "button"))
      assert.ok(inventory.matched.some((m) => m.forgekitId === "dialog"))

      const kanban = inventory.gaps.find((g) => g.detectedName === "KanbanBoard")
      assert.ok(kanban)
      assert.equal(kanban.classification, "reusable-block")
      assert.equal(kanban.upstreamEligible, true)
      assert.deepEqual(kanban.evidence.propsObserved, ["columns", "onMove"])

      const timePicker = inventory.gaps.find((g) => g.detectedName === "TimePicker")
      assert.ok(timePicker)
      assert.equal(timePicker.classification, "reusable-primitive")
      assert.equal(timePicker.upstreamEligible, true)
      assert.equal(timePicker.arkPrimitiveCandidate, "@ark-ui/react/date-picker")

      const domainHeader = inventory.gaps.find((g) => g.detectedName === "AcmeBillingHeader")
      assert.ok(domainHeader)
      assert.equal(domainHeader.classification, "domain-specific")
      assert.equal(domainHeader.upstreamEligible, false)

      assert.equal(brandSpec.customerAliases["--primary"], "accent.default")
      assert.ok(contrastAudit.every((c) => c.passed))
    } finally {
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })

  it("extracts MUI createTheme tokens and maps MUI imports to ForgeKit IDs", () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), "fk-adopt-mui-"))
    try {
      writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ dependencies: { "@mui/material": "^6.0.0" } })
      )
      mkdirSync(path.join(tmpDir, "src"), { recursive: true })
      writeFileSync(
        path.join(tmpDir, "src/theme.ts"),
        `export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#8B5CF6" },
    background: { default: "#0A0A0F", paper: "#14141F" },
    text: { primary: "#F3F4F6", secondary: "#9CA3AF" },
    divider: "#27273A"
  },
  shape: { borderRadius: 10 }
})`
      )
      writeFileSync(
        path.join(tmpDir, "src/app.tsx"),
        `import { Button, TextField, Modal, Snackbar, CircularProgress } from "@mui/material";\nexport const x = [Button, TextField, Modal, Snackbar, CircularProgress];\n`
      )

      const { brandSpec, inventory } = extractBrandFromRepo(tmpDir)
      assert.ok(inventory.detectedLibraries.includes("MUI (@mui/material)"))
      assert.equal(brandSpec.modes.dark["accent.default"].resolvedHex, "#8B5CF6")
      assert.equal(brandSpec.modes.dark["bg.canvas"].resolvedHex, "#0A0A0F")
      const matchedIds = new Set(inventory.matched.map((m) => m.forgekitId))
      assert.ok(matchedIds.has("button"))
      assert.ok(matchedIds.has("field"))
      assert.ok(matchedIds.has("dialog"))
      assert.ok(matchedIds.has("toast"))
      assert.ok(matchedIds.has("spinner"))
    } finally {
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })
})

describe("adopt/serializers + CLI artifact writer + Theme Builder deep-link", () => {
  it("writes all artifacts safely, blocks path traversal, and emits a valid Theme Builder deep-link", async () => {
    const tmpRepo = mkdtempSync(path.join(os.tmpdir(), "fk-adopt-cli-repo-"))
    const tmpOut = mkdtempSync(path.join(os.tmpdir(), "fk-adopt-cli-out-"))
    try {
      mkdirSync(path.join(tmpRepo, "src"), { recursive: true })
      writeFileSync(
        path.join(tmpRepo, "src/tokens.css"),
        `:root { --brand-primary: #EC4899; --bg-canvas: #0D1117; }`
      )

      const { result, writtenFiles } = await runAdopt({
        repo: tmpRepo,
        outDir: tmpOut,
        packageName: "@acme/ui",
        baseUrl: "https://ui.forgekit.cloud",
        allowLocal: false,
        json: false
      })

      assert.equal(writtenFiles.length, 6)
      const presetTs = serializePandaPresetTs(result.brandSpec, "@acme/ui")
      assert.ok(presetTs.includes("createForgekitPreset"))
      assert.ok(presetTs.includes("adoptedBrandPreset"))

      const dtcg = JSON.parse(serializeDtcgJson(result.brandSpec, "@acme/ui")) as {
        forgekit: { color: { obsidian: unknown; light: unknown } }
      }
      assert.ok(dtcg.forgekit.color.obsidian)
      assert.ok(dtcg.forgekit.color.light)

      const css = serializeTokensCss(result.brandSpec, "@acme/ui")
      assert.ok(css.includes("--brand-primary: var(--colors-accent-default);"))

      const deepLink = buildThemeBuilderUrl(result.brandSpec, "@acme/ui")
      assert.ok(deepLink.startsWith("https://ui.forgekit.cloud/#/docs/themes?"))
      const hashPart = deepLink.slice(deepLink.indexOf("#"))
      assert.deepEqual(parseDocsHash(hashPart), { kind: "themes" })

      assert.ok(readFileSync(path.join(tmpOut, "report.md"), "utf8").includes("@acme/ui"))

      assert.throws(() => writeConfinedFile(tmpOut, "../escape.txt", "nope"))
    } finally {
      rmSync(tmpRepo, { recursive: true, force: true })
      rmSync(tmpOut, { recursive: true, force: true })
    }
  })
})
