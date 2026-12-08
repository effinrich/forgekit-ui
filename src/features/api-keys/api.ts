const REQUEST_PATH = "/api/v1/keys/request"
const CLAIM_PATH = "/api/v1/keys/claim"

const claimRequests = new Map<string, Promise<string>>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function failureMessage(response: Response, body: unknown): string {
  if (isRecord(body)) {
    if (typeof body.error === "string" && body.error.trim()) {
      return body.error
    }
    if (typeof body.message === "string" && body.message.trim()) {
      return body.message
    }
  }
  return `Request failed (${response.status})`
}

async function readBody(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function readKey(body: unknown): string | null {
  if (!isRecord(body)) {
    return null
  }
  if (typeof body.key === "string" && body.key.trim()) {
    return body.key
  }
  if (typeof body.apiKey === "string" && body.apiKey.trim()) {
    return body.apiKey
  }
  return null
}

export function readClaimToken(location: { search: string; hash: string }): string | null {
  const fromSearch = new URLSearchParams(location.search).get("token")
  if (fromSearch) {
    return fromSearch
  }
  const queryStart = location.hash.indexOf("?")
  if (queryStart === -1) {
    return null
  }
  return new URLSearchParams(location.hash.slice(queryStart + 1)).get("token")
}

export function locationWithoutClaimToken(href: string): string {
  const url = new URL(href)
  url.searchParams.delete("token")
  const queryStart = url.hash.indexOf("?")
  if (queryStart !== -1) {
    const hashPath = url.hash.slice(0, queryStart)
    const params = new URLSearchParams(url.hash.slice(queryStart + 1))
    params.delete("token")
    const rest = params.toString()
    url.hash = rest ? `${hashPath}?${rest}` : hashPath
  }
  return `${url.pathname}${url.search}${url.hash}`
}

export async function requestApiKey(email: string): Promise<void> {
  let response: Response
  try {
    response = await fetch(REQUEST_PATH, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email }),
    })
  } catch {
    throw new Error("The key service did not respond. Try again in a moment.")
  }
  if (!response.ok) {
    throw new Error(failureMessage(response, await readBody(response)))
  }
}

async function claimApiKeyOnce(token: string): Promise<string> {
  let response: Response
  try {
    response = await fetch(`${CLAIM_PATH}?token=${encodeURIComponent(token)}`, {
      headers: { Accept: "application/json" },
    })
  } catch {
    throw new Error("The key service did not respond. Try again in a moment.")
  }
  const body = await readBody(response)
  if (!response.ok) {
    throw new Error(failureMessage(response, body))
  }
  const key = readKey(body)
  if (!key) {
    throw new Error("The claim response did not include a key.")
  }
  return key
}

export function claimApiKey(token: string, refresh = false): Promise<string> {
  if (refresh) {
    claimRequests.delete(token)
  }
  const existing = claimRequests.get(token)
  if (existing) {
    return existing
  }
  const pending = claimApiKeyOnce(token)
  claimRequests.set(token, pending)
  pending.catch(() => {
    if (claimRequests.get(token) === pending) {
      claimRequests.delete(token)
    }
  })
  return pending
}
