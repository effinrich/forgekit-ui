import { existsSync, readFileSync } from "node:fs"
import http from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createServer as createViteServer } from "vite"
import { createAdoptApiHandler } from "./scripts/adopt/worker-server.ts"

const PORT = Number.parseInt(process.env.PORT ?? "3000", 10)
const isProd = process.env.NODE_ENV === "production"
const rootDir = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(rootDir, "dist")

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
}

function serveStaticDist(req: http.IncomingMessage, res: http.ServerResponse): void {
  const reqPath = (req.url ?? "/").split("?")[0]
  const cleanRel = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "")
  const candidate = path.resolve(distDir, cleanRel)
  const target =
    candidate.startsWith(distDir) && existsSync(candidate) && !candidate.endsWith(path.sep)
      ? candidate
      : path.join(distDir, "index.html")

  const ext = path.extname(target).toLowerCase()
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream" })
  res.end(readFileSync(target))
}

async function startServer(): Promise<void> {
  const handleAdoptApi = createAdoptApiHandler({ pkgRoot: rootDir })

  if (isProd) {
    const server = http.createServer((req, res) => {
      void (async () => {
        const handled = await handleAdoptApi(req, res)
        if (!handled) {
          serveStaticDist(req, res)
        }
      })()
    })
    server.listen(PORT, "0.0.0.0", () => {
      console.log(`ForgeKit UI server listening on http://0.0.0.0:${PORT}`)
    })
    return
  }

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa"
  })

  const server = http.createServer((req, res) => {
    void (async () => {
      const handled = await handleAdoptApi(req, res)
      if (!handled) {
        vite.middlewares(req, res)
      }
    })()
  })

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`ForgeKit UI dev server listening on http://0.0.0.0:${PORT}`)
  })
}

startServer().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})
