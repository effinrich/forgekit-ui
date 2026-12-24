import { timingSafeEqual } from "node:crypto"
import type { IncomingMessage, ServerResponse } from "node:http"
import { z } from "zod"
import { getPresetSlug } from "../../src/shared/theme/theme-presets.ts"
import { buildMigrationManifest } from "./migration-planner.ts"
import {
  buildBrandedKitFileMap,
  type DeliverableFormat,
  type DesignDeliverableTarget,
  type TargetFramework
} from "./packager.ts"
import { AdoptResultSchema, BrandSpecSchema, InventoryReportSchema } from "./schema.ts"
import {
  buildThemeBuilderUrl,
  findNearestPresetMatches,
  serializeDtcgJson,
  serializeMarkdownReport,
  serializePandaPresetTs,
  serializeTokensCss
} from "./serializers.ts"
import { extractBrandFromUrl } from "./url-extractor.ts"
import { UrlGuardError } from "./url-guard.ts"
import { createDeterministicZip } from "./zip.ts"

const MAX_REQUEST_BODY_BYTES = 256 * 1024

const HttpUrlSchema = z
  .string()
  .trim()
  .url()
  .refine((val) => /^https?:\/\//i.test(val), "URL must use http or https scheme")

const ExtractRequestSchema = z.object({
  url: z.string().trim().min(4).max(2048),
  packageName: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^@?[a-z0-9._/-]+$/i, "Invalid package name")
    .default("forgekit-ui"),
  baseUrl: HttpUrlSchema.optional()
})

const PackageRequestSchema = z.object({
  brandSpec: BrandSpecSchema,
  inventory: InventoryReportSchema.optional(),
  packageName: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^@?[a-z0-9._/-]+$/i, "Invalid package name")
    .default("forgekit-ui"),
  framework: z.enum(["react", "vite", "next", "nx", "turbo"]).default("react"),
  designTargets: z.array(z.enum(["paper", "figma"])).default(["figma"]),
  privateOnly: z.boolean().default(false),
  renderPaperArtboards: z.boolean().default(false)
})

const CheckoutRequestSchema = z.object({
  tier: z.enum(["pro-export", "team-migration"]).default("pro-export"),
  packageName: z.string().trim().min(1).max(80).default("forgekit-ui"),
  successUrl: HttpUrlSchema.optional(),
  cancelUrl: HttpUrlSchema.optional()
})

const MigrationPlanRequestSchema = z.object({
  packageName: z.string().trim().min(1).max(80).default("@acme/ui"),
  inventory: InventoryReportSchema
})

export interface RateLimitConfig {
  windowMs: number
  maxRequests: number
}

export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>()
  private readonly windowMs: number
  private readonly maxRequests: number

  constructor(config: RateLimitConfig) {
    this.windowMs = config.windowMs
    this.maxRequests = config.maxRequests
  }

  consume(key: string, now = Date.now()): { allowed: boolean; remaining: number; retryAfterSec: number } {
    const cutoff = now - this.windowMs
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff)
    if (recent.length >= this.maxRequests) {
      this.hits.set(key, recent)
      const oldest = recent[0] ?? now
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000))
      return { allowed: false, remaining: 0, retryAfterSec }
    }
    recent.push(now)
    this.hits.set(key, recent)
    return { allowed: true, remaining: Math.max(0, this.maxRequests - recent.length), retryAfterSec: 0 }
  }
}

export interface AdoptWorkerOptions {
  rateLimiter?: SlidingWindowRateLimiter
  allowLocal?: boolean
  pkgRoot?: string
  extractUrlFn?: typeof extractBrandFromUrl
  proExportToken?: string
  stripeSecretKey?: string
  stripePriceId?: string
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-for"]
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim()
  }
  return req.socket.remoteAddress ?? "unknown"
}

