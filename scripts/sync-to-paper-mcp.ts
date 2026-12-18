import { existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js"
import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js"
import type {
  PaperArtboardExportItem,
  PaperArtboardsManifest,
  PaperTokenEntry
} from "../src/shared/paper/types.ts"
import { exportPaperDesignSystem } from "./export-paper.ts"
import { buildPaperTokenManifest } from "./export-paper-tokens.ts"

const PAPER_REMOTE_MCP_URL = "https://mcp.paper.design"
const PAPER_OAUTH_ISSUER = "https://login.paper.design"
const PAPER_SESSION_FILENAME = ".env.paper.session"
const paperAccessTokenJwks = createRemoteJWKSet(new URL(`${PAPER_OAUTH_ISSUER}/oauth2/jwks`))

type PaperMcpTokenType =
  | "breakpoint"
  | "color"
  | "container"
  | "fontFamily"
  | "fontSize"
  | "radius"
  | "spacing"

interface PaperMcpTokenInput {
  type: PaperMcpTokenType
  name: string
  value: string | number
  description?: string
}

interface SyncCliOptions {
  url: string
  stdioCommand: string | null
  themeFilter: "obsidian" | "light" | "both"
  artboardFilter: string | null
  fileId: string | null
  renameFile: string | null
  dryRun: boolean
  remote: boolean
  remoteAuthStart: boolean
  listToolsOnly: boolean
  tokensOnly: boolean
  skipTokens: boolean
  forceRecreate: boolean
  callToolName: string | null
  callToolArgsJson: string | null
}

interface PaperOAuthSession {
  clientId: string
  resource: string
  tokenEndpoint: string
  deviceCode?: string
  accessToken?: string
  refreshToken?: string
  expiresAtMs?: number
}

interface McpToolDescriptor {
  name: string
  description?: string
  inputSchema?: {
    properties?: Record<string, unknown>
    required?: string[]
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseCliArgs(argv: readonly string[]): SyncCliOptions {
  let url = process.env.PAPER_MCP_URL ?? "http://127.0.0.1:29979/mcp"
  let stdioCommand = process.env.PAPER_CLI_PATH ?? null
  let themeFilter: "obsidian" | "light" | "both" = "both"
  let artboardFilter: string | null = null
  let fileId: string | null = null
  let renameFile: string | null = null
  let dryRun = false
  let remote = false
  let remoteAuthStart = false
  let listToolsOnly = false
  let tokensOnly = false
  let skipTokens = false
  let forceRecreate = false
  let callToolName: string | null = null
  let callToolArgsJson: string | null = null

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === "--dry-run") {
      dryRun = true
    } else if (arg === "--remote") {
      remote = true
      url = PAPER_REMOTE_MCP_URL
    } else if (arg === "--remote-auth-start") {
      remoteAuthStart = true
      remote = true
      url = PAPER_REMOTE_MCP_URL
    } else if (arg === "--list-tools") {
      listToolsOnly = true
    } else if (arg === "--tokens-only") {
      tokensOnly = true
    } else if (arg === "--skip-tokens") {
      skipTokens = true
    } else if (arg === "--force-recreate") {
      forceRecreate = true
    } else if (arg === "--url" && argv[i + 1]) {
      url = argv[i + 1] ?? url
      i += 1
    } else if (arg === "--stdio" && argv[i + 1]) {
      stdioCommand = argv[i + 1] ?? null
      i += 1
    } else if (arg === "--theme" && argv[i + 1]) {
      const val = argv[i + 1]
      if (val === "obsidian" || val === "light" || val === "both") {
        themeFilter = val
      }
      i += 1
    } else if (arg === "--artboard" && argv[i + 1]) {
      artboardFilter = argv[i + 1] ?? null
      i += 1
    } else if (arg === "--file-id" && argv[i + 1]) {
      fileId = argv[i + 1] ?? null
      i += 1
    } else if (arg === "--rename-file" && argv[i + 1]) {
      renameFile = argv[i + 1] ?? null
      i += 1
    } else if (arg === "--call-tool" && argv[i + 1]) {
      callToolName = argv[i + 1] ?? null
      i += 1
    } else if (arg === "--tool-args" && argv[i + 1]) {
      callToolArgsJson = argv[i + 1] ?? null
      i += 1
    }
  }

  return {
    url,
    stdioCommand,
    themeFilter,
    artboardFilter,
    fileId,
    renameFile,
    dryRun,
    remote,
    remoteAuthStart,
    listToolsOnly,
    tokensOnly,
    skipTokens,
    forceRecreate,
    callToolName,
    callToolArgsJson
  }
}

function getSessionPath(rootDir: string): string {
  return path.resolve(rootDir, PAPER_SESSION_FILENAME)
}

function writePaperSession(rootDir: string, session: PaperOAuthSession): void {
  writeFileSync(getSessionPath(rootDir), `${JSON.stringify(session, null, 2)}\n`, {
    encoding: "utf8",
    mode: 0o600
  })
}

function readPaperSession(rootDir: string): PaperOAuthSession | null {
  const sessionPath = getSessionPath(rootDir)
  if (!existsSync(sessionPath)) {
    return null
  }
  const parsed: unknown = JSON.parse(readFileSync(sessionPath, "utf8"))
  if (
    !isRecord(parsed) ||
    typeof parsed.clientId !== "string" ||
    typeof parsed.resource !== "string" ||
    typeof parsed.tokenEndpoint !== "string"
  ) {
    return null
  }
  return {
    clientId: parsed.clientId,
    resource: parsed.resource,
    tokenEndpoint: parsed.tokenEndpoint,
    deviceCode: typeof parsed.deviceCode === "string" ? parsed.deviceCode : undefined,
    accessToken: typeof parsed.accessToken === "string" ? parsed.accessToken : undefined,
    refreshToken: typeof parsed.refreshToken === "string" ? parsed.refreshToken : undefined,
    expiresAtMs: typeof parsed.expiresAtMs === "number" ? parsed.expiresAtMs : undefined
  }
}

async function startRemotePaperDeviceAuth(rootDir: string): Promise<void> {
  const registerRes = await fetch(`${PAPER_OAUTH_ISSUER}/oauth2/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_name: "ForgeKit UI Paper MCP",
      redirect_uris: ["http://127.0.0.1:29980/callback"],
      token_endpoint_auth_method: "none",
      grant_types: [
        "authorization_code",
        "refresh_token",
        "urn:ietf:params:oauth:grant-type:device_code"
      ],
      response_types: ["code"]
    })
  })

  const regJson: unknown = await registerRes.json()
  if (!registerRes.ok || !isRecord(regJson) || typeof regJson.client_id !== "string") {
    throw new Error(`Paper OAuth client registration failed (${registerRes.status}).`)
  }

  const clientId = regJson.client_id
  const deviceRes = await fetch(`${PAPER_OAUTH_ISSUER}/oauth2/device_authorization`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      scope: "openid profile email offline_access",
      resource: PAPER_REMOTE_MCP_URL
    })
  })

  const deviceJson: unknown = await deviceRes.json()
  if (
    !deviceRes.ok ||
    !isRecord(deviceJson) ||
    typeof deviceJson.device_code !== "string" ||
    typeof deviceJson.user_code !== "string" ||
    typeof deviceJson.verification_uri !== "string"
  ) {
    throw new Error(`Paper OAuth device authorization failed (${deviceRes.status}).`)
  }

  writePaperSession(rootDir, {
    clientId,
    resource: PAPER_REMOTE_MCP_URL,
    tokenEndpoint: `${PAPER_OAUTH_ISSUER}/oauth2/token`,
    deviceCode: deviceJson.device_code
  })

  const completeUri =
    typeof deviceJson.verification_uri_complete === "string"
      ? deviceJson.verification_uri_complete
      : deviceJson.verification_uri
  const expiresIn = typeof deviceJson.expires_in === "number" ? deviceJson.expires_in : 300

  console.log(`Verification URL: ${completeUri}`)
  console.log(`Base Verification URL: ${deviceJson.verification_uri}`)
  console.log(`User Code: ${deviceJson.user_code}`)
  console.log(`Expires In: ${expiresIn}s`)
}

export async function parseJwtPayload(
  token: string,
  getKey: JWTVerifyGetKey = paperAccessTokenJwks
): Promise<Record<string, unknown> | null> {
  try {
    // The issuer JWKS key selects alg. Do not pass `algorithms`.
    const { payload } = await jwtVerify(token, getKey, {
      issuer: PAPER_OAUTH_ISSUER
    })
    return isRecord(payload) ? payload : null
  } catch {
    return null
  }
}

async function jwtHasExpectedAudience(token: string, expectedResource: string): Promise<boolean> {
  const payload = await parseJwtPayload(token)
  if (!payload) {
    return false
  }
  const aud = payload.aud
  if (typeof aud === "string") {
    return aud === expectedResource
  }
  if (Array.isArray(aud)) {
    return aud.includes(expectedResource)
  }
  return false
}

async function extractJwtExpiryMs(token: string, fallbackExpiresInSec: number): Promise<number> {
  const payload = await parseJwtPayload(token)
  if (payload && typeof payload.exp === "number" && Number.isFinite(payload.exp)) {
    return payload.exp * 1000
  }
  return Date.now() + fallbackExpiresInSec * 1000
}

async function jwtHasRemainingLifetime(token: string, minRemainingMs: number): Promise<boolean> {
  const payload = await parseJwtPayload(token)
  if (!payload) {
    return false
  }
  if (typeof payload.exp !== "number" || !Number.isFinite(payload.exp)) {
    return false
  }
  return payload.exp * 1000 > Date.now() + minRemainingMs
}

async function exchangeRefreshTokenForResource(
  session: PaperOAuthSession,
  refreshToken: string,
  rootDir: string
): Promise<string | null> {
  const refreshRes = await fetch(session.tokenEndpoint, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: session.clientId,
      refresh_token: refreshToken,
      resource: session.resource
    })
  })
  const refreshJson: unknown = await refreshRes.json()
  if (refreshRes.ok && isRecord(refreshJson) && typeof refreshJson.access_token === "string") {
    const expiresIn = typeof refreshJson.expires_in === "number" ? refreshJson.expires_in : 300
    const refreshed: PaperOAuthSession = {
      clientId: session.clientId,
      resource: session.resource,
      tokenEndpoint: session.tokenEndpoint,
      accessToken: refreshJson.access_token,
      refreshToken:
        typeof refreshJson.refresh_token === "string" ? refreshJson.refresh_token : refreshToken,
      expiresAtMs: Date.now() + expiresIn * 1000
    }
    writePaperSession(rootDir, refreshed)
    const expiresAtMs = await extractJwtExpiryMs(refreshJson.access_token, expiresIn)
    const current = readPaperSession(rootDir)
    if (
      current &&
      current.accessToken === refreshed.accessToken &&
      current.refreshToken === refreshed.refreshToken
    ) {
      writePaperSession(rootDir, { ...current, expiresAtMs })
    }
    return refreshJson.access_token
  }
  return null
}

async function resolveRemoteBearerToken(rootDir: string): Promise<string> {
  if (process.env.PAPER_MCP_TOKEN && process.env.PAPER_MCP_TOKEN.trim().length > 0) {
    return process.env.PAPER_MCP_TOKEN.trim()
  }

  const session = readPaperSession(rootDir)
  if (!session) {
    throw new Error(
      `No Paper OAuth session found in ${PAPER_SESSION_FILENAME}. Run with --remote-auth-start first.`
    )
  }

  const now = Date.now()
  if (
    session.accessToken &&
    (!session.expiresAtMs || session.expiresAtMs > now + 90_000) &&
    (await jwtHasRemainingLifetime(session.accessToken, 90_000)) &&
    (await jwtHasExpectedAudience(session.accessToken, session.resource))
  ) {
    return session.accessToken
  }

  if (session.refreshToken) {
    const refreshed = await exchangeRefreshTokenForResource(session, session.refreshToken, rootDir)
    if (refreshed) {
      return refreshed
    }
  }

  if (!session.deviceCode) {
    throw new Error(
      "Paper OAuth session has no valid access token or pending device code. Run --remote-auth-start again."
    )
  }

  const tokenRes = await fetch(session.tokenEndpoint, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      device_code: session.deviceCode,
      client_id: session.clientId,
      resource: session.resource
    })
  })
  const tokenJson: unknown = await tokenRes.json()
  if (!tokenRes.ok || !isRecord(tokenJson) || typeof tokenJson.access_token !== "string") {
    const errCode =
      isRecord(tokenJson) && typeof tokenJson.error === "string" ? tokenJson.error : ""
    const errDesc =
      isRecord(tokenJson) && typeof tokenJson.error_description === "string"
        ? tokenJson.error_description
        : ""
    throw new Error(
      `Paper OAuth device token exchange failed (${tokenRes.status} ${errCode}): ${errDesc || "ensure you clicked Approve on the verification link"}`
    )
  }

  const deviceRefreshToken =
    typeof tokenJson.refresh_token === "string" ? tokenJson.refresh_token : undefined

  // WorkOS AuthKit device_code exchange sets aud to client_id; refresh_token grant binds aud to resource.
  if (
    !(await jwtHasExpectedAudience(tokenJson.access_token, session.resource)) &&
    deviceRefreshToken
  ) {
    const resourceScoped = await exchangeRefreshTokenForResource(
      session,
      deviceRefreshToken,
      rootDir
    )
    if (resourceScoped) {
      return resourceScoped
    }
  }

  const expiresIn = typeof tokenJson.expires_in === "number" ? tokenJson.expires_in : 3600
  writePaperSession(rootDir, {
    clientId: session.clientId,
    resource: session.resource,
    tokenEndpoint: session.tokenEndpoint,
    accessToken: tokenJson.access_token,
    refreshToken: deviceRefreshToken,
    expiresAtMs: Date.now() + expiresIn * 1000
  })

  return tokenJson.access_token
}

async function loadOrBuildManifest(rootDir: string): Promise<PaperArtboardsManifest> {
  const jsonPath = path.resolve(rootDir, "public/paper-artboards.json")
  if (!existsSync(jsonPath)) {
    const built = await exportPaperDesignSystem(rootDir)
    return built.manifest
  }
  const parsed: unknown = JSON.parse(readFileSync(jsonPath, "utf8"))
  if (
    isRecord(parsed) &&
    typeof parsed.artboardCount === "number" &&
    Array.isArray(parsed.artboards)
  ) {
    const artboards: PaperArtboardExportItem[] = []
    for (const item of parsed.artboards) {
      if (
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.artboardKey === "string" &&
        (item.theme === "obsidian" || item.theme === "light") &&
        typeof item.name === "string" &&
        typeof item.mcpArtboardName === "string" &&
        typeof item.width === "number" &&
        typeof item.height === "number" &&
        typeof item.backgroundColor === "string" &&
        typeof item.padding === "string" &&
        typeof item.gap === "string" &&
        typeof item.html === "string" &&
        Array.isArray(item.childrenHtml)
      ) {
        artboards.push({
          id: item.id,
          artboardKey: item.artboardKey,
          theme: item.theme,
          name: item.name,
          mcpArtboardName: item.mcpArtboardName,
          width: item.width,
          height: item.height,
          backgroundColor: item.backgroundColor,
          padding: item.padding,
          gap: item.gap,
          html: item.html,
          childrenHtml: item.childrenHtml.filter(
            (chunk): chunk is string => typeof chunk === "string"
          )
        })
      }
    }
    return {
      schemaVersion: typeof parsed.schemaVersion === "string" ? parsed.schemaVersion : "1.0.0",
      generatedFrom:
        typeof parsed.generatedFrom === "string"
          ? parsed.generatedFrom
          : "src/preset/create-preset.ts",
      artboardCount: artboards.length,
      artboards
    }
  }
  const built = await exportPaperDesignSystem(rootDir)
  return built.manifest
}

function candidatePaperCliBinaries(explicitCommand: string | null): string[] {
  if (explicitCommand) {
    return [explicitCommand]
  }
  const candidates: string[] = ["paper"]
  const localAppData = process.env.LOCALAPPDATA
  if (localAppData) {
    candidates.push(
      path.join(localAppData, "Programs", "Paper", "Paper.exe"),
      path.join(localAppData, "Programs", "paper", "paper.exe"),
      path.join(localAppData, "Paper", "Paper.exe")
    )
  }
  candidates.push("/Applications/Paper.app/Contents/MacOS/Paper")
  return candidates
}

async function tryConnectTransport(
  label: string,
  createTransport: () => Transport
): Promise<{ client: Client; label: string } | null> {
  const client = new Client(
    {
      name: "forgekit-paper-sync",
      version: "0.2.0"
    },
    {
      capabilities: {}
    }
  )
  try {
    const transport = createTransport()
    await client.connect(transport)
    return { client, label }
  } catch {
    try {
      await client.close()
    } catch {
      // Ignore cleanup errors on failed connection attempts
    }
    return null
  }
}

async function connectToPaperMcp(
  options: SyncCliOptions,
  rootDir: string
): Promise<{
  client: Client
  label: string
}> {
  if (options.remote) {
    const bearer = await resolveRemoteBearerToken(rootDir)
    const remoteUrl = new URL(options.url)
    const requestInit: RequestInit = {
      headers: {
        Authorization: `Bearer ${bearer}`
      }
    }
    const streamableRemote = await tryConnectTransport(
      `Remote Streamable HTTP (${remoteUrl.href})`,
      () => new StreamableHTTPClientTransport(remoteUrl, { requestInit })
    )
    if (streamableRemote) {
      return streamableRemote
    }
    const sseRemote = await tryConnectTransport(
      `Remote SSE (${remoteUrl.href})`,
      () =>
        new SSEClientTransport(remoteUrl, {
          requestInit,
          eventSourceInit: {
            fetch: (input, init) =>
              fetch(input, {
                ...init,
                headers: {
                  ...(init?.headers ?? {}),
                  Authorization: `Bearer ${bearer}`
                }
              })
          }
        })
    )
    if (sseRemote) {
      return sseRemote
    }
    throw new Error(`Authenticated token obtained, but could not connect to ${remoteUrl.href}.`)
  }

  if (options.stdioCommand) {
    const cmd = options.stdioCommand
    const connected = await tryConnectTransport(
      `stdio (${cmd} mcp)`,
      () => new StdioClientTransport({ command: cmd, args: ["mcp"], stderr: "pipe" })
    )
    if (connected) {
      return connected
    }
    throw new Error(`Could not connect to Paper CLI via stdio command: ${cmd} mcp`)
  }

  const endpointUrl = new URL(options.url)
  const streamable = await tryConnectTransport(
    `Streamable HTTP (${endpointUrl.href})`,
    () => new StreamableHTTPClientTransport(endpointUrl)
  )
  if (streamable) {
    return streamable
  }

  const sseSameUrl = await tryConnectTransport(
    `SSE (${endpointUrl.href})`,
    () => new SSEClientTransport(endpointUrl)
  )
  if (sseSameUrl) {
    return sseSameUrl
  }

  if (endpointUrl.pathname.endsWith("/mcp")) {
    const sseAltUrl = new URL(endpointUrl.href)
    sseAltUrl.pathname = endpointUrl.pathname.replace(/\/mcp$/, "/sse")
    const sseAlt = await tryConnectTransport(
      `SSE (${sseAltUrl.href})`,
      () => new SSEClientTransport(sseAltUrl)
    )
    if (sseAlt) {
      return sseAlt
    }
  }

  for (const bin of candidatePaperCliBinaries(null)) {
    if (bin.includes(path.sep) && !existsSync(bin)) {
      continue
    }
    const stdioConnected = await tryConnectTransport(
      `stdio (${bin} mcp)`,
      () => new StdioClientTransport({ command: bin, args: ["mcp"], stderr: "pipe" })
    )
    if (stdioConnected) {
      return stdioConnected
    }
  }

  throw new Error(
    `Could not connect to Paper Desktop MCP at ${options.url} or via 'paper mcp' CLI. Ensure Paper Desktop is open with an active file and its MCP server is enabled (or pass --remote / --url <http-url> / --stdio <path-to-paper-cli>).`
  )
}

function attachOptionalFileId(
  props: Record<string, unknown>,
  args: Record<string, unknown>,
  fileId: string | null
): void {
  if (!fileId) {
    return
  }
  for (const key of ["fileId", "documentId", "file_id", "document_id"]) {
    if (key in props) {
      args[key] = fileId
    }
  }
}

function buildCreateArtboardArgs(
  tool: McpToolDescriptor,
  artboard: PaperArtboardExportItem,
  fileId: string | null
): Record<string, unknown> {
  const props = tool.inputSchema?.properties ?? {}
  const args: Record<string, unknown> = {}

  attachOptionalFileId(props, args, fileId)

  if ("name" in props || Object.keys(props).length === 0) {
    args.name = artboard.mcpArtboardName
  } else if ("title" in props) {
    args.title = artboard.mcpArtboardName
  }

  if ("styles" in props || Object.keys(props).length === 0) {
    args.styles = {
      width: `${artboard.width}px`,
      height: `${artboard.height}px`,
      display: "flex",
      flexDirection: "column",
      gap: artboard.gap,
      padding: artboard.padding,
      backgroundColor: artboard.backgroundColor
    }
  }

  if ("width" in props) {
    const widthSchema = props.width
    const expectsString = isRecord(widthSchema) && widthSchema.type === "string"
    args.width = expectsString ? `${artboard.width}px` : artboard.width
  }

  if ("height" in props) {
    const heightSchema = props.height
    const expectsString = isRecord(heightSchema) && heightSchema.type === "string"
    args.height = expectsString ? `${artboard.height}px` : artboard.height
  }

  return args
}

function isPaperFileHeaderEnvelope(val: Record<string, unknown>): boolean {
  const keys = Object.keys(val)
  return (
    keys.includes("file") &&
    keys.includes("contentHash") &&
    keys.every((k) => k === "file" || k === "contentHash")
  )
}

function findIdInUnknown(val: unknown, excludedId: string | null): string | null {
  if (isRecord(val)) {
    if (isPaperFileHeaderEnvelope(val)) {
      return null
    }
    for (const key of ["nodeId", "artboardId", "targetNodeId", "id"]) {
      const candidate = val[key]
      if (
        typeof candidate === "string" &&
        candidate.trim().length > 0 &&
        candidate.trim() !== excludedId
      ) {
        return candidate.trim()
      }
    }
    for (const [key, nested] of Object.entries(val)) {
      if (key === "file") {
        continue
      }
      const found = findIdInUnknown(nested, excludedId)
      if (found) {
        return found
      }
    }
  }
  return null
}

function extractNodeIdFromToolResult(result: unknown, excludedId: string | null): string | null {
  if (!isRecord(result)) {
    return null
  }

  const fromStructured =
    findIdInUnknown(result.structuredContent, excludedId) ??
    findIdInUnknown(result.toolResult, excludedId)
  if (fromStructured) {
    return fromStructured
  }

  if (Array.isArray(result.content)) {
    for (const entry of result.content) {
      if (isRecord(entry) && entry.type === "text" && typeof entry.text === "string") {
        const text = entry.text.trim()
        try {
          const parsed: unknown = JSON.parse(text)
          const found = findIdInUnknown(parsed, excludedId)
          if (found) {
            return found
          }
          continue
        } catch {
          // Not pure JSON; try common key-value regexes emitted by MCP tools
        }
        const idMatch =
          text.match(/"(?:nodeId|artboardId|id)"\s*:\s*"([^"]+)"/) ??
          text.match(/(?:nodeId|artboardId|id)\s*[:=]\s*([A-Za-z0-9_:-]+)/)
        if (idMatch?.[1] && idMatch[1] !== excludedId) {
          return idMatch[1]
        }
      }
    }
  }

  return null
}

function buildWriteHtmlArgs(
  tool: McpToolDescriptor,
  targetNodeId: string,
  htmlChunk: string,
  fileId: string | null
): Record<string, unknown> {
  const props = tool.inputSchema?.properties ?? {}
  const args: Record<string, unknown> = {
    html: htmlChunk
  }

  attachOptionalFileId(props, args, fileId)

  if ("targetNodeId" in props || Object.keys(props).length === 0) {
    args.targetNodeId = targetNodeId
  } else if ("nodeId" in props) {
    args.nodeId = targetNodeId
  } else if ("artboardId" in props) {
    args.artboardId = targetNodeId
  } else if ("parentId" in props) {
    args.parentId = targetNodeId
  }

  if ("mode" in props || Object.keys(props).length === 0) {
    args.mode = "insert-children"
  }

  return args
}

function normalizePaperCssVarName(cssVar: string): string {
  const withoutEscape = cssVar.replace(/\\\./g, "_").replace(/\./g, "_")
  const stripped = withoutEscape.startsWith("--") ? withoutEscape.slice(2) : withoutEscape
  const clean = stripped.replace(/[^a-zA-Z0-9_-]/g, "_")
  return `--${clean}`
}

function toPxDimension(rawValue: string): { pxString: string; numericPx: number } | null {
  const trimmed = rawValue.trim()
  const pxMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)px$/)
  if (pxMatch?.[1]) {
    const num = Number(pxMatch[1])
    const rounded = Math.round(num * 100) / 100
    return { pxString: `${rounded}px`, numericPx: rounded }
  }
  const remMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)rem$/)
  if (remMatch?.[1]) {
    const num = Number(remMatch[1]) * 16
    const rounded = Math.round(num * 100) / 100
    return { pxString: `${rounded}px`, numericPx: rounded }
  }
  return null
}

function extractPrimaryFontFamily(fontStack: string): string {
  const firstSegment = fontStack.split(",")[0] ?? fontStack
  return firstSegment.replace(/['"]/g, "").trim()
}

function semanticColorOrderScore(entry: PaperTokenEntry): number {
  if (entry.name.startsWith("bg.")) return 10
  if (entry.name.startsWith("fg.")) return 20
  if (entry.name.startsWith("border.")) return 30
  if (entry.name.startsWith("accent.")) return 40
  return 50
}

function primitiveColorOrderScore(entry: PaperTokenEntry): number {
  const [family = "", shade = "0"] = entry.name.split(".")
  const shadeNum = Number.isFinite(Number(shade)) ? Number(shade) : 0
  let familyBase = 6000
  if (family === "obsidian") familyBase = 1000
  else if (family === "alabaster") familyBase = 2000
  else if (family === "emerald") familyBase = 3000
  else if (family === "sky") familyBase = 4000
  else if (family === "amber") familyBase = 5000
  else if (family === "crimson") familyBase = 5500
  return familyBase + shadeNum
}

function buildPaperThemeTokensPayload(mode: "obsidian" | "light"): PaperMcpTokenInput[] {
  const { manifest } = buildPaperTokenManifest()
  const tokens: PaperMcpTokenInput[] = []

  const semanticColors = [...manifest.paperCategories.colors.semantic].sort((a, b) => {
    const diff = semanticColorOrderScore(a) - semanticColorOrderScore(b)
    return diff !== 0 ? diff : a.name.localeCompare(b.name)
  })
  for (const item of semanticColors) {
    const activeVal = mode === "light" ? item.light : item.obsidian
    tokens.push({
      type: "color",
      name: normalizePaperCssVarName(item.cssVar),
      value: activeVal,
      description: `ForgeKit semantic token (${item.path}) · Obsidian: ${item.obsidian} · Alabaster: ${item.light}`
    })
  }

  const primitiveColors = [...manifest.paperCategories.colors.primitive].sort(
    (a, b) => primitiveColorOrderScore(a) - primitiveColorOrderScore(b)
  )
  for (const item of primitiveColors) {
    tokens.push({
      type: "color",
      name: normalizePaperCssVarName(item.cssVar),
      value: item.obsidian,
      description: `ForgeKit palette token (${item.path})`
    })
  }

  for (const item of manifest.paperCategories.typography.fontFamilies) {
    tokens.push({
      type: "fontFamily",
      name: normalizePaperCssVarName(item.cssVar),
      value: extractPrimaryFontFamily(item.obsidian),
      description: `ForgeKit font stack (${item.path}): ${item.obsidian}`
    })
  }

  const sizeCategories: Array<{
    entries: PaperTokenEntry[]
    type: "fontSize" | "radius" | "spacing" | "container" | "breakpoint"
  }> = [
    { entries: manifest.paperCategories.typography.fontSizes, type: "fontSize" },
    { entries: manifest.paperCategories.radii, type: "radius" },
    { entries: manifest.paperCategories.spacing, type: "spacing" },
    { entries: manifest.paperCategories.sizes, type: "container" },
    { entries: manifest.paperCategories.breakpoints, type: "breakpoint" }
  ]

  for (const group of sizeCategories) {
    const converted: Array<{
      token: PaperMcpTokenInput
      numericPx: number
    }> = []
    for (const entry of group.entries) {
      const dim = toPxDimension(entry.obsidian)
      if (!dim) {
        continue
      }
      converted.push({
        numericPx: dim.numericPx,
        token: {
          type: group.type,
          name: normalizePaperCssVarName(entry.cssVar),
          value: dim.pxString,
          description: `ForgeKit ${entry.category} token (${entry.path} = ${entry.obsidian})`
        }
      })
    }
    converted.sort((a, b) =>
      a.numericPx !== b.numericPx
        ? a.numericPx - b.numericPx
        : a.token.name.localeCompare(b.token.name)
    )
    for (const item of converted) {
      tokens.push(item.token)
    }
  }

  return tokens
}

async function resolveActiveRemoteFileId(
  client: Client,
  toolMap: Map<string, McpToolDescriptor>,
  explicitFileId: string | null
): Promise<string | null> {
  if (explicitFileId) {
    return explicitFileId
  }
  const createTool = toolMap.get("create_artboard") ?? toolMap.get("create_tokens")
  const requiresFileId = Boolean(createTool?.inputSchema?.required?.includes("fileId"))
  if (!requiresFileId || !toolMap.has("list_resources")) {
    return null
  }

  const resourcesRes = await client.callTool({
    name: "list_resources",
    arguments: { limit: 20 }
  })
  if (isRecord(resourcesRes) && Array.isArray(resourcesRes.content)) {
    for (const entry of resourcesRes.content) {
      if (isRecord(entry) && entry.type === "text" && typeof entry.text === "string") {
        try {
          const parsed: unknown = JSON.parse(entry.text)
          if (isRecord(parsed) && Array.isArray(parsed.resources)) {
            const files = parsed.resources
              .filter(
                (r): r is Record<string, unknown> =>
                  isRecord(r) && r.type === "file" && typeof r.id === "string"
              )
              .sort((a, b) => {
                const ua = typeof a.updatedAt === "number" ? a.updatedAt : 0
                const ub = typeof b.updatedAt === "number" ? b.updatedAt : 0
                return ub - ua
              })
            if (files[0] && typeof files[0].id === "string") {
              const foundId = files[0].id
              const fileName = typeof files[0].name === "string" ? files[0].name : foundId
              console.log(`Auto-selected Paper file "${fileName}" (${foundId})`)
              return foundId
            }
          }
        } catch {
          // Ignore non-JSON content blocks
        }
      }
    }
  }
  return null
}

async function inspectExistingPaperState(
  client: Client,
  toolMap: Map<string, McpToolDescriptor>,
  activeFileId: string | null
): Promise<{
  emptyArtboards: Map<string, string>
  populatedArtboards: Map<string, string>
  existingTokenNames: Set<string>
}> {
  const emptyArtboards = new Map<string, string>()
  const populatedArtboards = new Map<string, string>()
  const existingTokenNames = new Set<string>()

  if (toolMap.has("get_basic_info")) {
    const basicInfoTool = toolMap.get("get_basic_info")
    const basicProps = basicInfoTool?.inputSchema?.properties ?? {}
    const basicArgs: Record<string, unknown> = {}
    attachOptionalFileId(basicProps, basicArgs, activeFileId)
    const basicRes = await client.callTool({
      name: "get_basic_info",
      arguments: basicArgs
    })
    if (isRecord(basicRes) && Array.isArray(basicRes.content)) {
      for (const entry of basicRes.content) {
        if (isRecord(entry) && entry.type === "text" && typeof entry.text === "string") {
          try {
            const parsed: unknown = JSON.parse(entry.text)
            if (isRecord(parsed) && Array.isArray(parsed.artboards)) {
              for (const ab of parsed.artboards) {
                if (isRecord(ab) && typeof ab.id === "string" && typeof ab.name === "string") {
                  if (typeof ab.childCount === "number" && ab.childCount > 0) {
                    populatedArtboards.set(ab.name, ab.id)
                  } else {
                    emptyArtboards.set(ab.name, ab.id)
                  }
                }
              }
            }
            if (isRecord(parsed) && isRecord(parsed.tokens) && Array.isArray(parsed.tokens.items)) {
              for (const tok of parsed.tokens.items) {
                if (isRecord(tok) && typeof tok.name === "string") {
                  existingTokenNames.add(tok.name)
                }
              }
            }
          } catch {
            // Ignore non-JSON blocks
          }
        }
      }
    }
  }

  return { emptyArtboards, populatedArtboards, existingTokenNames }
}

async function syncPaperThemeTokens(
  client: Client,
  toolMap: Map<string, McpToolDescriptor>,
  activeFileId: string | null,
  existingTokenNames: ReadonlySet<string>,
  mode: "obsidian" | "light"
): Promise<void> {
  const createTokensTool = toolMap.get("create_tokens")
  if (!createTokensTool) {
    return
  }

  const allTokens = buildPaperThemeTokensPayload(mode)
  const pendingTokens = allTokens.filter((t) => !existingTokenNames.has(t.name))
  if (pendingTokens.length === 0) {
    console.log(
      `Paper Theme panel already contains all ${allTokens.length} ForgeKit design tokens.`
    )
    return
  }

  const createProps = createTokensTool.inputSchema?.properties ?? {}
  const tokenArgs: Record<string, unknown> = {
    tokens: pendingTokens
  }
  attachOptionalFileId(createProps, tokenArgs, activeFileId)

  const res = await client.callTool({
    name: "create_tokens",
    arguments: tokenArgs
  })
  if (isRecord(res) && res.isError === true) {
    throw new Error(`create_tokens failed: ${JSON.stringify(res)}`)
  }
  console.log(`Synced ${pendingTokens.length} ForgeKit design tokens into Paper Theme panel.`)
}

async function arrangeArtboardThemeMatrix(
  client: Client,
  toolMap: Map<string, McpToolDescriptor>,
  activeFileId: string | null,
  manifest: PaperArtboardsManifest
): Promise<void> {
  if (!toolMap.has("get_basic_info") || !toolMap.has("update_styles")) {
    return
  }

  const basicInfoTool = toolMap.get("get_basic_info")
  const basicProps = basicInfoTool?.inputSchema?.properties ?? {}
  const basicArgs: Record<string, unknown> = {}
  attachOptionalFileId(basicProps, basicArgs, activeFileId)
  const basicRes = await client.callTool({
    name: "get_basic_info",
    arguments: basicArgs
  })

  const liveArtboards = new Map<string, { id: string; width: number; height: number }>()
  if (isRecord(basicRes) && Array.isArray(basicRes.content)) {
    for (const entry of basicRes.content) {
      if (isRecord(entry) && entry.type === "text" && typeof entry.text === "string") {
        try {
          const parsed: unknown = JSON.parse(entry.text)
          if (isRecord(parsed) && Array.isArray(parsed.artboards)) {
            for (const ab of parsed.artboards) {
              if (
                isRecord(ab) &&
                typeof ab.id === "string" &&
                typeof ab.name === "string" &&
                typeof ab.width === "number" &&
                typeof ab.height === "number"
              ) {
                liveArtboards.set(ab.name, { id: ab.id, width: ab.width, height: ab.height })
              }
            }
          }
        } catch {
          // Ignore non-JSON blocks
        }
      }
    }
  }

  const obsidianOrder = manifest.artboards.filter((a) => a.theme === "obsidian")
  const lightOrder = manifest.artboards.filter((a) => a.theme === "light")
  if (obsidianOrder.length === 0 || liveArtboards.size < 2) {
    return
  }

  const colGap = 120
  const rowGap = 240
  const colLeftByKey = new Map<string, number>()
  let cursorLeft = 0
  let maxRowOneHeight = 0

  const updates: Array<{ nodeIds: string[]; styles: Record<string, string> }> = []

  for (const item of obsidianOrder) {
    const live = liveArtboards.get(item.mcpArtboardName)
    const w = live?.width ?? item.width
    colLeftByKey.set(item.artboardKey, cursorLeft)
    if (live) {
      maxRowOneHeight = Math.max(maxRowOneHeight, live.height)
      updates.push({
        nodeIds: [live.id],
        styles: {
          left: `${cursorLeft}px`,
          top: "0px"
        }
      })
    }
    cursorLeft += w + colGap
  }

  const rowTwoTop = maxRowOneHeight > 0 ? maxRowOneHeight + rowGap : 0
  for (const item of lightOrder) {
    const live = liveArtboards.get(item.mcpArtboardName)
    if (!live) {
      continue
    }
    const left = colLeftByKey.get(item.artboardKey) ?? 0
    updates.push({
      nodeIds: [live.id],
      styles: {
        left: `${left}px`,
        top: `${rowTwoTop}px`
      }
    })
  }

  if (updates.length === 0) {
    return
  }

  const updateTool = toolMap.get("update_styles")
  const updateProps = updateTool?.inputSchema?.properties ?? {}
  const updateArgs: Record<string, unknown> = { updates }
  attachOptionalFileId(updateProps, updateArgs, activeFileId)
  await client.callTool({
    name: "update_styles",
    arguments: updateArgs
  })
}

export async function syncDesignSystemToPaperMcp(rootDir = process.cwd()): Promise<void> {
  const options = parseCliArgs(process.argv.slice(2))

  if (options.remoteAuthStart) {
    await startRemotePaperDeviceAuth(rootDir)
    return
  }

  if (options.dryRun) {
    const manifest = await loadOrBuildManifest(rootDir)
    const tokenPayload = buildPaperThemeTokensPayload(
      options.themeFilter === "light" ? "light" : "obsidian"
    )
    const selectedArtboards = manifest.artboards.filter((item) => {
      if (options.themeFilter !== "both" && item.theme !== options.themeFilter) {
        return false
      }
      if (
        options.artboardFilter &&
        !item.artboardKey.includes(options.artboardFilter) &&
        !item.id.includes(options.artboardFilter)
      ) {
        return false
      }
      return true
    })
    console.log(
      `[dry-run] Validated ${tokenPayload.length} Paper Theme tokens and ${selectedArtboards.length} inline-styled Paper artboards ready for Paper MCP sync:`
    )
    for (const ab of selectedArtboards) {
      console.log(
        `  - ${ab.mcpArtboardName} (${ab.width}x${ab.height}px, ${ab.childrenHtml.length} write_html chunks, ${ab.html.length}B)`
      )
    }
    return
  }

  const { client, label } = await connectToPaperMcp(options, rootDir)
  console.log(`Connected to Paper MCP via ${label}`)

  try {
    const listed = await client.listTools()
    const toolMap = new Map<string, McpToolDescriptor>()
    for (const tool of listed.tools) {
      const properties = isRecord(tool.inputSchema.properties)
        ? tool.inputSchema.properties
        : undefined
      toolMap.set(tool.name, {
        name: tool.name,
        description: tool.description,
        inputSchema: {
          properties,
          required: tool.inputSchema.required
        }
      })
    }

    if (options.listToolsOnly) {
      console.log(`Available Paper MCP tools (${toolMap.size}):`)
      for (const tool of toolMap.values()) {
        const propKeys = Object.keys(tool.inputSchema?.properties ?? {})
        const reqKeys = tool.inputSchema?.required ?? []
        console.log(
          `  - ${tool.name} (params: ${propKeys.join(", ") || "none"}; required: ${reqKeys.join(", ") || "none"})`
        )
      }
      return
    }

    if (options.callToolName) {
      const parsedArgs: unknown = options.callToolArgsJson
        ? JSON.parse(options.callToolArgsJson)
        : {}
      const callArgs = isRecord(parsedArgs) ? parsedArgs : {}
      const res = await client.callTool({
        name: options.callToolName,
        arguments: callArgs
      })
      console.log(JSON.stringify(res, null, 2))
      return
    }

    const activeFileId = await resolveActiveRemoteFileId(client, toolMap, options.fileId)

    if (options.renameFile && activeFileId && toolMap.has("rename_resource")) {
      const renameRes = await client.callTool({
        name: "rename_resource",
        arguments: {
          resourceId: activeFileId,
          name: options.renameFile
        }
      })
      if (isRecord(renameRes) && renameRes.isError === true) {
        throw new Error(`rename_resource failed: ${JSON.stringify(renameRes)}`)
      }
      console.log(`Renamed Paper file ${activeFileId} -> "${options.renameFile}"`)
    }

    const { emptyArtboards, populatedArtboards, existingTokenNames } =
      await inspectExistingPaperState(client, toolMap, activeFileId)

    if (!options.skipTokens) {
      const tokenMode = options.themeFilter === "light" ? "light" : "obsidian"
      await syncPaperThemeTokens(client, toolMap, activeFileId, existingTokenNames, tokenMode)
    }

    if (options.tokensOnly) {
      return
    }

    const manifest = await loadOrBuildManifest(rootDir)
    const selectedArtboards = manifest.artboards.filter((item) => {
      if (options.themeFilter !== "both" && item.theme !== options.themeFilter) {
        return false
      }
      if (
        options.artboardFilter &&
        !item.artboardKey.includes(options.artboardFilter) &&
        !item.id.includes(options.artboardFilter)
      ) {
        return false
      }
      return true
    })

    if (selectedArtboards.length === 0) {
      throw new Error("No Paper artboards matched the provided --theme / --artboard filter.")
    }

    const createArtboardTool = toolMap.get("create_artboard")
    const writeHtmlTool = toolMap.get("write_html")

    if (!createArtboardTool || !writeHtmlTool) {
      const available = Array.from(toolMap.keys()).join(", ")
      throw new Error(
        `Connected MCP server does not expose create_artboard and write_html. Available tools: ${available}`
      )
    }

    const createdNodeIds: string[] = []
    let syncedCount = 0

    for (const artboard of selectedArtboards) {
      const existingPopulatedId = populatedArtboards.get(artboard.mcpArtboardName)
      if (existingPopulatedId && !options.forceRecreate) {
        console.log(
          `Skipping already-populated artboard "${artboard.mcpArtboardName}" (${existingPopulatedId})`
        )
        continue
      }

      let artboardNodeId = !options.forceRecreate
        ? (emptyArtboards.get(artboard.mcpArtboardName) ?? null)
        : null
      if (!artboardNodeId) {
        const createArgs = buildCreateArtboardArgs(createArtboardTool, artboard, activeFileId)
        const createResult = await client.callTool({
          name: "create_artboard",
          arguments: createArgs
        })

        if (isRecord(createResult) && createResult.isError === true) {
          throw new Error(
            `create_artboard failed for "${artboard.mcpArtboardName}": ${JSON.stringify(createResult)}`
          )
        }

        artboardNodeId = extractNodeIdFromToolResult(createResult, activeFileId)
        if (!artboardNodeId) {
          throw new Error(
            `create_artboard succeeded for "${artboard.mcpArtboardName}" but returned no parseable node ID: ${JSON.stringify(createResult)}`
          )
        }
      }

      createdNodeIds.push(artboardNodeId)
      const chunks = artboard.childrenHtml.length > 0 ? artboard.childrenHtml : [artboard.html]

      for (const chunk of chunks) {
        const writeArgs = buildWriteHtmlArgs(writeHtmlTool, artboardNodeId, chunk, activeFileId)
        const writeResult = await client.callTool({
          name: "write_html",
          arguments: writeArgs
        })
        if (isRecord(writeResult) && writeResult.isError === true) {
          throw new Error(
            `write_html failed on "${artboard.mcpArtboardName}" (${artboardNodeId}): ${JSON.stringify(writeResult)}`
          )
        }
      }

      if (toolMap.has("update_styles")) {
        const updateTool = toolMap.get("update_styles")
        const updateProps = updateTool?.inputSchema?.properties ?? {}
        const updateArgs: Record<string, unknown> = {
          updates: [
            {
              nodeIds: [artboardNodeId],
              styles: { height: "fit-content" }
            }
          ]
        }
        attachOptionalFileId(updateProps, updateArgs, activeFileId)
        await client.callTool({
          name: "update_styles",
          arguments: updateArgs
        })
      }

      syncedCount += 1
      console.log(
        `Synced "${artboard.mcpArtboardName}" -> node ${artboardNodeId} (${chunks.length} write_html chunks)`
      )
    }

    await arrangeArtboardThemeMatrix(client, toolMap, activeFileId, manifest)

    const finishTool = toolMap.get("finish_working_on_nodes")
    if (finishTool && createdNodeIds.length > 0) {
      const finishProps = finishTool.inputSchema?.properties ?? {}
      const finishArgs: Record<string, unknown> =
        "nodeIds" in finishProps ? { nodeIds: createdNodeIds } : {}
      attachOptionalFileId(finishProps, finishArgs, activeFileId)
      await client.callTool({
        name: "finish_working_on_nodes",
        arguments: finishArgs
      })
    }

    console.log(
      `Completed syncing ${syncedCount} new ForgeKit UI artboards (${selectedArtboards.length} checked) into your Paper file.`
    )
  } finally {
    await client.close()
  }
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ""
if (import.meta.url === invokedPath) {
  await syncDesignSystemToPaperMcp()
}
