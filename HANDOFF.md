# Project Handoff: forgekit-ui

**Prepared by:** Rich Tillman (sole developer / Owner–Lead)  
**Date:** December 15, 2026  
**Reason for handoff:** **Not** a transfer of ownership or org reorg. Rich remains the only human owner and committer. This document is **agent/session ramp-up** so a new Cursor/Claude session—or an Alignerr reviewer monitoring paid AI-eval sessions—can work on the repo without Rich re-explaining context. Alignerr records sessions for model improvement; per the Alignerr coding-assistant role, **Rich keeps code ownership** and must not paste secrets into monitored sessions.

## Content Quality

| Category | Items Found | Included | Reason for Filtering |
|----------|-------------|----------|----------------------|
| Documents | Repo markdown (`README`, `HARNESS.md`, `CHANGELOG`, workflows) + session brief | 6 core refs | No Glean/wiki/meeting corpus for this solo OSS project |
| People | 1 owner + Alignerr (process) | 2 | No enterprise stakeholders or PMs |
| Open Items | Session notes + repo gaps | 3 | LinkedIn profile work and Open With/shunt hooks are **out of repo** |

**Evidence scope:** Verified against repo files and git state on `spotify` (December 15, 2026). No internal meeting transcripts or Slack.

---

## Executive Summary

