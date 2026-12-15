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
  const newGates = new Set(gatesOf(change.newContent))
  return gatesOf(change.oldContent)
    .filter((gate) => !newGates.has(gate))
    .map((gate) => violation(change.path, 1, `harness gate removed or changed: ${gate}`))
}
