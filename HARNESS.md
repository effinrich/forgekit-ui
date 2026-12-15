# Harness

Project rules live in `AGENTS.md` (when present; agent rules also under `.cursor/rules/`). This file is the loop, the gate, the surfaces, and the contracts agents read.

## Loop

`harness-architect` → `harness-implementer` → `harness-qa`

Agent definitions: `.claude/agents/`. A one-file question skips the loop.

1. Architect writes `_workspace/01_architect_scope.md` (surfaces, files, acceptance). No product edits.
2. Implementer changes only those files and writes `_workspace/02_implementer_notes.md`.
3. QA compares producers and consumers, then runs the gate. Report: `_workspace/03_qa_report.md`.
4. A failed gate goes back to the implementer once, then QA again. Stop after that and report the fail.

## Gates

`node scripts/verify-gates.mjs`

Runs every command in `harness.config.json` `gates` and writes `_workspace/gates.json`. The gates pass only when that file says `pass`. Do not write the file by hand; a hook blocks it, and CI (`.github/workflows/gates.yml`) re-runs the gates and is the real verdict.

Configured gates:

1. `npm run lint` — Oxlint (`--deny-warnings`) and `tsc --noEmit`
2. `npx tsc --noEmit` — explicit typecheck (defense in depth if the lint script changes)
3. `npm run test:browser` — Storybook `play` tests via Vitest browser mode (headless Chromium; install browsers locally with `npx playwright install chromium` before first run)

CI: `.github/workflows/gate-loosening.yml` fails a PR that weakens lint (oxlint, ESLint), tsconfig, test or coverage settings, or that modifies/deletes gate machinery. First-time install of those files is allowed. Intentional weakenings need the human-only `gate-change-approved` label (repo owner applies it in the GitHub UI — agents must never add or remove it; a PreToolUse hook blocks the easy shell paths).

## Surfaces

- docs app (Vite): `src/main.tsx`, `src/app/` — hash-routed ForgeKit studio/docs shell
- feature views (feature-sliced): `src/features/` — one folder per docs area (`catalog/`, `component-doc/`, `blocks/`, `tokens/`, `theme-builder/`, `api-keys/`, `community/`, …)
- published npm package: `src/lib/` → `dist-lib/` — `index` (components), `blocks`, `preset`; wired by `vite.lib.config.ts` and `package.json` `exports`
- UI primitives: `src/shared/ui/` — Ark UI + Panda recipes; co-located `*.stories.tsx`
- page blocks: `src/shared/blocks/` — prop-driven blocks + `block-registry.ts`
- catalogs & types: `src/shared/catalog/`, `src/shared/types/`, `src/shared/routing/`, `src/shared/ai/`
- Panda CSS & themes: `src/preset/`, `panda.config.ts`, `panda.lib.config.ts`, `src/styles/`, generated `styled-system/`
- public agent artifacts: `public/` — `registry.json`, `block-sources.json`, `kit-sources.json`, `tokens.*`, `llms*.txt`, `SKILL.md`
- artifact & token scripts: `scripts/generate-ai-artifacts.ts`, `scripts/export-tokens.ts`, `scripts/diff-tokens.ts`
- Storybook & browser tests: `.storybook/`, `src/**/*.stories.tsx`, `scripts/sync-stories.ts` (`npm run test:browser`)
- CLI & Turbo/Nx generators: `bin/`, `generators/`, `generators.json`
- MCP server: `scripts/mcp-server.ts` (`npm run mcp`)
- Nx plugin package: `packages/nx-forgekit-ui/` (`npm run test:monorepo`, `test:nx-e2e`)
- keyed HTTP API (Vercel): `api/v1/`, `forgekit_api/`, `vercel.json`
- architecture guard: `scripts/validate-architecture.mjs` (`npm run validate:arch`) on `src/features/`
- harness loop & gate: `.claude/agents/`, `_workspace/`, `harness.config.json`, `scripts/verify-gates.mjs`, `.github/workflows/gates.yml` & `gate-loosening.yml`
- full CI (beyond harness gate): `.github/workflows/ci.yml` — `build:lib`, Nx E2E matrix

## Contracts