function sendJson(res: ServerResponse, status: number, payload: unknown, extraHeaders?: Record<string, string>): void {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders
  })
  res.end(body)
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const preParsed = (req as IncomingMessage & { body?: unknown }).body
  if (preParsed !== undefined) {
    if (typeof preParsed === "string") {
      if (Buffer.byteLength(preParsed, "utf8") > MAX_REQUEST_BODY_BYTES) {
        throw new Error("PAYLOAD_TOO_LARGE")
      }
      return preParsed.trim() ? (JSON.parse(preParsed) as unknown) : {}
    }
    if (Buffer.isBuffer(preParsed)) {
      if (preParsed.byteLength > MAX_REQUEST_BODY_BYTES) {
        throw new Error("PAYLOAD_TOO_LARGE")
      }
      const text = preParsed.toString("utf8").trim()
      return text ? (JSON.parse(text) as unknown) : {}
    }
    const serialized = JSON.stringify(preParsed)
    if (Buffer.byteLength(serialized, "utf8") > MAX_REQUEST_BODY_BYTES) {
      throw new Error("PAYLOAD_TOO_LARGE")
    }
    return preParsed
  }

  const chunks: Buffer[] = []
  let totalBytes = 0

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    totalBytes += buf.length
    if (totalBytes > MAX_REQUEST_BODY_BYTES) {
      throw new Error("PAYLOAD_TOO_LARGE")
    }
    chunks.push(buf)
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim()
  if (!raw) return {}
  return JSON.parse(raw) as unknown
}

