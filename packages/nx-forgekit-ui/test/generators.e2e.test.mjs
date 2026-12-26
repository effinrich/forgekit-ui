import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import {
  createFsTree,
  installForgekitMonorepo,
  wireConsumingApp,
} from '../../../bin/monorepo-installer.mjs';
import {
  parseTurboGenArgs,
  registerForgekitGenerators,
  resolveForgekitFeatureAnswers,
} from '../../../bin/turbo-generator.mjs';

const require = createRequire(import.meta.url);
const pluginPkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(pluginPkgDir, '../..');
const nxPlugin = require(path.join(pluginPkgDir, 'index.cjs'));

function makeTempWorkspace(prefix) {
  return mkdtempSync(path.join(os.tmpdir(), `forgekit-${prefix}-`));
}

void test('nx-forgekit-ui init generator scaffolds libs/ui/forgekit-ui, nx.json ^codegen, chromatic, and wires consuming app', async (t) => {
  const tmpDir = makeTempWorkspace('nx');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify(
      {
        name: '@acme/platform',
        private: true,
        workspaces: ['apps/*', 'libs/*'],
      },
      null,
      2
    )
  );
  writeFileSync(path.join(tmpDir, 'pnpm-lock.yaml'), 'lockfileVersion: 9.0\n');
  writeFileSync(
    path.join(tmpDir, 'pnpm-workspace.yaml'),
    "packages:\n  - 'apps/*'\n  - 'libs/*'\n"
  );
  writeFileSync(path.join(tmpDir, 'nx.json'), JSON.stringify({ targetDefaults: {} }, null, 2));
  writeFileSync(
    path.join(tmpDir, 'tsconfig.base.json'),
    JSON.stringify({ compilerOptions: { paths: {} } }, null, 2)
  );

  mkdirSync(path.join(tmpDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/web/package.json'),
    JSON.stringify(
      {
        name: '@acme/web',
        private: true,
        dependencies: { react: '^19.0.0' },
        devDependencies: { vite: '^8.0.0' },
      },
      null,
      2
    )
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/vite.config.mts'),
    `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  plugins: [react()],
}));
`
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/src/main.tsx'),
    `import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
`
  );
  writeFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), `body { margin: 0; }\n`);
  // Pre-seed a broken include with forgekit-ui to verify automatic design_system_in_include cleanup
  writeFileSync(
    path.join(tmpDir, 'apps/web/panda.config.ts'),
    `import { defineConfig } from "@pandacss/dev"
export default defineConfig({
  include: ["src/**/*.{ts,tsx}", "forgekit-ui"]
})
`
  );

  const tree = createFsTree(tmpDir);
  const postTask = await nxPlugin.initGenerator(tree, {
    app: 'apps/web',
    skipInstall: true,
    skipCodegen: true,
    skipFormat: true,
  });
  assert.equal(typeof postTask, 'function');

  // Verify clean 3-line exports, src/components + src/blocks open-code files, and zero internal repo files
  const libPkg = JSON.parse(
    readFileSync(path.join(tmpDir, 'libs/ui/forgekit-ui/package.json'), 'utf8')
  );
  assert.equal(libPkg.name, '@acme/forgekit-ui');
  assert.deepEqual(Object.keys(libPkg.exports), ['.', './blocks', './styles.css']);

  assert.ok(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/components/button/button.tsx'))
  );
  assert.ok(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/components/button/button.stories.tsx'))
  );
  assert.ok(
    existsSync(
      path.join(
        tmpDir,
        'libs/ui/forgekit-ui/src/blocks/ai-chat-workspace/ai-chat-workspace.tsx'
      )
    )
  );
  assert.equal(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/preset')),
    false,
    'internal src/preset must not be dumped'
  );
  assert.equal(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/theme')),
    false,
    'internal src/theme must not be dumped'
  );
  assert.equal(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/types')),
    false,
    'internal src/types must not be dumped'
  );
  assert.equal(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/blocks/block-registry.ts')),
    false,
    'internal block-registry.ts must not be dumped'
  );

  // Verify ejectGenerator resets/syncs an individual component cleanly when --force is passed
  await nxPlugin.ejectGenerator(tree, {
    item: 'button',
    force: true,
    skipFormat: true,
  });
  assert.ok(
    existsSync(path.join(tmpDir, 'libs/ui/forgekit-ui/src/components/button/button.tsx'))
  );

  // Verify pnpm-workspace.yaml added 2-level libs/ui/* glob
  const pnpmWs = readFileSync(path.join(tmpDir, 'pnpm-workspace.yaml'), 'utf8');
  assert.match(pnpmWs, /libs\/ui\/\*/);

  // Verify nx.json ^codegen build order + project.json targets
  const nxJson = JSON.parse(readFileSync(path.join(tmpDir, 'nx.json'), 'utf8'));
  assert.ok(nxJson.targetDefaults.build.dependsOn.includes('^codegen'));
  assert.ok(nxJson.targetDefaults.typecheck.dependsOn.includes('^codegen'));

  const projectJson = JSON.parse(
    readFileSync(path.join(tmpDir, 'libs/ui/forgekit-ui/project.json'), 'utf8')
  );
  assert.equal(projectJson.name, '@acme/forgekit-ui');
  assert.ok(projectJson.targets.codegen);
  assert.ok(projectJson.targets.storybook);

  // Verify root chromatic.config.json (richtillman-studio pattern)
  const chromatic = JSON.parse(readFileSync(path.join(tmpDir, 'chromatic.config.json'), 'utf8'));
  assert.equal(chromatic.storybookBaseDir, 'libs/ui/forgekit-ui');
  assert.equal(chromatic.onlyChanged, true);
  assert.equal(chromatic.exitOnceUploaded, true);

  // Verify consuming app wiring & removal of forbidden include entry
  const appPkg = JSON.parse(readFileSync(path.join(tmpDir, 'apps/web/package.json'), 'utf8'));
  assert.equal(appPkg.dependencies['@acme/forgekit-ui'], 'workspace:*');
  assert.ok(appPkg.dependencies['forgekit-ui']);
  assert.ok(appPkg.devDependencies['@pandacss/vite']);

  const appPanda = readFileSync(path.join(tmpDir, 'apps/web/panda.config.ts'), 'utf8');
  assert.match(appPanda, /designSystem:\s*"forgekit-ui"/);
  assert.doesNotMatch(appPanda, /include:\s*\[[^\]]*forgekit-ui["']/);

  const viteCfg = readFileSync(path.join(tmpDir, 'apps/web/vite.config.mts'), 'utf8');
  assert.match(viteCfg, /from ['"]@pandacss\/vite['"]/);
  assert.match(viteCfg, /plugins:\s*\[pandacss\(\)/);
  const stylesCss = readFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), 'utf8');
  assert.match(stylesCss, /@layer reset, base, tokens, recipes, utilities;/);
  assert.match(readFileSync(path.join(tmpDir, 'apps/web/src/main.tsx'), 'utf8'), /styles\.css/);

  // Verify idempotent second run preserves valid designSystem in apps/web/panda.config.ts
  await nxPlugin.initGenerator(tree, {
    app: 'apps/web',
    force: true,
    skipInstall: true,
    skipCodegen: true,
    skipFormat: true,
  });
  const appPandaAfterRerun = readFileSync(
    path.join(tmpDir, 'apps/web/panda.config.ts'),
    'utf8'
  );
  assert.match(appPandaAfterRerun, /designSystem:\s*"forgekit-ui"/);
  const viteAfterRerun = readFileSync(path.join(tmpDir, 'apps/web/vite.config.mts'), 'utf8');
  assert.equal([...viteAfterRerun.matchAll(/@pandacss\/vite/g)].length, 1);
  assert.equal([...viteAfterRerun.matchAll(/pandacss\(/g)].length, 1);

  // Test block generator
  await nxPlugin.blockGenerator(tree, {
    block: 'ai-chat-workspace',
    directory: 'apps/web/src/blocks',
    skipFormat: true,
  });
  const blockFile = readFileSync(
    path.join(tmpDir, 'apps/web/src/blocks/ai-chat-workspace.tsx'),
    'utf8'
  );
  assert.match(blockFile, /from ['"]@acme\/forgekit-ui['"]/);

  // Test standalone appGenerator includes relative path to open-code UI library src/
  mkdirSync(path.join(tmpDir, 'apps/admin/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/admin/package.json'),
    JSON.stringify({ name: '@acme/admin', dependencies: { react: '^19.0.0' } }, null, 2)
  );
  await nxPlugin.appGenerator(tree, {
    app: 'apps/admin',
    skipFormat: true,
  });
  const adminPanda = readFileSync(path.join(tmpDir, 'apps/admin/panda.config.ts'), 'utf8');
  assert.match(adminPanda, /designSystem:\s*"forgekit-ui"/);
  assert.match(adminPanda, /\.\.\/\.\.\/libs\/ui\/forgekit-ui\/src\/\*\*\/\*\.\{ts,tsx\}/);
});

void test('Turborepo installer + @turbo/gen registers generators and configures turbo.json + packages/ui/forgekit-ui', (t) => {
  const tmpDir = makeTempWorkspace('turbo');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify(
      {
        name: 'studio-monorepo',
        private: true,
        packageManager: 'bun@1.4.2',
        workspaces: ['apps/*', 'packages/*'],
      },
      null,
      2
    )
  );
  writeFileSync(
    path.join(tmpDir, 'turbo.json'),
    JSON.stringify(
      {
        $schema: 'https://turbo.build/schema.json',
        tasks: {
          build: { dependsOn: ['^build'] },
          typecheck: { dependsOn: ['transit'] },
        },
      },
      null,
      2
    )
  );
  mkdirSync(path.join(tmpDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@studio/web', dependencies: { react: '^19.2.0' } }, null, 2)
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/vite.config.ts'),
    `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nexport default defineConfig({ plugins: [react()] })\n`
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/src/main.tsx'),
    `import { createRoot } from 'react-dom/client'\nimport App from './App'\ncreateRoot(document.getElementById('root')!).render(<App />)\n`
  );

  const tree = createFsTree(tmpDir);
  const summary = installForgekitMonorepo(tree, {
    monorepo: 'auto',
    allApps: true,
  });

  assert.equal(summary.monorepo, 'turbo');
  assert.equal(summary.packageManager, 'bun');
  assert.equal(summary.libDir, 'packages/ui/forgekit-ui');
  assert.equal(summary.packageName, '@studio-monorepo/forgekit-ui');
  assert.deepEqual(summary.wiredApps, ['apps/web']);

  const rootPkg = JSON.parse(readFileSync(path.join(tmpDir, 'package.json'), 'utf8'));
  assert.ok(rootPkg.workspaces.includes('packages/ui/*'));
  assert.ok(rootPkg.devDependencies['@turbo/gen']);

  const turboJson = JSON.parse(readFileSync(path.join(tmpDir, 'turbo.json'), 'utf8'));
  assert.ok(turboJson.tasks.codegen);
  assert.ok(turboJson.tasks.build.dependsOn.includes('^codegen'));
  assert.ok(turboJson.tasks.typecheck.dependsOn.includes('transit'));
  assert.ok(turboJson.tasks.typecheck.dependsOn.includes('^codegen'));
  assert.ok(existsSync(path.join(tmpDir, 'turbo/generators/config.ts')));
  const turboVite = readFileSync(path.join(tmpDir, 'apps/web/vite.config.ts'), 'utf8');
  assert.match(turboVite, /from ['"]@pandacss\/vite['"]/);
  assert.match(turboVite, /plugins:\s*\[pandacss\(\)/);
  assert.match(
    readFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), 'utf8'),
    /@layer reset, base, tokens, recipes, utilities;/
  );

  // Verify @turbo/gen Plop registration contract
  const registered = new Map();
  registerForgekitGenerators(
    {
      setGenerator(name, config) {
        registered.set(name, config);
      },
    },
    { libraryDir: summary.libDir, packageName: summary.packageName }
  );
  assert.deepEqual(
    [...registered.keys()].toSorted((a, b) => a.localeCompare(b)),
    ['forgekit-app', 'forgekit-block', 'forgekit-eject', 'forgekit-feature', 'forgekit-init']
  );
});

void test('feature-based architecture mode installs skill, workflow rules, starter feature, and passes validate.mjs', async (t) => {
  const tmpDir = makeTempWorkspace('arch-fba');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify({ name: '@fba/repo', private: true, workspaces: ['apps/*', 'libs/*'] }, null, 2)
  );
  writeFileSync(path.join(tmpDir, 'nx.json'), '{}');
  mkdirSync(path.join(tmpDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@fba/web', dependencies: { react: '^19.0.0' } }, null, 2)
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/project.json'),
    JSON.stringify({ name: 'web', targets: {} }, null, 2)
  );

  const tree = createFsTree(tmpDir);
  await nxPlugin.initGenerator(tree, {
    architecture: 'feature-based',
    app: 'apps/web',
    skipInstall: true,
    skipCodegen: true,
    skipFormat: true,
  });

  // Scaffold an additional feature component via featureGenerator
  await nxPlugin.featureGenerator(tree, {
    feature: 'billing',
    component: 'invoice-table',
    app: 'apps/web',
    skipFormat: true,
  });

  assert.ok(
    existsSync(path.join(tmpDir, '.agents/skills/feature-based-architecture/SKILL.md'))
  );
  assert.ok(existsSync(path.join(tmpDir, 'AGENTS.md')));
  assert.ok(existsSync(path.join(tmpDir, 'CLAUDE.md')));
  assert.ok(existsSync(path.join(tmpDir, '.cursor/rules/00-core-principles.mdc')));
  assert.ok(existsSync(path.join(tmpDir, '.windsurf/rules/00-core-principles.md')));
  assert.ok(
    existsSync(
      path.join(tmpDir, 'apps/web/src/features/billing/invoice-table/invoice-table.tsx')
    )
  );

  // Execute the real vendored feature-based validate.mjs inside apps/web
  const validateScript = path.join(
    tmpDir,
    '.agents/skills/feature-based-architecture/scripts/validate.mjs'
  );
  const validateOut = execFileSync(process.execPath, [validateScript], {
    cwd: path.join(tmpDir, 'apps/web'),
    encoding: 'utf8',
  });
  assert.match(validateOut, /OK feature-based architecture/);
});

void test('fsd architecture mode configures feature-sliced-nx on Nx and feature-sliced-design on Turborepo', async (t) => {
  // 1. Nx FSD (`feature-sliced-nx`)
  const nxDir = makeTempWorkspace('arch-fsd-nx');
  t.after(() => rmSync(nxDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(nxDir, 'package.json'),
    JSON.stringify({ name: '@fsd-nx/repo', private: true, workspaces: ['apps/*', 'libs/*'] }, null, 2)
  );
  writeFileSync(path.join(nxDir, 'nx.json'), '{}');
  mkdirSync(path.join(nxDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(nxDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@fsd-nx/web', dependencies: { react: '^19.0.0' } }, null, 2)
  );
  writeFileSync(
    path.join(nxDir, 'apps/web/project.json'),
    JSON.stringify({ name: 'web', tags: [] }, null, 2)
  );

  const nxTree = createFsTree(nxDir);
  await nxPlugin.initGenerator(nxTree, {
    architecture: 'fsd',
    app: 'apps/web',
    skipInstall: true,
    skipCodegen: true,
    skipFormat: true,
  });

  const nxRootPkg = JSON.parse(readFileSync(path.join(nxDir, 'package.json'), 'utf8'));
  assert.equal(nxRootPkg.devDependencies['feature-sliced-design-skill'], '^0.1.0');
  assert.match(nxRootPkg.scripts.gate, /feature-sliced-nx\/scripts\/gate\.mjs/);

  const libProj = JSON.parse(
    readFileSync(path.join(nxDir, 'libs/ui/forgekit-ui/project.json'), 'utf8')
  );
  assert.ok(libProj.tags.includes('fsd:layer:shared'));
  assert.ok(libProj.tags.includes('fsd:domain:shared'));

  const appProj = JSON.parse(readFileSync(path.join(nxDir, 'apps/web/project.json'), 'utf8'));
  assert.ok(appProj.tags.includes('fsd:layer:app'));

  const fsdNxJson = JSON.parse(readFileSync(path.join(nxDir, 'fsd.nx.json'), 'utf8'));
  assert.ok(fsdNxJson.ignore.includes('libs/ui/forgekit-ui'));

  // 2. Turborepo FSD (`feature-sliced-design`)
  const turboDir = makeTempWorkspace('arch-fsd-turbo');
  t.after(() => rmSync(turboDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(turboDir, 'package.json'),
    JSON.stringify({ name: 'fsd-turbo', private: true, workspaces: ['apps/*', 'packages/*'] }, null, 2)
  );
  writeFileSync(path.join(turboDir, 'turbo.json'), JSON.stringify({ tasks: {} }, null, 2));
  mkdirSync(path.join(turboDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(turboDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@fsd-turbo/web', dependencies: { react: '^19.0.0' } }, null, 2)
  );

  const turboTree = createFsTree(turboDir);
  installForgekitMonorepo(turboTree, {
    monorepo: 'turbo',
    architecture: 'fsd',
    app: 'apps/web',
  });

  const fsdGate = JSON.parse(readFileSync(path.join(turboDir, 'fsd.gate.json'), 'utf8'));
  assert.equal(fsdGate.src, 'apps/web/src');
  assert.ok(existsSync(path.join(turboDir, 'apps/web/src/pages/home/index.ts')));
  assert.ok(existsSync(path.join(turboDir, 'apps/web/src/pages/home/ui/home.tsx')));
});

void test('CLI --dry-run previews Nx install without writing files to disk', (t) => {
  const tmpDir = makeTempWorkspace('cli-dry');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify({ name: '@dry/repo', private: true }, null, 2)
  );
  writeFileSync(path.join(tmpDir, 'nx.json'), '{}');

  const out = execFileSync(
    process.execPath,
    [
      path.join(repoRoot, 'bin/forgekit.mjs'),
      'init',
      '--cwd',
      tmpDir,
      '--arch',
      'fsd',
      '--dir',
      'packages/ui/forgekit-ui',
      '--dry-run',
    ],
    { encoding: 'utf8' }
  );

  assert.match(out, /\[dry-run\] ForgeKit UI \(nx, arch: fsd\) -> packages\/ui\/forgekit-ui/);
  assert.equal(existsSync(path.join(tmpDir, 'packages/ui/forgekit-ui')), false);
});

void test('forgekit-ui and nx-forgekit-ui versions stay in lockstep', () => {
  const core = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const plugin = JSON.parse(readFileSync(path.join(pluginPkgDir, 'package.json'), 'utf8'));
  const rootGenerators = JSON.parse(readFileSync(path.join(repoRoot, 'generators.json'), 'utf8'));
  const pluginGenerators = JSON.parse(
    readFileSync(path.join(pluginPkgDir, 'generators.json'), 'utf8')
  );
  assert.equal(plugin.version, core.version);
  assert.equal(plugin.dependencies['forgekit-ui'], `^${core.version}`);
  assert.equal(rootGenerators.version, core.version);
  assert.equal(pluginGenerators.version, core.version);
});

void test('feature generator schema binds the second positional to component', () => {
  for (const schemaPath of [
    path.join(repoRoot, 'generators/feature/schema.json'),
    path.join(pluginPkgDir, 'src/generators/feature/schema.json'),
  ]) {
    const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
    assert.deepEqual(schema.properties.feature.$default, { $source: 'argv', index: 0 });
    assert.deepEqual(schema.properties.component.$default, { $source: 'argv', index: 1 });
  }
});

void test('wireConsumingApp patches Nx-style vite.config.mts and is idempotent', (t) => {
  const tmpDir = makeTempWorkspace('vite-wire');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  mkdirSync(path.join(tmpDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@acme/web', dependencies: { react: '^19.0.0' } }, null, 2)
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/vite.config.mts'),
    `/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig(() => ({
  root: import.meta.dirname,
  plugins: [react(), nxViteTsPaths()],
}));
`
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/src/main.tsx'),
    `import App from './app/app';\nimport './styles.css';\n`
  );
  writeFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), ':root { color: black; }\n');

  const tree = createFsTree(tmpDir);
  wireConsumingApp(tree, {
    appDir: 'apps/web',
    libDir: 'libs/ui/forgekit-ui',
    packageName: '@acme/forgekit-ui',
    packageManager: 'npm',
    monorepo: 'nx',
  });
  wireConsumingApp(tree, {
    appDir: 'apps/web',
    libDir: 'libs/ui/forgekit-ui',
    packageName: '@acme/forgekit-ui',
    packageManager: 'npm',
    monorepo: 'nx',
  });

  const viteCfg = readFileSync(path.join(tmpDir, 'apps/web/vite.config.mts'), 'utf8');
  assert.equal([...viteCfg.matchAll(/from ['"]@pandacss\/vite['"]/g)].length, 1);
  assert.match(viteCfg, /plugins:\s*\[pandacss\(\),\s*react\(\)/);
  assert.match(
    readFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), 'utf8'),
    /@layer reset, base, tokens, recipes, utilities;/
  );
});

void test('wireConsumingApp handles object defineConfig, imported CSS, and @import order', (t) => {
  const tmpDir = makeTempWorkspace('vite-edge');
  t.after(() => rmSync(tmpDir, { recursive: true, force: true }));

  mkdirSync(path.join(tmpDir, 'apps/web/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/web/package.json'),
    JSON.stringify({ name: '@acme/web', dependencies: { react: '^19.0.0' } }, null, 2)
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/vite.config.ts'),
    `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: { port: 3000 },
})
`
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/src/main.tsx'),
    `import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')!).render(<App />)
`
  );
  writeFileSync(
    path.join(tmpDir, 'apps/web/src/index.css'),
    `@import './reset.css';\n\n:root { color: black; }\n`
  );
  writeFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), '/* unused */\n');

  const tree = createFsTree(tmpDir);
  wireConsumingApp(tree, {
    appDir: 'apps/web',
    libDir: 'packages/ui/forgekit-ui',
    packageName: '@acme/forgekit-ui',
    packageManager: 'npm',
    monorepo: 'turbo',
  });

  const viteCfg = readFileSync(path.join(tmpDir, 'apps/web/vite.config.ts'), 'utf8');
  assert.match(viteCfg, /from ['"]@pandacss\/vite['"]/);
  assert.match(viteCfg, /plugins:\s*\[pandacss\(\)\]/);
  assert.doesNotMatch(viteCfg, /loadEnv/);
  const importIdx = viteCfg.indexOf("from '@pandacss/vite'");
  const exportIdx = viteCfg.indexOf('export default');
  assert.ok(importIdx !== -1 && importIdx < exportIdx);

  const indexCss = readFileSync(path.join(tmpDir, 'apps/web/src/index.css'), 'utf8');
  assert.match(indexCss, /^@import '\.\/reset\.css';/);
  assert.match(indexCss, /@layer reset, base, tokens, recipes, utilities;/);
  assert.ok(indexCss.indexOf('@import') < indexCss.indexOf('@layer'));
  assert.doesNotMatch(indexCss, /styled-system\/styles\.css/);
  assert.equal(
    readFileSync(path.join(tmpDir, 'apps/web/src/styles.css'), 'utf8').trim(),
    '/* unused */'
  );

  mkdirSync(path.join(tmpDir, 'apps/admin/src'), { recursive: true });
  writeFileSync(
    path.join(tmpDir, 'apps/admin/package.json'),
    JSON.stringify({ name: '@acme/admin' }, null, 2)
  );
  writeFileSync(
    path.join(tmpDir, 'apps/admin/vite.config.ts'),
    `import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(() => {
  const env = loadEnv('development', process.cwd(), '')
  return { plugins: [react()], define: { 'process.env': env } }
})
`
  );
  writeFileSync(path.join(tmpDir, 'apps/admin/src/main.tsx'), `import './styles.css'\n`);
  writeFileSync(path.join(tmpDir, 'apps/admin/src/styles.css'), ':root {}\n');
  const adminTree = createFsTree(tmpDir);
  wireConsumingApp(adminTree, {
    appDir: 'apps/admin',
    libDir: 'packages/ui/forgekit-ui',
    packageName: '@acme/forgekit-ui',
    packageManager: 'npm',
    monorepo: 'turbo',
  });
  const adminVite = readFileSync(path.join(tmpDir, 'apps/admin/vite.config.ts'), 'utf8');
  assert.match(adminVite, /from ['"]@pandacss\/vite['"]/);
  const pandaImportLine = adminVite
    .split('\n')
    .findIndex((line) => line.includes('@pandacss/vite'));
  const exportLine = adminVite.split('\n').findIndex((line) => line.startsWith('export default'));
  assert.ok(pandaImportLine >= 0 && pandaImportLine < exportLine);
  assert.match(adminVite, /plugins:\s*\[pandacss\(\),\s*react\(\)/);
});

void test('turbo gen forgekit-feature accepts feature+component --args without prompting', async () => {
  const registered = new Map();
  registerForgekitGenerators({
    setGenerator(name, config) {
      registered.set(name, config);
    },
  });
  const gen = registered.get('forgekit-feature');
  assert.equal(typeof gen.prompts, 'function');

  assert.deepEqual(
    parseTurboGenArgs(['node', 'turbo', 'gen', 'forgekit-feature', '--args', 'billing', 'invoice-table']),
    ['billing', 'invoice-table']
  );
  assert.deepEqual(
    parseTurboGenArgs([
      'node',
      '/path/to/gen',
      'raw',
      'run',
      '--json',
      JSON.stringify({
        generator_name: 'forgekit-feature',
        config: null,
        root: null,
        args: ['billing', 'invoice-table'],
      }),
    ]),
    ['billing', 'invoice-table']
  );
  assert.deepEqual(
    resolveForgekitFeatureAnswers(
      {},
      ['node', 'turbo', 'gen', 'x', '--args', 'billing', 'invoice-table']
    ),
    { appDir: 'apps/web', feature: 'billing', component: 'invoice-table' }
  );
  assert.deepEqual(
    resolveForgekitFeatureAnswers(
      {},
      ['node', 'turbo', 'gen', 'x', '--args', 'apps/web', 'billing', 'invoice-table']
    ),
    { appDir: 'apps/web', feature: 'billing', component: 'invoice-table' }
  );
  assert.deepEqual(
    resolveForgekitFeatureAnswers({}, ['node', 'turbo', 'gen', 'x', '--args', 'billing']),
    { appDir: 'apps/web', feature: 'billing', component: 'billing' }
  );
  assert.deepEqual(
    resolveForgekitFeatureAnswers(
      {},
      ['node', 'turbo', 'gen', 'x', '--args', 'billing', 'invoice-table', 'apps/web']
    ),
    { appDir: 'apps/web', feature: 'billing', component: 'invoice-table' }
  );
  assert.deepEqual(
    resolveForgekitFeatureAnswers(
      { appDir: 'web', feature: 'billing', component: 'invoice-table' },
      ['node', 'turbo', 'gen', 'forgekit-feature']
    ),
    { appDir: 'web', feature: 'billing', component: 'invoice-table' }
  );

  const prevArgv = process.argv;
  try {
    process.argv = ['node', 'turbo', 'gen', 'forgekit-feature', '--args', 'billing', 'invoice-table'];
    const answers = await gen.prompts({});
    assert.equal(answers.feature, 'billing');
    assert.equal(answers.component, 'invoice-table');
    assert.equal(answers.appDir, 'apps/web');

    process.argv = [
      'node',
      '/path/to/gen',
      'raw',
      'run',
      '--json',
      JSON.stringify({
        generator_name: 'forgekit-feature',
        config: null,
        root: null,
        args: ['billing', 'invoice-table'],
      }),
    ];
    const fromJson = await gen.prompts({});
    assert.equal(fromJson.feature, 'billing');
    assert.equal(fromJson.component, 'invoice-table');
    assert.equal(fromJson.appDir, 'apps/web');
  } finally {
    process.argv = prevArgv;
  }
});
