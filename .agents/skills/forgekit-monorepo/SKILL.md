---
name: forgekit-monorepo
description: >-
  Install, wire, and troubleshoot ForgeKit UI as an open-code Panda CSS v2 design-system package
  (packages/ui/forgekit-ui or libs/ui/forgekit-ui) with colocated Storybook and Chromatic in Nx and Turborepo monorepos.
  Use when scaffolding ForgeKit UI in Nx or Turborepo, running forgekit-ui init / nx-forgekit-ui generators /
  turbo gen, wiring apps with Panda CSS v2 designSystem, or debugging panda lib monorepo errors.
---

# ForgeKit UI Monorepo Skill (Nx & Turborepo)

Installs ForgeKit UI (85 Ark UI v5 + Panda CSS v2 components + 10 Page Blocks + Obsidian Dark / Alabaster Light semantic tokens) as an owned open-code workspace package at `<packages|libs>/ui/forgekit-ui`.

## 1. Scaffolding Commands

Always preview file placement with `--dry-run` first in Nx or CLI runs, and pass `--no-interactive` for Nx generators:

```bash
# All-in-one CLI (auto-detects nx.json or turbo.json; --arch selects default | feature-based | fsd)
npx forgekit-ui init --dry-run
npx forgekit-ui init --arch feature-based --app apps/web
npx forgekit-ui init --arch fsd --app apps/web

# Native Nx generators (via forgekit-ui AIO or standalone nx-forgekit-ui community plugin)
npx nx g forgekit-ui:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --dry-run --no-interactive
npx nx g forgekit-ui:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
# Or via standalone Nx plugin:
npx nx add nx-forgekit-ui

# Wire additional consuming apps later
npx forgekit-ui wire-app apps/admin
npx nx g forgekit-ui:app --app=apps/admin --no-interactive

# Eject a single component or block (+ story) into <packages|libs>/ui/forgekit-ui/src/ only when customizing
npx forgekit-ui eject button
npx nx g forgekit-ui:eject --item=button --no-interactive
npx turbo gen forgekit-eject

# Scaffold an open-code Page Block or a Feature-Based component folder into an app
npx nx g forgekit-ui:block --block=ai-chat-workspace --directory=apps/web/src/components/blocks --no-interactive
npx nx g forgekit-ui:feature billing invoice-table --app=apps/web --no-interactive
npx forgekit-ui add-feature billing invoice-table --app apps/web
npx turbo gen forgekit-block
npx turbo gen forgekit-feature --args billing invoice-table
npx turbo gen forgekit-feature --args apps/web billing invoice-table
```

## 1b. Application Architecture Modes (`--architecture`)

- `default`: Unopinionated app structure; only installs `<packages|libs>/ui/forgekit-ui` + Storybook + Panda `designSystem`.
- `feature-based` (`effinrich/feature-based-skill`): Vendors `.agents/skills/feature-based-architecture` (`validate.mjs` + `scaffold.mjs`), `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*`, `.windsurf/rules/*`, `validate:arch` tasks, and `<app>/src/features/<feature>/<component>/`.
- `fsd` (`feature-sliced-design-skill`): Installs `feature-sliced-design-skill@^0.1.0` and invokes `fsd-adopt`. On Nx (`feature-sliced-nx`), tags `<libDir>` with `fsd:layer:shared` + `fsd:domain:shared`, tags wired apps `fsd:layer:app`, and ignores `<libDir>` in `fsd.nx.json`. On Turborepo (`feature-sliced-design`), configures `fsd.gate.json` (`src: "<app>/src"`) and `gate` tasks.

## 2. Non-Negotiable Architecture Rules

1. **Keep `panda lib` exports in upstream `forgekit-ui` and 3-line exports in `<libDir>`**:
   `forgekit-ui` on npm runs `panda lib` at publish time (`dist-lib/panda/{lib.json,preset.mjs,buildinfo.json}`). `<packages|libs>/ui/forgekit-ui` sets `designSystem: "@forgekit/ui"` in `panda.config.ts`, runs `panda codegen` (never `panda lib`), holds only the exported components (`src/components/*`) and blocks (`src/blocks/*`) + stories, and keeps a clean 3-line `package.json#exports` (`"."`, `"./blocks"`, `"./styles.css"`).
2. **Consuming App `panda.config.ts`**:
   Consuming apps configure `designSystem: "@forgekit/ui"` and scan `<relToLib>/src/{components,blocks}/**/*.{ts,tsx}` so local edits to open-code components extract automatically without listing `"forgekit-ui"` in `include`:
   ```ts
   import { defineConfig } from "@pandacss/dev"

   export default defineConfig({
     designSystem: "@forgekit/ui",
     include: ["src/**/*.{ts,tsx}", "../../libs/ui/forgekit-ui/src/{components,blocks}/**/*.{ts,tsx}"],
     exclude: ["../../libs/ui/forgekit-ui/src/**/*.stories.{ts,tsx}"],
     outdir: "styled-system",
     jsxFramework: "react"
   })
   ```
3. **2-Level Workspace Globs**:
   Because the library lives two levels deep (`packages/ui/forgekit-ui` or `libs/ui/forgekit-ui`), ensure `package.json#workspaces` or `pnpm-workspace.yaml` includes `packages/ui/*` or `libs/ui/*` so workspace imports (`@<scope>/forgekit-ui` and `@<scope>/forgekit-ui/blocks`) resolve cleanly.
4. **Colocated Storybook + Root Chromatic**:
   - `.storybook/` lives inside `<packages|libs>/ui/forgekit-ui` on `@storybook/react-vite` (`@storybook/addon-docs`, `@storybook/addon-a11y`).
   - Colocated `*.stories.tsx` import sibling modules (`./button`), not the package barrel.
   - `panda.storybook.config.ts` sets `staticCss: { recipes: "*" }` for Storybook interactive controls.
   - `chromatic.config.json` lives at the monorepo root with `onlyChanged: true`, `zip: true`, and `exitOnceUploaded: true`; pass `CHROMATIC_PROJECT_TOKEN` via CI env only.
5. **Build Order**:
   - **Nx**: `targetDefaults` for `build`, `typecheck`, `lint`, and `test` depend on `^codegen`.
   - **Turborepo**: `turbo.json` `tasks` for `build`, `typecheck`, `lint`, and `test` include `^codegen` in `dependsOn`.

## 3. Troubleshooting Checklist

- `design_system_manifest_not_found`: Ensure `forgekit-ui` (with `dist-lib/panda/lib.json`) is installed in `node_modules` (`pnpm install` / `bun install` / `npm install`) and run `panda codegen` in `<packages|libs>/ui/forgekit-ui` and the consuming app.
- `design_system_in_include`: Never add `"forgekit-ui"` itself to `include`; only include `src/**/*.{ts,tsx}` and the relative workspace path `<relToLib>/src/{components,blocks}/**/*.{ts,tsx}`.
- `Could not resolve "../../../styled-system/..."`: Run `panda codegen` inside `<packages|libs>/ui/forgekit-ui` (`outExtension: "js"`).