| Contract | Producer | Consumer |
| --- | --- | --- |
| Component catalog IDs & metadata | `src/shared/catalog/component-registry.ts` | `src/shared/ui/index.ts` → `src/lib/index.ts`; `src/app/app.tsx`; `src/features/catalog/` & `component-doc/`; `src/shared/routing/docs-route.ts`; `scripts/generate-ai-artifacts.ts` → `public/registry.json`; `forgekit_api/catalog.py`; `scripts/mcp-server.ts` |
| Block catalog IDs & metadata | `src/shared/blocks/block-registry.ts` | `src/shared/blocks/index.tsx` → `src/lib/blocks.ts`; `src/features/blocks/`; `src/app/app.tsx`; `scripts/generate-ai-artifacts.ts` → `public/registry.json` & `public/block-sources.json`; `forgekit_api/catalog.py` |
| Docs hash routes | `src/shared/routing/docs-route.ts` (`parseDocsHash`, `serializeDocsRoute`, `resolveLocationRoute`) | `src/app/hooks.ts`, `src/app/app.tsx`, feature `*-view` components, `src/app/consts.ts` |
| Component source preview | `src/shared/ui/<id>/<id>.tsx` | `src/shared/catalog/component-source-loader.ts` → `src/features/component-doc/hooks.ts` & `component-doc-view` |
| Block source preview | `src/shared/blocks/<id>/<id>.tsx` | `src/shared/blocks/block-source-loader.ts` → `src/features/blocks/blocks-view` |
| AI / MCP static artifacts | `scripts/generate-ai-artifacts.ts` (reads registries + sources) | `public/registry.json`, `public/llms.txt`, `public/llms-full.txt`, `public/SKILL.md`, `public/kit-sources.json`, `src/shared/ai/generated-artifacts.ts` |
| Semantic tokens publish | `scripts/export-tokens.ts`, `scripts/diff-tokens.ts` | `public/tokens.dtcg.json`, `public/tokens.css`, `public/tokens-diff.json`, `tokens.lock.json`; token views in `src/features/tokens/` |
| Panda preset export | `src/preset/create-preset.ts` | `panda.config.ts`, `panda.lib.config.ts`, `src/lib/preset.ts`, `dist-lib/preset.js`, `package.json` export `./preset` |
| Library build surface | `src/lib/*.ts`, `src/shared/ui/`, `src/shared/blocks/` | `vite.lib.config.ts`, `scripts/build-lib-types.mjs`, `dist-lib/`, `package.json` `files` / `exports` |
| API key mint UI | `api/v1/keys/*.py`, `forgekit_api/keys.py` | `src/features/api-keys/api.ts` → `api-keys-view`; paths `/api/v1/keys/request`, `/api/v1/keys/claim` |
| Catalog HTTP API | `public/registry.json` (generated) | `forgekit_api/catalog.py` → `api/v1/components*.py`, `blocks*.py`, `tokens.py`; OpenAPI `api/v1/openapi.py`; docs UI `src/features/api-docs/` |
| Snippet validation | `forgekit_api/validate.py` | `api/v1/validate.py`; MCP validate tool in `scripts/mcp-server.ts` |
| Community suggestions | GitHub Issues API (`src/features/community/consts.ts`) | `src/features/community/api.ts` → `community-view` |
| Feature-folder layout | `scripts/validate-architecture.mjs` | every `src/features/<feature>/` tree (kebab-case folders, `types.ts` / `hooks.ts` / `api.ts` siblings) |
| Story ↔ component | each `src/shared/ui/*/*.stories.tsx` (and feature `*.stories.tsx`) | `.storybook/main.ts`, Vitest project `npm run test:browser`, optional `scripts/sync-stories.ts` |
| Nx/Turbo scaffolds | `generators/`, `bin/forgekit.mjs` | `packages/nx-forgekit-ui/src/generators/`; e2e `packages/nx-forgekit-ui/test/` |
| Harness gate commands | `harness.config.json` `gates` | `scripts/verify-gates.mjs` → `_workspace/gates.json`; CI `.github/workflows/gates.yml` |

## Out

- A second loop. This file is the loop; `verify-gates.mjs` is the gate.
- Review writeups outside `_workspace/`. Evidence is the scope, the notes, the QA report, and `gates.json`.
