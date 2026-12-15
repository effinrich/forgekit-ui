import { violation } from "./utils.mjs"

// The gate machinery itself. Editing any of these can turn a fail into a pass without fixing code.
const MACHINERY = [
  "scripts/verify-gates.mjs",
  "scripts/check-gate-loosening.mjs",
  "scripts/guard-gates-file.mjs",
  ".github/workflows/gates.yml",
  ".github/workflows/gate-loosening.yml",
]

function norm(path) {
  return String(path ?? "").replaceAll("\\", "/")
}

function gatesOf(text) {
  try {
    const gates = JSON.parse(text || "{}").gates
    return Array.isArray(gates) ? gates : []
  } catch {
    return []
  }
}

// An added gate that swallows failures (`|| true`, `;`, `|`, `&& true`) can hide a real check.
const SUSPICIOUS_GATE_RE = /(?:\|\||&&|[;|]|\btrue\b)/

export function checkHarness(change) {
  const path = norm(change.path)
  const oldPath = norm(change.oldPath)
  const touched = MACHINERY.find((file) => path === file || oldPath === file)
  if (touched) return [violation(change.path, 1, `gate machinery ${touched} ${change.status ?? "changed"}`)]

  if (path !== "harness.config.json" && oldPath !== "harness.config.json") return []
  if (change.status === "deleted") return [violation(change.path, 1, "harness.config.json deleted")]
  const oldGates = gatesOf(change.oldContent)
  const newGates = gatesOf(change.newContent)
  const newGateSet = new Set(newGates)
  const oldGateSet = new Set(oldGates)
  const found = oldGates
    .filter((gate) => !newGateSet.has(gate))
    .map((gate) => violation(change.path, 1, `harness gate removed or changed: ${gate}`))
  for (const gate of newGates) {
    if (!oldGateSet.has(gate) && SUSPICIOUS_GATE_RE.test(gate)) {
      found.push(violation(change.path, 1, `harness gate added with shell escape: ${gate}`))
    }
  }
  return found
}
