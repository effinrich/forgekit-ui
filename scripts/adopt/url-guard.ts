import dns from "node:dns/promises"
import net from "node:net"

export type UrlGuardErrorCode =
  | "INVALID_URL"
  | "DISALLOWED_SCHEME"
  | "PRIVATE_HOST"
  | "DNS_RESOLUTION_FAILED"
  | "PRIVATE_IP_RESOLVED"

export class UrlGuardError extends Error {
  readonly code: UrlGuardErrorCode

  constructor(code: UrlGuardErrorCode, message: string) {
    super(message)
    this.name = "UrlGuardError"
    this.code = code
  }
}

export interface LookupAddress {
  address: string
  family: number
}

export type DnsLookupFn = (hostname: string) => Promise<LookupAddress[]>

export interface UrlGuardOptions {
  allowLocal?: boolean
  lookup?: DnsLookupFn
}

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata.google.internal",
  "metadata.goog",
  "metadata"
])

function parseIpv4Octets(ip: string): [number, number, number, number] | null {
  const parts = ip.split(".")
  if (parts.length !== 4) return null
  const octets = parts.map((p) => Number.parseInt(p, 10))
  if (octets.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return null
  }
  return [octets[0], octets[1], octets[2], octets[3]]
}

export function isPrivateOrReservedIpv4(ip: string): boolean {
  const octets = parseIpv4Octets(ip)
  if (!octets) return true
  const [a, b, c] = octets

  // 0.0.0.0/8 (unspecified / "this network")
  if (a === 0) return true
  // 10.0.0.0/8 (RFC1918)
  if (a === 10) return true
  // 100.64.0.0/10 (CGNAT / RFC6598)
  if (a === 100 && b >= 64 && b <= 127) return true
  // 127.0.0.0/8 (loopback)
  if (a === 127) return true
  // 169.254.0.0/16 (link-local & cloud metadata 169.254.169.254)
  if (a === 169 && b === 254) return true
  // 172.16.0.0/12 (RFC1918)
  if (a === 172 && b >= 16 && b <= 31) return true
  // 192.0.0.0/24 & 192.0.2.0/24 (IETF / TEST-NET-1)
  if (a === 192 && b === 0 && (c === 0 || c === 2)) return true
  // 192.168.0.0/16 (RFC1918)
  if (a === 192 && b === 168) return true
  // 198.18.0.0/15 (benchmark)
  if (a === 198 && (b === 18 || b === 19)) return true
  // 224.0.0.0/4 (multicast) & 240.0.0.0/4 (reserved / broadcast)
  if (a >= 224) return true

  return false
}

function expandIpv4MappedHex(tail: string): string | null {
  const parts = tail.split(":")
  if (parts.length !== 2) return null
  const hi = Number.parseInt(parts[0], 16)
  const lo = Number.parseInt(parts[1], 16)
  if (Number.isNaN(hi) || Number.isNaN(lo)) return null
  return `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`
}

export function isPrivateOrReservedIpv6(rawIp: string): boolean {
  const ip = rawIp.toLowerCase().replace(/^\[|\]$/g, "").split("%")[0]
  if (ip === "::" || ip === "::1" || ip === "0:0:0:0:0:0:0:0" || ip === "0:0:0:0:0:0:0:1") {
    return true
  }

  // IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
  if (ip.startsWith("::ffff:")) {
    const tail = ip.slice("::ffff:".length)
    if (net.isIPv4(tail)) {
      return isPrivateOrReservedIpv4(tail)
    }
    const dotted = expandIpv4MappedHex(tail)
    return dotted ? isPrivateOrReservedIpv4(dotted) : true
  }

  const firstHextet = ip.split(":")[0]
  if (!firstHextet) return false
  const val = Number.parseInt(firstHextet, 16)
  if (Number.isNaN(val)) return true

  // fc00::/7 (Unique Local Addresses)
  if ((val & 0xfe00) === 0xfc00) return true
  // fe80::/10 (Link-local)
  if ((val & 0xffc0) === 0xfe80) return true
  // ff00::/8 (Multicast)
  if ((val & 0xff00) === 0xff00) return true

  return false
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const clean = ip.replace(/^\[|\]$/g, "")
  const kind = net.isIP(clean)
  if (kind === 4) return isPrivateOrReservedIpv4(clean)
  if (kind === 6) return isPrivateOrReservedIpv6(clean)
  return true
}

function defaultLookup(hostname: string): Promise<LookupAddress[]> {
  return dns.lookup(hostname, { all: true })
}

export async function assertSafePublicUrl(
  rawUrl: string,
  options: UrlGuardOptions = {}
): Promise<URL> {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new UrlGuardError("INVALID_URL", `Invalid URL: "${rawUrl}"`)
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new UrlGuardError(
      "DISALLOWED_SCHEME",
      `Disallowed URL scheme "${parsed.protocol}". Only http: and https: are permitted.`
    )
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "")
  if (!hostname) {
    throw new UrlGuardError("INVALID_URL", `URL is missing a hostname: "${rawUrl}"`)
  }

  if (options.allowLocal) {
    return parsed
  }

  if (
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  ) {
    throw new UrlGuardError(
      "PRIVATE_HOST",
      `Blocked private or local hostname "${hostname}". Pass --allow-local for local CLI testing only.`
    )
  }

  if (net.isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new UrlGuardError(
        "PRIVATE_IP_RESOLVED",
        `Blocked private, loopback, or link-local IP address "${hostname}".`
      )
    }
    return parsed
  }

  const lookup = options.lookup ?? defaultLookup
  let addresses: LookupAddress[]
  try {
    addresses = await lookup(hostname)
  } catch (error) {
    throw new UrlGuardError(
      "DNS_RESOLUTION_FAILED",
      `Failed to resolve hostname "${hostname}": ${error instanceof Error ? error.message : String(error)}`
    )
  }

  if (addresses.length === 0) {
    throw new UrlGuardError("DNS_RESOLUTION_FAILED", `Hostname "${hostname}" resolved to no IP addresses.`)
  }

  for (const entry of addresses) {
    if (isPrivateOrReservedIp(entry.address)) {
      throw new UrlGuardError(
        "PRIVATE_IP_RESOLVED",
        `Hostname "${hostname}" resolved to blocked address "${entry.address}".`
      )
    }
  }

  return parsed
}
