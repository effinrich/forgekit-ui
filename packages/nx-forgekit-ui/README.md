# nx-forgekit-ui

Official Nx plugin for **ForgeKit UI** — installs the full open-code Ark UI v5 + Panda CSS v2 React design system (85 components + 10 Page Blocks + Obsidian Dark / Alabaster Light semantic tokens) into `<packages|libs>/ui/forgekit-ui` with colocated Storybook (`@storybook/react-vite`), root Chromatic config, and Panda CSS v2 `panda lib` / `designSystem` monorepo wiring.

## Quick Start

```bash
# Add plugin & run init generator automatically
npx nx add nx-forgekit-ui

# Or invoke explicitly with options (always supports --dry-run and --no-interactive)
npx nx g nx-forgekit-ui:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
```

## Architecture Modes (`--architecture`)

Interactive `nx add nx-forgekit-ui` / `nx g nx-forgekit-ui:init` prompts for one of three application architectures:

1. **`default`**: Installs `<packages|libs>/ui/forgekit-ui`, Storybook, Chromatic, and Panda `designSystem` without changing your app's folder conventions.
2. **`feature-based`** ([effinrich/feature-based-skill](https://github.com/effinrich/feature-based-skill)): Installs `.agents/skills/feature-based-architecture` (`validate.mjs` + `scaffold.mjs`), multi-agent rules (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*`, `.windsurf/rules/*`), `validate-arch` Nx targets, and `nx-forgekit-ui:feature` (`<app>/src/features/<feature>/<component>/`).
3. **`fsd`** ([feature-sliced-design-skill](https://www.npmjs.com/package/feature-sliced-design-skill)): Installs `feature-sliced-design-skill` (`feature-sliced-nx`), runs `fsd-adopt --nx`, tags `<libDir>/project.json` with `fsd:layer:shared` + `fsd:domain:shared`, tags wired apps with `fsd:layer:app`, and configures `fsd.nx.json` to ignore `<libDir>` during slice segment checks.

## Available Generators

| Generator | Description |
| --- | --- |
| `nx-forgekit-ui:init` | Scaffolds `<packages\|libs>/ui/forgekit-ui` with all 85 open-code components (`src/components/*`) and 10 Page Blocks (`src/blocks/*`) + stories, a clean 3-line `package.json#exports` (`.`, `./blocks`, `./styles.css`), colocated `.storybook`, `panda.config.ts` (`designSystem: "@forgekit/ui"`), `project.json` targets, root `chromatic.config.json`, `nx.json` `^codegen` task dependencies, and selected `--architecture`. |
| `nx-forgekit-ui:eject` | Resets or syncs an individual ForgeKit UI component or block (`--item=button`) + its `.stories.tsx` in `<libDir>/src/components/` or `<libDir>/src/blocks/` from upstream `forgekit-ui`. |
| `nx-forgekit-ui:app` | Wires an existing Nx app (`--app=apps/web`) with workspace package dependency, `designSystem: "@forgekit/ui"` in `<app>/panda.config.ts`, `pandacss()` on the Vite config (`vite.config.mts` / `.ts`), and Panda CSS layers in the app stylesheet. |
| `nx-forgekit-ui:block` | Scaffolds one of the 10 open-code ForgeKit UI Page Blocks (`--block=ai-chat-workspace --directory=apps/web/src/components/blocks`) rewritten to import from your workspace UI package. |
| `nx-forgekit-ui:feature` | Scaffolds a feature-based component folder. Positionals work: `nx g nx-forgekit-ui:feature billing invoice-table --app=apps/web`. `--component` still works. |

## Architecture Enforced

1. **Upstream `panda lib` Manifest + Clean 3-Line Exports**: `forgekit-ui` ships `dist-lib/panda/{lib.json,preset.mjs,buildinfo.json}` on npm, so `<libDir>` sets `designSystem: "@forgekit/ui"` and runs `panda codegen` while keeping a clean 3-line `package.json#exports` (`.`, `./blocks`, `./styles.css`) and zero internal preset/studio clutter.
2. **Open-Code Components & Blocks**: `<libDir>/src/components/*` (85 components) and `<libDir>/src/blocks/*` (10 Page Blocks) live as owned TypeScript source; consuming apps set `designSystem: "@forgekit/ui"` and include `<relToLib>/src/{components,blocks}/**/*.{ts,tsx}` so local customizations extract automatically.
3. **Isolated Colocated Storybook + Root Chromatic**: Storybook runs on `@storybook/react-vite` inside `<libDir>/.storybook`; stories import sibling modules (`./button`), and root `chromatic.config.json` enables TurboSnap (`onlyChanged: true`, `exitOnceUploaded: true`).

## Official Nx Community Plugin Registry Submission

This package meets the [Nx Community Plugin Registry](https://nx.dev/extending-nx/tutorials/create-plugin) requirements (`@nx/devkit` as a direct `dependency`, no direct `nx` dependency, valid `repository.url`, and automated E2E tests via `npm test`).

To submit after publishing `forgekit-ui` and `nx-forgekit-ui` to npm:

1. Fork `https://github.com/nrwl/nx`.
2. Add to `astro-docs/src/content/approved-community-plugins.json`:
   ```json
   {
     "name": "nx-forgekit-ui",
     "url": "https://github.com/effinrich/forgekit-ui/tree/main/packages/nx-forgekit-ui",
     "description": "Install ForgeKit UI (85 Ark UI v5 + Panda CSS v2 components & 10 Page Blocks) as an open-code monorepo design system with colocated Storybook and panda lib."
   }
   ```
3. Commit with `git commit -m "chore(core): nx plugin submission nx-forgekit-ui"` and run `pnpm submit-plugin`.
