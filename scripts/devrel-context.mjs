#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();

function parseArgs(argv) {
  const args = {
    since: null,
    limit: 15,
    format: "markdown",
    pushTypefully: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === "--since" && argv[i + 1]) {
      args.since = argv[i + 1];
      i += 1;
    } else if (flag === "--limit" && argv[i + 1]) {
      const parsed = Number.parseInt(argv[i + 1], 10);
      if (Number.isFinite(parsed) && parsed > 0) args.limit = parsed;
      i += 1;
    } else if (flag === "--json") {
      args.format = "json";
    } else if (flag === "--push-typefully" && argv[i + 1]) {
      args.pushTypefully = argv[i + 1];
      i += 1;
    }
  }

  return args;
}

function runGit(gitArgs) {
  try {
    return execFileSync("git", gitArgs, {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function readJsonSafe(relPath) {
  try {
    return JSON.parse(readFileSync(path.resolve(repoRoot, relPath), "utf8"));
  } catch {
    return null;
  }
}

function collectContext({ since, limit }) {
  const pkg = readJsonSafe("package.json") ?? {};
  const registry = readJsonSafe("public/registry.json");

  const latestTag = since || runGit(["describe", "--tags", "--abbrev=0"]) || null;
  const logRange = latestTag ? `${latestTag}..HEAD` : null;
  const logArgs = ["log", `--max-count=${limit}`, "--pretty=format:%h|%ad|%s", "--date=short"];
  if (logRange) logArgs.splice(1, 0, logRange);

  const rawCommits = runGit(logArgs);
  const commits = rawCommits
    ? rawCommits
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const [hash = "", date = "", ...rest] = line.split("|");
          return { hash, date, subject: rest.join("|") };
        })
    : [];

  const diffStat = logRange
    ? runGit(["diff", "--shortstat", logRange])
    : runGit(["status", "--short"]);

  const components = Array.isArray(registry?.components) ? registry.components : [];
  const blocks = Array.isArray(registry?.blocks) ? registry.blocks : [];

  const categoryCounts = components.reduce((acc, item) => {
    const key = typeof item?.category === "string" ? item.category : "other";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return {
    packageName: pkg.name ?? "forgekit-ui",
    version: pkg.version ?? "0.0.0",
    homepage: pkg.homepage ?? "https://ui.forgekit.cloud",
    docsUrl: "https://ui.forgekit.cloud",
    portfolioUrl: "https://richtillman.xyz",
    npmUrl: `https://www.npmjs.com/package/${pkg.name ?? "forgekit-ui"}`,
    repoUrl: "https://github.com/effinrich/forgekit-ui",
    latestTag,
    counts: {
      components: components.length,
      blocks: blocks.length,
      categories: categoryCounts,
    },
    recentComponents: components.slice(-5).map((item) => item.name),
    recentBlocks: blocks.slice(-3).map((item) => item.name),
    commits,
    diffSummary: diffStat || "Working tree clean / no tag diff available",
  };
}

function formatMarkdown(ctx) {
  const lines = [
    `# DevRel Context Brief — ${ctx.packageName}@${ctx.version}`,
    "",
    `- **npm:** ${ctx.npmUrl}`,
    `- **GitHub:** ${ctx.repoUrl}`,
    `- **Components:** ${ctx.counts.components} (${Object.entries(ctx.counts.categories)
      .map(([k, v]) => `${v} ${k}`)
      .join(", ")})`,
    `- **Open-code Page Blocks:** ${ctx.counts.blocks}`,
    `- **Since Tag:** ${ctx.latestTag ?? "(no git tags yet)"}`,
    `- **Diff Summary:** ${ctx.diffSummary}`,
    "",
    "## Recent Commits",
  ];

  if (ctx.commits.length === 0) {
    lines.push("- (No git commits found in current range)");
  } else {
    for (const commit of ctx.commits) {
      lines.push(`- \`${commit.hash}\` (${commit.date}) ${commit.subject}`);
    }
  }

  lines.push(
    "",
    "## Quick Links for First Comment",
    `- Docs: ${ctx.docsUrl}`,
    `- Storybook: ${ctx.docsUrl}/storybook/`,
    `- Suggestion Board: ${ctx.docsUrl}/#/community`,
    `- npm: ${ctx.npmUrl}`,
    `- GitHub: ${ctx.repoUrl}`,
    `- Portfolio: ${ctx.portfolioUrl}`,
  );

  return lines.join("\n");
}

async function pushTypefullyDraft(filePath) {
  const apiKey = process.env.TYPEFULLY_API_KEY?.trim();
  if (!apiKey) {
    console.error(
      "TYPEFULLY_API_KEY is not set. Add it to your local .env (never commit secrets) and retry.",
    );
    process.exit(1);
  }

  const content = readFileSync(path.resolve(repoRoot, filePath), "utf8").trim();
  if (!content) {
    console.error(`Draft file is empty: ${filePath}`);
    process.exit(1);
  }

  const response = await fetch("https://api.typefully.com/v1/drafts/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      content,
      threadify: false,
      auto_retweet_enabled: false,
      auto_plug_enabled: false,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error(`Typefully API error (${response.status}): ${errText}`);
    process.exit(1);
  }

  const created = await response.json();
  console.log(`Queued draft (NOT published) in Typefully: ${JSON.stringify(created)}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.pushTypefully) {
    await pushTypefullyDraft(args.pushTypefully);
    return;
  }

  const ctx = collectContext(args);
  if (args.format === "json") {
    console.log(JSON.stringify(ctx, null, 2));
  } else {
    console.log(formatMarkdown(ctx));
  }
}

await main();
