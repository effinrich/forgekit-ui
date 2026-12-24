import { deflateRawSync, inflateRawSync } from "node:zlib"

// Precomputed standard IEEE 802.3 CRC-32 lookup table
const CRC32_TABLE = new Uint32Array(256)
for (let i = 0; i < 256; i += 1) {
  let c = i
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  }
  CRC32_TABLE[i] = c >>> 0
}

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff
  for (let i = 0; i < data.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

export function normalizeZipEntryPath(rawPath: string): string {
  if (rawPath.includes("\0")) {
    throw new Error(`Invalid ZIP entry path containing null byte: "${rawPath}"`)
  }
  const normalized = rawPath.replace(/\\/g, "/").replace(/^\/+/, "")
  if (!normalized) {
    throw new Error("ZIP entry path cannot be empty.")
  }
  const segments = normalized.split("/")
  for (const seg of segments) {
    if (!seg || seg === "." || seg === "..") {
      throw new Error(`Unsafe ZIP entry path rejected: "${rawPath}"`)
    }
  }
  return segments.join("/")
}

export interface ZipInputEntry {
  path: string
  content: string | Uint8Array
}

// Fixed deterministic DOS timestamp (1980-01-01 00:00:00) for reproducible archives
const FIXED_DOS_TIME = 0
const FIXED_DOS_DATE = (1 << 5) | 1

/**
 * Builds a deterministic standard PKZIP archive (DEFLATE level 6, sorted UTF-8 entries).
 */
export function createDeterministicZip(entries: Iterable<ZipInputEntry>): Buffer {
  const normalizedEntries = Array.from(entries, (entry) => ({
    path: normalizeZipEntryPath(entry.path),
    data:
      typeof entry.content === "string"
        ? Buffer.from(entry.content, "utf8")
        : Buffer.from(entry.content)
  })).sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))

  // Reject duplicate paths
  const seen = new Set<string>()
  for (const entry of normalizedEntries) {
    if (seen.has(entry.path)) {
      throw new Error(`Duplicate ZIP entry path: "${entry.path}"`)
    }
    seen.add(entry.path)
  }

  const localParts: Buffer[] = []
  const centralParts: Buffer[] = []
  let offset = 0

  for (const entry of normalizedEntries) {
    const nameBuf = Buffer.from(entry.path, "utf8")
    const uncompressed = entry.data
    const compressed = deflateRawSync(uncompressed, { level: 6 })
    const checksum = crc32(uncompressed)

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(0x04034b50, 0) // signature
    localHeader.writeUInt16LE(20, 4) // version needed (2.0)
    localHeader.writeUInt16LE(0x0800, 6) // UTF-8 filename flag
    localHeader.writeUInt16LE(8, 8) // compression method: DEFLATE
    localHeader.writeUInt16LE(FIXED_DOS_TIME, 10)
    localHeader.writeUInt16LE(FIXED_DOS_DATE, 12)
    localHeader.writeUInt32LE(checksum, 14)
    localHeader.writeUInt32LE(compressed.length, 18)
    localHeader.writeUInt32LE(uncompressed.length, 22)
    localHeader.writeUInt16LE(nameBuf.length, 26)
    localHeader.writeUInt16LE(0, 28) // extra field length

    localParts.push(localHeader, nameBuf, compressed)

    // Central directory file header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46)
    centralHeader.writeUInt32LE(0x02014b50, 0) // signature
    centralHeader.writeUInt16LE(20, 4) // version made by
    centralHeader.writeUInt16LE(20, 6) // version needed
    centralHeader.writeUInt16LE(0x0800, 8) // UTF-8 flag
    centralHeader.writeUInt16LE(8, 10) // DEFLATE
    centralHeader.writeUInt16LE(FIXED_DOS_TIME, 12)
    centralHeader.writeUInt16LE(FIXED_DOS_DATE, 14)
    centralHeader.writeUInt32LE(checksum, 16)
    centralHeader.writeUInt32LE(compressed.length, 20)
    centralHeader.writeUInt32LE(uncompressed.length, 24)
    centralHeader.writeUInt16LE(nameBuf.length, 28)
    centralHeader.writeUInt16LE(0, 30) // extra length
    centralHeader.writeUInt16LE(0, 32) // comment length
    centralHeader.writeUInt16LE(0, 34) // disk number
    centralHeader.writeUInt16LE(0, 36) // internal attrs
    centralHeader.writeUInt32LE(0, 38) // external attrs
    centralHeader.writeUInt32LE(offset, 42) // local header offset

    centralParts.push(centralHeader, nameBuf)
    offset += localHeader.length + nameBuf.length + compressed.length
  }

  const centralSize = centralParts.reduce((sum, buf) => sum + buf.length, 0)

  // End of central directory record (22 bytes)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(0, 4) // disk number
  eocd.writeUInt16LE(0, 6) // central dir start disk
  eocd.writeUInt16LE(normalizedEntries.length, 8)
  eocd.writeUInt16LE(normalizedEntries.length, 10)
  eocd.writeUInt32LE(centralSize, 12)
  eocd.writeUInt32LE(offset, 16)
  eocd.writeUInt16LE(0, 20) // comment length

  return Buffer.concat([...localParts, ...centralParts, eocd])
}

/**
 * Reads back all entries from a PKZIP buffer (used for archive verification in tests).
 */
export function readZipEntries(zipBuffer: Buffer): Map<string, Buffer> {
  const result = new Map<string, Buffer>()
  let cursor = 0
  while (cursor + 30 <= zipBuffer.length) {
    const sig = zipBuffer.readUInt32LE(cursor)
    if (sig !== 0x04034b50) break
    const method = zipBuffer.readUInt16LE(cursor + 8)
    const expectedCrc = zipBuffer.readUInt32LE(cursor + 14)
    const compressedSize = zipBuffer.readUInt32LE(cursor + 18)
    const nameLen = zipBuffer.readUInt16LE(cursor + 26)
    const extraLen = zipBuffer.readUInt16LE(cursor + 28)

    const nameStart = cursor + 30
    const name = zipBuffer.subarray(nameStart, nameStart + nameLen).toString("utf8")
    const dataStart = nameStart + nameLen + extraLen
    const compressed = zipBuffer.subarray(dataStart, dataStart + compressedSize)

    const data = method === 0 ? Buffer.from(compressed) : inflateRawSync(compressed)
    if (crc32(data) !== expectedCrc) {
      throw new Error(`CRC-32 mismatch for ZIP entry "${name}"`)
    }
    result.set(name, data)
    cursor = dataStart + compressedSize
  }
  return result
}
