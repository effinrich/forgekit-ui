import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG = join(root, "harness.config.json");

// Cap each gate so a hung Playwright/Vitest browser (piped-stdio deadlock) cannot burn the full job.
const GATE_TIMEOUT_MS = Number(process.env.GATE_TIMEOUT_MS) || 10 * 60 * 1000;

// Gates are shell strings so `npm`, `bun`, `make`, `pytest` all resolve the same way on Windows and POSIX.
export function readGates(text) {
  const gates = JSON.parse(text).gates;
  if (!Array.isArray(gates) || gates.length === 0 || !gates.every((g) => typeof g === "string" && g.trim())) {
    throw new Error('harness.config.json needs "gates": a non-empty array of command strings');
  }
  return gates;
}

// Exit codes only. An agent can still forge gates.json; re-run this script to check.
export function verdictFrom(codes, expected) {
  if (codes.length !== expected) return "fail";
  return codes.every((code) => code === 0) ? "pass" : "fail";
}

function selfCheck() {
  if (verdictFrom([0, 0, 0], 3) !== "pass") throw new Error("all zeros must pass");
  if (verdictFrom([0, 1, 0], 3) !== "fail") throw new Error("nonzero must fail");
  if (verdictFrom([0, 0], 3) !== "fail") throw new Error("short run must fail");
  if (readGates('{"gates":["npm test"]}')[0] !== "npm test") throw new Error("gates must parse");
  for (const bad of ['{"gates":[]}', '{"gates":[["npm"]]}', '{"gates":[""]}', "{}"]) {
    let threw = false;
    try {
      readGates(bad);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`must reject ${bad}`);
  }
  console.log("self-check ok");
}

if (process.argv.includes("--self-check")) {
  selfCheck();
  process.exit(0);
}

if (!existsSync(CONFIG)) {
  console.error("verify-gates: missing harness.config.json at repo root");
  process.exit(1);
}
const gates = readGates(readFileSync(CONFIG, "utf8"));

const startedAt = new Date().toISOString();
const commands = gates.map((command) => {
  console.log(`\n── gate: ${command}`);
  // Inherit stdio so Vitest Browser / Playwright do not deadlock on piped pipes held by
  // chrome-headless-shell grandchildren, and so CI shows live gate output.
  const result = spawnSync(command, {
    cwd: root,
    shell: true,
    stdio: "inherit",
    timeout: GATE_TIMEOUT_MS,
    killSignal: "SIGKILL",
  });
  const timedOut = result.error?.code === "ETIMEDOUT";
  if (timedOut) {
    console.error(`verify-gates: timed out after ${GATE_TIMEOUT_MS}ms: ${command}`);
  } else if (result.error) {
    console.error(`verify-gates: ${result.error.message}: ${command}`);
  }
  return {
    command,
    exitCode: timedOut ? 124 : (result.status ?? 1),
    ...(timedOut ? { error: `ETIMEDOUT after ${GATE_TIMEOUT_MS}ms` } : {}),
    ...(!timedOut && result.error ? { error: result.error.message } : {}),
  };
});
const report = {
  writer: "scripts/verify-gates.mjs",
  verdict: verdictFrom(
    commands.map((command) => command.exitCode),
    gates.length,
  ),
  startedAt,
  finishedAt: new Date().toISOString(),
  commands,
};
const out = join(root, "_workspace", "gates.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
console.log(`gates ${report.verdict} ${commands.map((command) => command.exitCode).join(" ")} wrote _workspace/gates.json`);
process.exitCode = report.verdict === "pass" ? 0 : 1;
