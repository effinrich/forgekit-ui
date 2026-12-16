# Cross-Framework Component Compiler Specification & Roadmap

## Goal

Build a framework-agnostic component compiler inside ForgeKit UI (new work on top of the existing MIT-licensed Ark UI v5 + Panda CSS v2 React kit of 85 components, 10 blocks, MCP server, and local Paper export). One declarative component spec lowers through a canonical intermediate representation (IR) into deterministic React (`.tsx`), Vue 3 (`.vue`), and Svelte 5 (`.svelte`) outputs. Because Ark UI runs the same Zag.js state machines across all three targets and Panda CSS recipes are framework-agnostic, compiling from a single spec eliminates hand-maintaining three parallel component libraries.

## Core Hard Problem

Lossless lowering across three distinct component models with zero behavioral or visual drift:

- **Prop defaults and compound slot composition**: preserving exact prop defaults, polymorphic/forwarded props, and compound part APIs (`Card.Root`, `Dialog.Content`, etc.) across React, Vue 3, and Svelte 5.
- **Controlled and uncontrolled bindings**: lowering state bindings cleanly into React `value` / `onValueChange`, Vue 3 `defineModel` and scoped slots, and Svelte 5 `$bindable` props and snippets.
- **Static Panda CSS extraction and determinism**: emitting static `cva` / `sva` recipe calls with zero authored inline styles and byte-identical output across repeated builds.

## Scope & Boundaries

- **In scope**: Compiler spec schema, canonical IR, deterministic React / Vue 3 / Svelte 5 emitters, negative validation fixtures, per-target typecheckers (`tsc`, `vue-tsc`, `svelte-check`), shared Playwright Chromium ARIA and behavior contract suite, target slice of 12+ components across five archetypes, and later-phase AST token graph + DTCG/Paper round-trip + three-way design/code merge.
- **Out of scope**: React Native, cloud-dependent verification steps, or loosening any existing repo/CI gates.

## Stack

- **Existing kit stack**: TypeScript, React, Ark UI v5 (`@ark-ui/react`), Panda CSS v2 (`@pandacss/dev`), Vite 8, Storybook 11, Vitest 5 with `@vitest/browser-playwright` (Chromium), `oxlint`, `oxfmt`, Zod 4, Node.js (`tsx`), and `@modelcontextprotocol/sdk`.
- **New compiler targets and tooling**: Vue 3 (`@ark-ui/vue`, `@vitejs/plugin-vue`, `vue-tsc`), Svelte 5 (`@ark-ui/svelte`, `@sveltejs/vite-plugin-svelte`, `svelte-check`), and a shared Playwright Chromium contract test harness across mounted React, Vue 3, and Svelte 5 targets.
- **Later phase**: `oxc-parser` for the AST token graph replacing `source.includes()` in `scripts/diff-tokens.ts`, plus DTCG and local Paper export round-trip sync.
- **Local verification**: `tsc`, `vue-tsc`, `svelte-check`, `oxlint --deny-warnings`, Vitest, and Playwright Chromium running fully offline with no external cloud dependencies.

## Acceptance Criteria (`npm run compiler:verify`)

Success is `npm run compiler:verify` exiting `0` with no loosened rules:

- Generated React, Vue 3, and Svelte 5 outputs match golden reference files byte-for-byte, with zero diff on a second pass (idempotency check).
- Invalid specs fail with exact, documented error codes before any file is written to disk.
- Typechecking passes across all targets: `tsc`, `vue-tsc`, and `svelte-check`.
- One shared Playwright Chromium ARIA and behavior contract suite passes identically against mounted React, Vue 3, and Svelte 5 outputs.
- Target coverage reaches 12+ components across five archetypes (e.g., static primitive, compound layout, controlled form input, disclosure/overlay, collection/selection).

## Phased Roadmap

### Phase 1: Core Compiler Foundation & Two-Target Proof (First ~8h)

1. **Spec schema, canonical IR, and negative fixtures (tests first)**
   - Define the declarative spec schema (Zod) and canonical IR covering parts/slots, prop defaults, controlled/uncontrolled bindings, Ark primitive mappings, and Panda `cva`/`sva` recipes.
   - Add negative spec fixtures and tests verifying exact error codes and zero filesystem writes on validation failure.
2. **Deterministic React emitter (`.tsx`)**
   - Lower canonical IR to strict TypeScript React components using static Panda `cva`/`sva` classes, zero inline styles, and `value` / `onValueChange` bindings.
   - Lock golden outputs and byte-identical second-pass determinism checks, verified by `tsc` and `oxlint --deny-warnings`.
3. **Deterministic Vue 3 emitter (`.vue`) with `vue-tsc` harness**
   - Lower the same canonical IR to Vue 3 SFCs using `@ark-ui/vue`, `defineModel`, and scoped slots.
   - Wire isolated Vue 3 Vite + `vue-tsc` typecheck harness and golden output checks.
4. **Shared Playwright Chromium contract suite (~4 components)**
   - Mount the initial ~4 compiled components across archetypes in both React and Vue 3 harnesses and run one shared Playwright Chromium ARIA + interaction suite verifying identical DOM roles, keyboard navigation, and controlled/uncontrolled state behavior.

### Phase 2: Third Target, Full 12+ Slice & Metadata

5. **Deterministic Svelte 5 emitter (`.svelte`) with `svelte-check` harness**
   - Lower the canonical IR to Svelte 5 runes (`$props`, `$bindable`, snippets) on `@ark-ui/svelte`.
   - Wire `svelte-check` and extend the shared Playwright Chromium contract suite to run identically across React, Vue 3, and Svelte 5.
6. **Expand to the 12+ component slice across five archetypes**
   - Author specs, golden outputs, and contract tests covering 12+ components spanning all five archetypes and verify `npm run compiler:verify` end-to-end.
7. **Registry and MCP metadata generation**
   - Emit `registry.json` and MCP tool metadata directly from compiled specs/IR so React, Vue 3, and Svelte 5 surfaces stay in sync automatically.

### Phase 3: Token Graph & Design/Code Round-Trip

8. **`oxc-parser` AST token graph**
   - Replace the `source.includes()` heuristic in `scripts/diff-tokens.ts` with an `oxc-parser`-backed token dependency graph.
9. **DTCG and local Paper export round-trip**
   - Support lossless round-trip between DTCG tokens, Panda preset definitions, and local Paper export artifacts.
10. **Three-way design/code merge**
    - Implement deterministic three-way merge between base lock, design edits, and code edits with explicit conflict reporting.