function constantTimeMatch(candidate: string, expected: string): boolean {
  const a = Buffer.from(candidate, "utf8")
  const b = Buffer.from(expected, "utf8")
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

function isProExportAuthorized(req: IncomingMessage, configuredToken?: string): boolean {
  if (!configuredToken) return true
  const headerToken = req.headers["x-forgekit-export-token"]
  const authHeader = req.headers.authorization
  const bearer =
    typeof authHeader === "string" && authHeader.startsWith("Bearer ")
      ? authHeader.slice("Bearer ".length).trim()
      : ""
  if (typeof headerToken === "string" && constantTimeMatch(headerToken, configuredToken)) {
    return true
  }
  if (bearer && constantTimeMatch(bearer, configuredToken)) {
    return true
  }
  return false
}

export function createAdoptApiHandler(options: AdoptWorkerOptions = {}) {
  const maxFromEnv = Number.parseInt(process.env.ADOPT_API_RATE_LIMIT_MAX ?? "", 10)
  const rateLimiter =
    options.rateLimiter ??
    new SlidingWindowRateLimiter({
      windowMs: 60_000,
      maxRequests: Number.isFinite(maxFromEnv) && maxFromEnv > 0 ? maxFromEnv : 10
    })

  const extractFn = options.extractUrlFn ?? extractBrandFromUrl

  return async function handleAdoptApiRequest(
    req: IncomingMessage,
    res: ServerResponse
  ): Promise<boolean> {
    const rawUrl = req.url ?? "/"
    const pathname = rawUrl.split("?")[0]
    if (!pathname.startsWith("/api/adopt")) {
      return false
    }

    // Health / capabilities probe (safe metadata only, zero secrets)
    if (pathname === "/api/adopt/status" && req.method === "GET") {
      const stripeConfigured = Boolean(options.stripeSecretKey ?? process.env.STRIPE_SECRET_KEY)
      const exportGateEnabled = Boolean(options.proExportToken ?? process.env.ADOPT_PRO_EXPORT_TOKEN)
      sendJson(res, 200, {
        ok: true,
        worker: "adopt-v1",
        stripeConfigured,
        exportGateEnabled,
        endpoints: [
          "POST /api/adopt/extract",
          "POST /api/adopt/package",
          "POST /api/adopt/checkout",
          "POST /api/adopt/migration-plan"
        ]
      })
      return true
    }

    if (req.method !== "POST") {
      sendJson(res, 405, { error: "METHOD_NOT_ALLOWED", message: "Use POST for adopt endpoints." })
      return true
    }

    // Enforce per-IP sliding-window rate limits across all write/compute endpoints
    const ip = getClientIp(req)
    const rate = rateLimiter.consume(`${pathname}:${ip}`)
    if (!rate.allowed) {
      sendJson(
        res,
        429,
        {
          error: "RATE_LIMITED",
          message: `Too many requests. Try again in ${rate.retryAfterSec}s.`
        },
        { "Retry-After": String(rate.retryAfterSec) }
      )
      return true
    }

    let body: unknown
    try {
      body = await readJsonBody(req)
    } catch (error) {
      if (error instanceof Error && error.message === "PAYLOAD_TOO_LARGE") {
        sendJson(res, 413, { error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 256 KB limit." })
        return true
      }
      sendJson(res, 400, { error: "INVALID_JSON", message: "Request body must be valid JSON." })
      return true
    }

    if (pathname === "/api/adopt/extract") {
      const parsed = ExtractRequestSchema.safeParse(body)
      if (!parsed.success) {
        sendJson(res, 400, {
          error: "INVALID_REQUEST",
          message: parsed.error.issues[0]?.message ?? "Invalid extraction request."
        })
        return true
      }

      try {
        const extracted = await extractFn(parsed.data.url, {
          allowLocal: options.allowLocal ?? false,
          timeoutMs: 15_000
        })
        const themeBuilderUrl = buildThemeBuilderUrl(
          extracted.brandSpec,
          parsed.data.packageName,
          parsed.data.baseUrl ?? "https://ui.forgekit.cloud"
        )
        const result = AdoptResultSchema.parse({
          brandSpec: extracted.brandSpec,
          inventory: extracted.inventory,
          contrastAudit: extracted.contrastAudit,
          themeBuilderUrl
        })
        const nearestPreset = findNearestPresetMatches(result.brandSpec)

        sendJson(
          res,
          200,
          {
            result,
            nearestPreset,
            artifacts: {
              pandaPresetTs: serializePandaPresetTs(result.brandSpec, parsed.data.packageName),
              tokensCss: serializeTokensCss(result.brandSpec, parsed.data.packageName),
              tokensDtcgJson: serializeDtcgJson(result.brandSpec, parsed.data.packageName),
              reportMd: serializeMarkdownReport(result, parsed.data.packageName)
            }
          },
          { "X-RateLimit-Remaining": String(rate.remaining) }
        )
        return true
      } catch (error) {
        if (error instanceof UrlGuardError) {
          sendJson(res, 400, {
            error: error.code,
            message: error.message
          })
          return true
        }
        sendJson(res, 502, {
          error: "EXTRACTION_FAILED",
          message:
            error instanceof Error
              ? error.message
              : "Unable to inspect the target URL within the 15s timeout."
        })
        return true
      }
    }

    if (pathname === "/api/adopt/package") {
      const configuredToken = options.proExportToken ?? process.env.ADOPT_PRO_EXPORT_TOKEN
      if (!isProExportAuthorized(req, configuredToken)) {
        sendJson(res, 402, {
          error: "PRO_EXPORT_REQUIRED",
          message: "Full branded kit ZIP downloads require a Pro export session or valid export token."
        })
        return true
      }

      const parsed = PackageRequestSchema.safeParse(body)
      if (!parsed.success) {
        sendJson(res, 400, {
          error: "INVALID_REQUEST",
          message: parsed.error.issues[0]?.message ?? "Invalid package request."
        })
        return true
      }

      try {
        const inventory = parsed.data.inventory ?? {
          detectedLibraries: [],
          filesScanned: 0,
          matched: [],
          gaps: []
        }
        const adoptResult = AdoptResultSchema.parse({
          brandSpec: parsed.data.brandSpec,
          inventory,
          contrastAudit: [],
          themeBuilderUrl: buildThemeBuilderUrl(parsed.data.brandSpec, parsed.data.packageName),
          ...(parsed.data.privateOnly ? { privateOnly: true } : {})
        })

        const format: DeliverableFormat = "zip"
        const framework: TargetFramework = parsed.data.framework
        const designTargets: DesignDeliverableTarget[] = parsed.data.designTargets

        const fileMap = await buildBrandedKitFileMap(adoptResult, {
          packageName: parsed.data.packageName,
          format,
          framework,
          designTargets,
          renderPaperArtboards: parsed.data.renderPaperArtboards,
          pkgRoot: options.pkgRoot
        })

        const slug = getPresetSlug(parsed.data.packageName)
        const archiveRoot = `${slug}-forgekit-ui`
        const zipBuffer = createDeterministicZip(
          Array.from(fileMap.entries()).map(([relPath, content]) => ({
            path: `${archiveRoot}/${relPath}`,
            content
          }))
        )

        res.writeHead(200, {
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${archiveRoot}.zip"`,
          "Content-Length": String(zipBuffer.length),
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        })
        res.end(zipBuffer)
        return true
      } catch (error) {
        sendJson(res, 500, {
          error: "PACKAGE_FAILED",
          message: error instanceof Error ? error.message : "Failed to package branded kit ZIP."
        })
        return true
      }
    }

    if (pathname === "/api/adopt/checkout") {
      const parsed = CheckoutRequestSchema.safeParse(body)
      if (!parsed.success) {
        sendJson(res, 400, {
          error: "INVALID_REQUEST",
          message: parsed.error.issues[0]?.message ?? "Invalid checkout request."
        })
        return true
      }

      const stripeKey = options.stripeSecretKey ?? process.env.STRIPE_SECRET_KEY
      const priceId = options.stripePriceId ?? process.env.STRIPE_PRICE_ID_BRANDED_KIT

      if (!stripeKey || !priceId) {
        sendJson(res, 200, {
          mode: "unconfigured",
          tier: parsed.data.tier,
          message:
            "Stripe checkout is ready for server-side configuration. Set STRIPE_SECRET_KEY and STRIPE_PRICE_ID_BRANDED_KIT in the server environment to enable live checkout sessions."
        })
        return true
      }

      const form = new URLSearchParams({
        mode: parsed.data.tier === "team-migration" ? "subscription" : "payment",
        "line_items[0][price]": priceId,
        "line_items[0][quantity]": "1",
        success_url: parsed.data.successUrl ?? "https://ui.forgekit.cloud/#/docs/adopt?checkout=success",
        cancel_url: parsed.data.cancelUrl ?? "https://ui.forgekit.cloud/#/docs/adopt?checkout=cancel",
        "metadata[packageName]": parsed.data.packageName,
        "metadata[tier]": parsed.data.tier
      })

      try {
        const stripeResp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeKey}`,
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: form.toString()
        })
        const stripeData = (await stripeResp.json()) as { id?: string; url?: string; error?: { message?: string } }
        if (!stripeResp.ok || !stripeData.url) {
          sendJson(res, 502, {
            error: "STRIPE_ERROR",
            message: stripeData.error?.message ?? "Stripe Checkout session creation failed."
          })
          return true
        }
        sendJson(res, 200, {
          mode: "stripe",
          sessionId: stripeData.id,
          checkoutUrl: stripeData.url
        })
        return true
      } catch (error) {
        sendJson(res, 502, {
          error: "STRIPE_UNREACHABLE",
          message: error instanceof Error ? error.message : "Failed to reach Stripe API."
        })
        return true
      }
    }

    if (pathname === "/api/adopt/migration-plan") {
      const parsed = MigrationPlanRequestSchema.safeParse(body)
      if (!parsed.success) {
        sendJson(res, 400, {
          error: "INVALID_REQUEST",
          message: parsed.error.issues[0]?.message ?? "Invalid migration plan payload."
        })
        return true
      }

      const manifest = buildMigrationManifest(parsed.data.inventory, parsed.data.packageName)
      sendJson(res, 200, { manifest })
      return true
    }

    sendJson(res, 404, { error: "NOT_FOUND", message: `Unknown adopt route: ${pathname}` })
    return true
  }
}

let sharedVercelHandler: ReturnType<typeof createAdoptApiHandler> | null = null

export function createVercelAdoptRouteHandler(routePath: string) {
  return async function vercelAdoptHandler(
    req: IncomingMessage,
    res: ServerResponse
  ): Promise<void> {
    if (!sharedVercelHandler) {
      sharedVercelHandler = createAdoptApiHandler()
    }
    const rawUrl = req.url ?? ""
    if (!rawUrl.startsWith("/api/adopt")) {
      req.url = routePath
    }
    await sharedVercelHandler(req, res)
  }
}