**forgekit-ui** (v0.2.1, MIT) is a beta React 19 component kit: **Ark UI v5**, **Panda CSS v2**, **85 components** + **10 Page Blocks**, dual semantic themes, CLI/registry/MCP tooling, and a Vite docs app. Live docs: [ui.forgekit.cloud](https://ui.forgekit.cloud). Published as `forgekit-ui` on npm.

**Why this handoff exists:** Rich is the sole developer. Alignerr will observe his AI-assisted coding sessions. Future agents and reviewers should treat this file plus `HARNESS.md` and `README.md` as the canonical ramp, not as instructions from a departing human lead.

**Current source of truth:** Git branch **`spotify`** was **6 commits ahead of `main`** as of December 15, 2026 (harness, browser tests in CI, gate updates; check the current count with `git rev-list --count main..HEAD`). Work from `spotify` until merged.

**Highest-priority rule:** Do **not** weaken harness gates (`|| true`, dropping `tsc` or `test:browser`, loosening oxlint/tsconfig). CI runs a **gate-loosening detector**; intentional gate edits need the **`gate-change-approved`** PR label. Never apply `scripts/gate-loosening/fixtures/fail-*.diff`—those are negative tests.

**Typical success path:** `npm install` → `npm run panda:css` → edit in `src/shared/ui/` or `src/features/` → `node scripts/verify-gates.mjs` (after `npx playwright install chromium` once) → PR from `spotify` toward `main`.

---

## Project Overview

### What This Project Is

- **npm package + docs app:** Library surface in `src/lib/` → `dist-lib/`; interactive studio/docs in `src/app/` + `src/features/` (hash routing).
- **Primitives:** `src/shared/ui/` (components + co-located `*.stories.tsx`).
- **Page blocks:** `src/shared/blocks/` + `block-registry.ts`.
- **Design tokens & preset:** `src/preset/`, `panda.config.ts`, export via `forgekit-ui/preset`.
- **Agent artifacts:** `public/registry.json`, `llms.txt`, `SKILL.md`; generator `npm run generate:ai`; MCP `npm run mcp`.
- **Nx plugin:** `packages/nx-forgekit-ui/` with `test:monorepo` / `test:nx-e2e`.

### Why It Exists

Ark UI v5 on Panda CSS v2 with an owned preset, zero inline styles, prop-driven APIs, and first-class AI/MCP/registry docs—documented in README as a response to the Park UI / Panda v2 gap.

### Current Status

| Attribute | Value |
|-----------|-------|
| **Phase** | Beta (public npm + live docs) |
| **Health** | **Green** — gates defined; browser tests on `spotify`/CI |
| **% Complete** | Ongoing OSS; no fixed “done” date |
| **Target Date** | N/A (maintainership, not a launch milestone) |
| **Version** | 0.2.1 (`package.json`) |

---

## People & Relationships (Vetted)

### Key Contacts

| Person | Role | Relationship | How to Engage | Why Critical |
|--------|------|--------------|---------------|--------------|
| **Rich Tillman** | Sole developer, repo owner | **Owner** | GitHub issues/PRs on [effinrich/forgekit-ui](https://github.com/effinrich/forgekit-ui); same machine for local dev | Only human with full product intent and merge authority |
| **Alignerr** | AI-eval monitor | **Process** (not code owner) | Rich participates per Alignerr onboarding; reviewers read session transcripts | Sessions are recorded for model improvement; **do not expose secrets** in monitored work |

### Stakeholders to Keep Updated

- **Open-source users** — via GitHub Issues and [community board](https://ui.forgekit.cloud/#/community) when behavior or APIs change materially.

### Not Included

| Entity | Reason |
|--------|--------|
| Enterprise PMs / legal / Glean owners | Solo OSS; none identified |
| LinkedIn profile project | Parked elsewhere; not this repo |

---

## Essential Knowledge

### The #1 Thing to Know

**Protect the harness gates.** Run `node scripts/verify-gates.mjs` before claiming done. Gates (from `harness.config.json`): `npm run lint`, `npx tsc --noEmit`, `npm run test:browser`. Do not weaken CI/lint/tsconfig/test config without the `gate-change-approved` label and explicit human intent.

### Key Decisions Made (that still matter)

| Decision | When | Why | Implications |
|----------|------|-----|--------------|
| Storybook `play` + Vitest browser as primary behavioral tests | On `spotify` (2025–2026) | No classic `*.test.ts` under `src/` | Add/change stories with `play` functions; run `test:browser` |
| Harness loop documented in `HARNESS.md` | On `spotify` | Agent implement/QA discipline | Architect → implementer → QA; outputs under `_workspace/` |
| `spotify` branch carries harness + gate work | Dec 2026 | Ahead of `main` | Merge or branch from `spotify` until integrated |
| Beta posture | Ongoing | Public feedback before “stable” | Breaking changes should be noted in CHANGELOG |

### Risks & Gotchas

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Accidental gate loosening | M | H | Run verify-gates; never apply `fail-*.diff` fixtures; use label if intentional |
| Missing Playwright browsers locally | H | M | `npx playwright install chromium` before first `test:browser` |
| Panda CSS not generated | M | H | Always `npm run panda:css` (and codegen when changing preset) before dev/build |
| No root `AGENTS.md` | — | M | Rules split: `HARNESS.md`, `.claude/agents/`, `.agents/skills/agent-harness/`, root `SKILL.md` and `public/SKILL.md` for consumers |
| `.env.local` gitignored | — | M | API keys for local Vercel/API features stay local; never commit or paste into Alignerr sessions |
| Storybook 11 beta | — | L | Pin upgrades carefully; watch `test:browser` after Storybook bumps |
| Editing wrong repo for “Open With” / shunt | — | M | Claude/Cursor hook fixes live **outside** forgekit-ui |

### What's Not Documented

- Alignerr **project approval** timing—Rich waits before starting monitored sessions (per session tribal knowledge).
- Exact Vercel env for production API keys—use dashboard + local `.env.local` only.
- Full merge plan for `spotify` → `main` (owner decision when gates are green on CI).

---

## Documentation Guide (Vetted)

### Must-Read Docs (in order)

1. **`README.md`** — install, quick start, scripts, architecture pointers (~15 min).
2. **`HARNESS.md`** — loop, gates, surfaces, contracts (~10 min).
3. **`harness.config.json`** + **`scripts/verify-gates.mjs`** — what “pass” means (~5 min).
4. **`.github/workflows/gates.yml`** and **`gate-loosening.yml`** — CI truth (~5 min).
5. **`CHANGELOG.md`** — recent API/release notes (~5 min skim).
6. **`public/SKILL.md`** / **`public/llms.txt`** — external agent consumption of the kit.

### Reference When Needed

- **`src/shared/catalog/component-registry.ts`** / **`src/shared/blocks/block-registry.ts`** — IDs and metadata contracts.
- **`src/shared/routing/docs-route.ts`** — hash routes for docs app.
- **`scripts/validate-architecture.mjs`** — feature folder layout (`npm run validate:arch`).
- **`vercel.json`**, **`api/v1/`**, **`forgekit_api/`** — hosted API (not required for component-only work).

### Skipped Documents

| Doc | Reason |
|-----|--------|
| Glean / internal wikis | Not used for this repo |
| Meeting notes | None collected |

### Where Things Live

| Resource | Location | Access Needed |
|----------|----------|---------------|
| Source | GitHub `effinrich/forgekit-ui` (branch `spotify` until merged) | GitHub write for Rich; fork/PR for others |
| Live docs | https://ui.forgekit.cloud | Public |
| Storybook (local) | Run `npm run storybook` (http://localhost:6006); no deployed Storybook URL is served by this repo's `vercel.json` | Local, or a manual external deploy if one exists |
| npm | `forgekit-ui` | npm publish token (owner) |
| CI | GitHub Actions under `.github/workflows/` | Repo secrets in GitHub |

---

## Open Items (Vetted)

### Immediate (Next 2 Weeks)

| Item | Status | What To Do | Notes |
|------|--------|------------|-------|
| Merge `spotify` → `main` when CI green | Open | Owner merges after review | Harness not on `main` yet |
| Alignerr monitored sessions | Blocked on approval | Rich waits for project OK | Keep secrets out of sessions |
| Optional root `AGENTS.md` | Gap | Add pointer to `HARNESS.md` if desired | Not blocking |

### Pending Decisions

| Decision | Options | Who Decides |
|----------|---------|-------------|
| `spotify` merge timing | Merge now vs. more gate hardening | Rich |
| Storybook 11 stabilization | Stay beta vs. pin/downgrade | Rich |

### Blockers

| Blocker | Impact | Who Can Unblock |
|---------|--------|-----------------|
| Alignerr project approval | Monitored paid sessions | Alignerr + Rich |

### Out of Scope (this repo)

- LinkedIn profile work (parked).
- Open With / shunt behavior (Cursor/Claude hooks elsewhere).

---

## Operations

### Local Run

```bash
npm install
npm run panda:css
npm run dev          # docs app http://localhost:3000
npm run storybook    # http://localhost:6006
```

First time browser tests:

```bash
npx playwright install chromium
node scripts/verify-gates.mjs
```

### Recurring Tasks

| Task | Frequency | How |
|------|-----------|-----|
| Verify gates before PR | Per change | `node scripts/verify-gates.mjs` |
| Regenerate AI artifacts after registry changes | As needed | `npm run generate:ai` |
| Token export / lock | As needed | `npm run tokens:export`, `tokens:diff`, `tokens:lock` |
| Library publish | Release-driven | `npm run build:lib`, `prepublishOnly` |

### Tests

| Command | Purpose |
|---------|---------|
| `npm run test:browser` | **Primary** — Storybook `play` via Vitest browser (Chromium) |
| `npm run test:monorepo` | Nx generator e2e |
| `npm run test:nx-e2e` | Nx CLI e2e |
| CI `ci.yml` | Broader matrix including `build:lib`, Nx E2E |

There are **no** classic `*.test.ts` files under `src/`; behavior lives in stories.

### Harness Agent Loop (optional multi-step work)

1. `harness-architect` → `_workspace/01_architect_scope.md`  
2. `harness-implementer` → product edits + `_workspace/02_implementer_notes.md`  
3. `harness-qa` → `_workspace/03_qa_report.md` + gate run  

Definitions: `.claude/agents/`. One-shot questions can skip the loop.

### Meetings to Attend

None for this OSS project.

### Access & Permissions Needed

- [ ] GitHub repo (collaborator or fork) — Rich owner  
- [ ] npm publish — Rich only  
- [ ] Vercel project — Rich / deploy keys in GitHub  
- [ ] Local `.env.local` — Rich only; **not** for monitored session paste  

---

## First Session Ramp-Up (agents & reviewers)

Use this instead of a “first 30 days” enterprise plan.

### Session 1: Orient (~30–60 min)

- [ ] Read this file, `README.md`, `HARNESS.md`.
- [ ] Confirm branch: `git checkout spotify` (or merge base from `main` if already merged).
- [ ] `npm install && npm run panda:css`.
- [ ] Skim `src/shared/catalog/component-registry.ts` and one feature folder under `src/features/`.

### Session 2: Safe change

- [ ] Make a small docs or story fix in scope.
- [ ] `npx playwright install chromium` (if needed).
- [ ] `node scripts/verify-gates.mjs` — must pass.
- [ ] Do not modify gate scripts or workflows without explicit approval + label.

### Session 3+: Feature work

- [ ] Follow contracts table in `HARNESS.md` when touching producers/consumers.
- [ ] Update stories/`play` when behavior changes.
- [ ] Run `npm run validate:arch` if adding features under `src/features/`.

---

## Questions?

**Rich Tillman** remains sole owner and primary contact for product and merge decisions.  
For **Alignerr** session policy and approval status, Rich is the source of truth—not this repo.

When in doubt: **run the gates, don’t loosen them, don’t leak secrets into monitored sessions.**