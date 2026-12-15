// Claude Code PreToolUse hook: agents must never flip gate-change-approved.
// Humans apply that label in the GitHub UI when a gate change is intentional.
// String-matching only — CI still enforces real gate commands; this blocks the easy path.
import { readFileSync } from "node:fs"

import { APPROVAL_LABEL } from "./gate-loosening/consts.mjs"

const SHELL_TOOLS = new Set(["Bash", "Shell"])

function blocksLabelFlip(command) {
  if (!command.includes(APPROVAL_LABEL)) return false
  return /--add-label\b|--remove-label\b|\/labels\b|\blabels\[\]|-f\s+name=|-X\s+(POST|PUT|PATCH|DELETE)\b/i.test(
    command,
  )
}

export function blockReason({ tool_name: tool, tool_input: input = {} }) {
  if (!SHELL_TOOLS.has(tool)) return null
  const command = String(input.command ?? "")
  if (!blocksLabelFlip(command)) return null
  return `${APPROVAL_LABEL} is human-only. Do not add, remove, or change that label. Ask the repo owner to apply it in the GitHub UI if a gate change is intentional.`
}

function selfCheck() {
  const cases = [
    [{ tool_name: "Bash", tool_input: { command: "gh pr edit 14 --add-label gate-change-approved" } }, true],
    [{ tool_name: "Shell", tool_input: { command: "gh pr edit 14 --remove-label gate-change-approved" } }, true],
    [
      {
        tool_name: "Bash",
        tool_input: { command: "gh api repos/o/r/issues/1/labels -f name=gate-change-approved" },
      },
      true,
    ],
    [{ tool_name: "Bash", tool_input: { command: "gh pr view 14 --json labels" } }, false],
    [{ tool_name: "Bash", tool_input: { command: "gh pr edit 14 --add-label documentation" } }, false],
    [{ tool_name: "Bash", tool_input: { command: "rg gate-change-approved HARNESS.md" } }, false],
    [{ tool_name: "Write", tool_input: { file_path: "src/app.ts" } }, false],
  ]
  for (const [event, blocked] of cases) {
    if (Boolean(blockReason(event)) !== blocked) throw new Error(`wrong verdict for ${JSON.stringify(event)}`)
  }
  console.log("self-check ok")
}

if (process.argv.includes("--self-check")) {
  selfCheck()
  process.exit(0)
}

let event
try {
  event = JSON.parse(readFileSync(0, "utf8"))
} catch {
  process.exit(0)
}
const reason = blockReason(event)
if (reason) {
  console.error(reason)
  process.exit(2)
}
