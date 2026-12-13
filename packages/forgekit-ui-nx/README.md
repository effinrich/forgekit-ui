# forgekit-ui-nx

Official Nx plugin for **ForgeKit UI** — installs the full open-code Ark UI v5 + Panda CSS v2 React design system (85 components + 10 Page Blocks + Obsidian Dark / Alabaster Light semantic tokens) into `<packages|libs>/ui/forgekit-ui` with colocated Storybook (`@storybook/react-vite`), root Chromatic config, and Panda CSS v2 `panda lib` / `designSystem` monorepo wiring.

## Quick Start

```bash
# Add plugin & run init generator automatically
npx nx add forgekit-ui-nx

# Or invoke explicitly with options (always supports --dry-run and --no-interactive)
npx nx g forgekit-ui-nx:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
```

## Architecture Modes (`--architecture`)

Interactive `nx add forgekit-ui-nx` / `nx g forgekit-ui-nx:init` prompts for one of three application architectures:

1. **`default`**: Installs `<packages|libs>/ui/forgekit-ui`, Storybook, Chromatic, and Panda `designSystem` without changing your app's folder conventions.
2. **`feature-based`** ([effinrich/feature-based-skill](https://github.com/effinrich/feature-based-skill)): Installs `.agents/skills/feature-based-architecture` (`validate.mjs` + `scaffold.mjs`), multi-agent rules (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/*`, `.windsurf/rules/*`), `validate-arch` Nx targets, and `forgekit-ui-nx:feature` (`<app>/src/features/<feature>/<component>/`).
3. **`fsd`** ([feature-sliced-design-skill](https://www.npmjs.com/package/feature-sliced-design-skill)): Installs `feature-sliced-design-skill` (`feature-sliced-nx`), runs `fsd-adopt --nx`, tags `<libDir>/project.json` with `fsd:layer:shared` + `fsd:domain:shared`, tags wired apps with `fsd:layer:app`, and configures `fsd.nx.json` to ignore `<libDir>` during slice segment checks.

## Available Generators

| Generator | Description |
| --- | --- |
| `forgekit-ui-nx:init` | Scaffolds `<packages\|libs>/ui/forgekit-ui` with all 85 components, 10 blocks, colocated `.storybook`, `panda.config.ts`, `project.json` cacheable `panda-lib` / `panda-css` / `storybook` targets, root `chromatic.config.json`, `nx.json` `^panda-lib` task dependencies, selected `--architecture`, and `.agents/skills/forgekit-ui/SKILL.md`. |
| `forgekit-ui-nx:library` | Alias for `init` to scaffold a ForgeKit UI design-system library at `--directory`. |
| `forgekit-ui-nx:app` | Wires an existing Nx app (`--app=apps/web`) with workspace package dependency and `designSystem: "@<scope>/forgekit-ui"` in `<app>/panda.config.ts`. |
| `forgekit-ui-nx:block` | Scaffolds one of the 10 open-code ForgeKit UI Page Blocks (`--block=ai-chat-workspace --directory=apps/web/src/components/blocks`) rewritten to import from your workspace UI package. |
| `forgekit-ui-nx:feature` | Scaffolds a feature-based component folder (`--feature=billing --component=invoice-table --app=apps/web`) following `feature-based-architecture`. |

## Architecture Enforced

1. **Panda CSS v2 `panda lib` Manifest**: `<libDir>` runs `panda codegen && panda lib`, emitting `dist/panda/{lib.json,preset.mjs,buildinfo.json}` and letting Panda manage `./panda/*`, `./css`, `./jsx`, `./tokens`, and `./types` exports in `package.json`.
2. **Zero Re-Extraction in Apps**: Consuming apps set `designSystem: "@<scope>/forgekit-ui"` in `panda.config.ts` and never add the UI library to `include` (preventing `design_system_in_include` and duplicate runtime codegen).
3. **Isolated Colocated Storybook + Root Chromatic**: Storybook runs on `@storybook/react-vite` inside `<libDir>/.storybook`; stories import sibling modules (`./button`), and root `chromatic.config.json` enables TurboSnap (`onlyChanged: true`, `exitOnceUploaded: true`).

## Official Nx Community Plugin Registry Submission

This package meets the [Nx Community Plugin Registry](https://nx.dev/extending-nx/tutorials/create-plugin) requirements (`@nx/devkit` as a direct `dependency`, no direct `nx` dependency, valid `repository.url`, and automated E2E tests via `npm test`).

To submit after publishing `forgekit-ui` and `forgekit-ui-nx` to npm:

1. Fork `https://github.com/nrwl/nx`.
2. Add to `astro-docs/src/content/approved-community-plugins.json`:
   ```json
   {
     "name": "forgekit-ui-nx",
     "url": "https://github.com/effinrich/forgekit-ui/tree/main/packages/forgekit-ui-nx",
     "description": "Install ForgeKit UI (85 Ark UI v5 + Panda CSS v2 components & 10 Page Blocks) as an open-code monorepo design system with colocated Storybook and panda lib."
   }
   ```
3. Commit with `git commit -m "chore(core): nx plugin submission forgekit-ui-nx"` and run `pnpm submit-plugin`.
