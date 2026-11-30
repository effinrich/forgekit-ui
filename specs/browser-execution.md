# Browser Execution Specification (SDD)

## Goal
Run every Storybook 11 story and `storybook/test` `play` interaction test in real headless Chromium via Vitest Browser Mode (`@storybook/addon-vitest` + `@vitest/browser-playwright`) so ForgeKit UI components, Page Blocks, and docs features are verified against real browser layout, focus, ARIA state, and Zag.js state machines — not compilation alone.

## Scope
- All 84 Ark UI v5 + Panda CSS v2 UI library stories under `src/shared/ui/**/*.stories.tsx`
- All Page Blocks, docs feature, and app shell stories under `src/features/**/*.stories.tsx` and `src/app/app.stories.tsx`

## Acceptance Criteria
1. **Real Browser Runner**: `npm run test:browser` executes Vitest in headless Chromium using Playwright (`@vitest/browser-playwright`) and Storybook's `@storybook/addon-vitest` plugin (`storybookTest`).
2. **Complete Story Coverage**: Every `*.stories.tsx` file in `src/` is discovered and executed as a browser test case; zero stories skipped.
3. **Interactive Play Execution**: Every story's `play` function executes real user events (`click`, `type`, `hover`, `keyboard`) in Chromium and all assertions pass without weakening or mocking out Ark UI state machines.
4. **Zero Runtime Errors**: Zero uncaught exceptions or fatal React rendering errors during story execution.
5. **Repo Gates Preserved**: Browser test configuration keeps `oxlint --deny-warnings`, `tsc --noEmit`, `oxfmt --check`, `validate:arch`, `vite build`, and `build-storybook` at 0 errors / 0 warnings.

## Execution Plan (SDD Red -> Green)
1. Configure `@storybook/addon-vitest`, `.storybook/vitest.setup.ts`, `vitest.config.ts`, and `npm run test:browser`.
2. Execute `npm run test:browser` against the full story suite (90+ story files) to surface real browser-level failures (RED).
3. Fix each failing component, recipe, or interaction test so real Chromium behavior matches the spec (GREEN).
4. Re-run `npm run test:browser` plus full lint, typecheck, format, arch, and build verification.
