import { INLINE_RE } from "./consts.mjs"
import { isFixturePath, violation } from "./utils.mjs"

export function checkInline(change) {
  if (isFixturePath(change.path)) return []
  const found = []
  for (const { line, text } of change.addedLines ?? []) {
    const match = text.match(INLINE_RE)
    if (!match) continue
    found.push(violation(change.path, line, `inline disable added (${match[1]})`))
  }
  return found
}
