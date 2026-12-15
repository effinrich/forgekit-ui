import { violation } from "./utils.mjs"

// The gate machinery itself. Editing any of these can turn a fail into a pass without fixing code.
// First-time install (status "added") is allowed; modify / delete / rename still fail.
const MACHINERY = [
  "scripts/verify-gates.mjs",
  "scripts/check-gate-loosening.mjs",
  "scripts/guard-gates-file.mjs",
  "scripts/guard-gate-approval-label.mjs",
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

// An added gate that swallows failures (`|| true`, `|| :`, `;`, `|`, bare `true`) can hide a real check.
// `&&` is not an escape: `a && b` fails when either side fails, so it cannot swallow a failure.
const SUSPICIOUS_GATE_RE = /(?:\|\|\s*(?:true|:)\s*$|;|\|(?!\|)|\btrue\b)/

export function checkHarness(change) {
  const path = norm(change.path)
  const oldPath = norm(change.oldPath)
  const touched = MACHINERY.find((file) => path === file || oldPath === file)
  if (touched) {
    const status = change.status ?? "changed"
    // Installing the harness adds these files; that is not loosening.
    if (status === "added") return []
    return [violation(change.path, 1, `gate machinery ${touched} ${status}`)]
  }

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
