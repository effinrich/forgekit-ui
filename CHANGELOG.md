# Changelog

All notable changes to `forgekit-ui` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.2] - 2026-12-23

### Fixed

- **Consuming app styles (Nx + Turborepo)**: `init --app` / `wire-app` now add `pandacss()` from `@pandacss/vite` to `vite.config.mts` / `.ts` / `.js` (idempotent) and declare `@layer reset, base, tokens, recipes, utilities` in the app stylesheet so `nx serve` / `nx build` emit ForgeKit CSS. Previously the generator wrote `panda.config.ts` and codegen scripts but left Vite unwired, so apps rendered unstyled.
- **`nx g forgekit-ui:feature` positional args**: the second argv binds to `component` (`nx g forgekit-ui:feature billing invoice-table --app=apps/web`). `--component` still works.
- **`turbo gen forgekit-feature`**: partial `--args` no longer crashes with `ERR_USE_AFTER_CLOSE`. `npx turbo gen forgekit-feature --args billing invoice-table` defaults the app to `apps/web`; ` --args apps/web billing invoice-table` still works.

### Changed

- **Release lockstep**: `forgekit-ui` and `nx-forgekit-ui` now share version `0.2.2`. Publish both with `npm run release:npm` (or `npm run release:npm -- --dry-run`).

## [0.2.1] - 2026-12-13

### Fixed

- **AiChatWorkspace (`forgekit-ui/blocks`)**: Initialized `turnCounterRef` from `initialMessages.length` and prefixed generated message IDs (`turn-user-*` / `turn-msg-*`) to prevent duplicate `msg-2` React keys on the first user prompt.
- **Standalone App Wiring (`wire-app`, `nx g ...:app`, `turbo gen forgekit-app`)**: Resolved `<libDir>` automatically in `wireConsumingApp` (and added optional `directory` overrides) so apps wired after `init` include `<relToLib>/src/**/*.{ts,tsx}` in `panda.config.ts`.
- **Generated `<libDir>/README.md`**: Updated example `panda.config.ts` to use `designSystem: "@forgekit/ui"` + `<relToLib>/src/**/*.{ts,tsx}` and the `codegen` target.
- **Windows CLI Subprocess Quoting**: Replaced `execFileSync(..., { shell: true })` on Windows with `cmd.exe /d /s /c` + `windowsVerbatimArguments: true` and explicit argument quoting, eliminating Node `DEP0190` warnings and protecting paths with spaces.
- **CI & Package Scripts**: Restored `test:nx-e2e` and `tokens:*` scripts/exports in root `package.json`, removed the hardcoded Chromatic token script, and added `timeout-minutes: 15` to `.github/workflows/ci.yml`.

## [0.2.0] - 2026-12-12

### Added

- **Nx & Turborepo Monorepo Plugins (`forgekit-ui` AIO + `nx-forgekit-ui`)**:
  - Added `npx forgekit-ui init` (`--monorepo nx|turbo`, `--arch default|feature-based|fsd`, `--dir`, `--app`, `--all-apps`, `--dry-run`), `eject`, `wire-app`, and `add-feature`.
  - Shipped built-in Nx generators (`forgekit-ui:{init,library,app,block,feature,eject}`), standalone Nx community plugin `nx-forgekit-ui` (`packages/nx-forgekit-ui`), and Turborepo `@turbo/gen` registration (`forgekit-ui/turbo`).
  - Added three selectable application architectures: `default`, `feature-based` (`effinrich/feature-based-skill`), and `fsd` (`feature-sliced-design-skill` for both Nx and Turborepo, including brownfield `fsd.gate.json` baselines).
- **Panda CSS v2 Design-System Manifest (`dist-lib/panda/*`)**:
  - Built `panda lib` at `forgekit-ui` publish time (`panda.lib.config.ts`) so scaffolded `<packages|libs>/ui/forgekit-ui` libraries set `designSystem: "@forgekit/ui"`, contain only the 85 open-code components (`src/components/*`) and 10 Page Blocks (`src/blocks/*`) + colocated Storybook + root Chromatic config, and keep a clean 3-line `package.json#exports` (`.`, `./blocks`, `./styles.css`).
- **Owned Preset API (`forgekit-ui/preset`)**: Exported `createForgekitPreset(options?)` alongside `forgekitPreset` so consumers configure fonts, radii, and Obsidian/Alabaster theme overrides cleanly instead of copying raw `definePreset(...)` boilerplate.
- **Callable Prop-Driven Components (`forgekit-ui`)**: Upgraded all 68 slot-recipe (`sva`) components into callable React components with exported `*Props` and item/option/column/node interfaces (all 85 components are now directly callable with typed props while preserving compound sub-parts via `Object.assign`).
- **Prop-Driven Page Blocks (`forgekit-ui/blocks`)**: Refactored all 10 Page Blocks (`AuthSignIn`, `TwoFactorVerify`, `DashboardShell`, `MasterDetailWorkspace`, `OnboardingWizard`, `SettingsPageSection`, `PricingSection`, `DataTableInspector`, `AiChatWorkspace`, `AiAgentRunInspector`) with exported `*Props` and domain item types, callbacks, and sensible preview defaults.
- **AST-Extracted Props API Across Docs, Registry & MCP**:
  - Replaced `typescript` AST parsing in `scripts/generate-ai-artifacts.ts` with `oxc-parser` (compatible with TypeScript 7) to extract typed `*Props`, required flags, JSDoc descriptions, and `@default` values for all 85 components and 10 blocks into `public/registry.json`, `public/llms-full.txt`, and `src/shared/ai/generated-artifacts.ts`.
  - Updated `ComponentDocView` and `BlockShowcaseCard` to showcase live previews, extracted `Props API` tables, and `'forgekit-ui'` / `'forgekit-ui/blocks'` usage snippets.
  - Updated Theme Builder, Architecture, Getting Started, and MCP server resources to emit compact `forgekit-ui/preset` imports rather than raw recipe dumps.

### Changed

- **Catalog Usage Snippets**: Updated all 85 component usage examples in `src/shared/catalog/component-registry.ts` to demonstrate the prop-driven `'forgekit-ui'` JSX API.
- **Package Barrel Exports**: Re-exported all component and block `*Props` and supporting data types from `forgekit-ui` (`src/lib/index.ts`) and `forgekit-ui/blocks` (`src/lib/blocks.ts`).

### Fixed

- Forwarded Ark UI's boolean `mask` prop on `PinInput.Root` via `forwardProps: ["mask"]` so Panda CSS's `mask` style prop does not shadow it.
- Fixed `Toc` link rendering to pass `href={#${item.value}}` instead of `item`.
- Resolved `jsx-a11y/prefer-tag-over-role` warnings in `Alert` and `Separator`.

## [0.1.1]

### Added

- Initial beta npm release of `forgekit-ui` with 85 Ark UI v5 + Panda CSS v2 components, 10 open-code Page Blocks, dual Obsidian Dark / Alabaster Light themes, CLI scaffolding (`npx forgekit-ui`), `registry.json`, `llms-full.txt`, and stdio MCP server.
