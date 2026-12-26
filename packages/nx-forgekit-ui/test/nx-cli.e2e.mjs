import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const testDir = path.dirname(fileURLToPath(import.meta.url));
const pluginDir = path.resolve(testDir, '..');
const repoRoot = path.resolve(pluginDir, '../..');
const isWin = process.platform === 'win32';

function quoteWinCmdArg(arg) {
  const str = String(arg);
  if (!/[ \t"&()<>^|]/.test(str)) return str;
  return `"${str.replace(/"/g, '""')}"`;
}

function run(bin, args, cwd, extraEnv = {}) {
  const env = {
    ...process.env,
    NX_DAEMON: 'false',
    CI: 'true',
    ...extraEnv,
  };
  if (isWin && ['npm', 'npx'].includes(bin)) {
    const cmdLine = `"${[quoteWinCmdArg(`${bin}.cmd`), ...args.map(quoteWinCmdArg)].join(' ')}"`;
    return execFileSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', cmdLine], {
      cwd,
      encoding: 'utf8',
      windowsVerbatimArguments: true,
      env,
    });
  }
  return execFileSync(bin, args, {
    cwd,
    encoding: 'utf8',
    env,
  });
}

void test('real Nx CLI executes `nx g nx-forgekit-ui:init` from packed tarballs and registers project graph targets', (t) => {
  const tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'nx-forgekit-cli-e2e-'));
  t.after(() => rmSync(tmpRoot, { recursive: true, force: true }));

  const tarDir = path.join(tmpRoot, 'tarballs');
  const wsDir = path.join(tmpRoot, 'ws');
  mkdirSync(tarDir, { recursive: true });
  mkdirSync(path.join(wsDir, 'apps/web/src'), { recursive: true });

  // 1. Pack both forgekit-ui and nx-forgekit-ui into real npm tarballs
  run('npm', ['pack', '--pack-destination', tarDir], repoRoot);
  run('npm', ['pack', '--pack-destination', tarDir], pluginDir);

  const tarFiles = readdirSync(tarDir);
  const coreTgz = tarFiles.find((f) => f.startsWith('forgekit-ui-'));
  const pluginTgz = tarFiles.find((f) => f.startsWith('nx-forgekit-ui-'));
  assert.ok(coreTgz, 'Expected packed forgekit-ui tarball');
  assert.ok(pluginTgz, 'Expected packed nx-forgekit-ui tarball');

  const coreTgzSpec = `file:${path.join(tarDir, coreTgz).replace(/\\/g, '/')}`;
  const pluginTgzSpec = `file:${path.join(tarDir, pluginTgz).replace(/\\/g, '/')}`;

  // 2. Create a real Nx workspace with nx@24 + packed tarballs
  writeFileSync(
    path.join(wsDir, 'package.json'),
    JSON.stringify(
      {
        name: '@e2e/platform',
        version: '0.0.0',
        private: true,
        workspaces: ['apps/*', 'libs/*'],
        dependencies: {
          'forgekit-ui': coreTgzSpec,
        },
        devDependencies: {
          nx: '^24.1.1',
          'nx-forgekit-ui': pluginTgzSpec,
        },
      },
      null,
      2
    )
  );
  writeFileSync(path.join(wsDir, 'nx.json'), JSON.stringify({ targetDefaults: {} }, null, 2));
  writeFileSync(
    path.join(wsDir, 'apps/web/package.json'),
    JSON.stringify(
      {
        name: '@e2e/web',
        private: true,
        dependencies: { react: '^19.0.0' },
      },
      null,
      2
    )
  );
  writeFileSync(
    path.join(wsDir, 'apps/web/project.json'),
    JSON.stringify({ name: 'web', projectType: 'application', sourceRoot: 'apps/web/src' }, null, 2)
  );
  writeFileSync(
    path.join(wsDir, 'apps/web/vite.config.mts'),
    `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  plugins: [react()],
}));
`
  );
  writeFileSync(
    path.join(wsDir, 'apps/web/src/main.tsx'),
    `import './styles.css';\n`
  );
  writeFileSync(path.join(wsDir, 'apps/web/src/styles.css'), 'body { margin: 0; }\n');

  run('npm', ['install', '--no-audit', '--no-fund'], wsDir);

  // 3. Execute real `nx g nx-forgekit-ui:init` and `nx g nx-forgekit-ui:feature`
  run(
    'npx',
    [
      'nx',
      'g',
      'nx-forgekit-ui:init',
      '--architecture=feature-based',
      '--directory=libs/ui/forgekit-ui',
      '--app=apps/web',
      '--skipInstall',
      '--skipCodegen',
      '--skipFormat',
      '--no-interactive',
    ],
    wsDir
  );

  run(
    'npx',
    [
      'nx',
      'g',
      'nx-forgekit-ui:feature',
      '--app=apps/web',
      '--feature=billing',
      '--component=invoice-card',
      '--skipFormat',
      '--no-interactive',
    ],
    wsDir
  );

  run(
    'npx',
    [
      'nx',
      'g',
      'nx-forgekit-ui:feature',
      'payments',
      'invoice-table',
      '--app=apps/web',
      '--skipFormat',
      '--no-interactive',
    ],
    wsDir
  );
  assert.ok(
    existsSync(path.join(wsDir, 'apps/web/src/features/payments/invoice-table/invoice-table.tsx')),
    'Expected positional feature+component args to scaffold invoice-table'
  );

  // 4. Query real Nx project graph via `nx show project`
  const projectJsonRaw = run(
    'npx',
    ['nx', 'show', 'project', '@e2e/forgekit-ui', '--json'],
    wsDir
  );
  const projectMeta = JSON.parse(projectJsonRaw);
  assert.equal(projectMeta.name, '@e2e/forgekit-ui');
  for (const target of ['codegen', 'panda-css', 'storybook', 'build-storybook', 'typecheck', 'lint']) {
    assert.ok(projectMeta.targets[target], `Expected Nx target "${target}" on @e2e/forgekit-ui`);
  }

  // 5. Verify clean 3-line exports and passing feature-based architecture validation
  const libPkg = JSON.parse(readFileSync(path.join(wsDir, 'libs/ui/forgekit-ui/package.json'), 'utf8'));
  assert.deepEqual(Object.keys(libPkg.exports), ['.', './blocks', './styles.css']);
  assert.ok(existsSync(path.join(wsDir, 'libs/ui/forgekit-ui/src/components/button/button.tsx')));
  assert.ok(existsSync(path.join(wsDir, 'libs/ui/forgekit-ui/src/blocks/ai-chat-workspace/ai-chat-workspace.tsx')));
  assert.match(
    readFileSync(path.join(wsDir, 'apps/web/vite.config.mts'), 'utf8'),
    /plugins:\s*\[pandacss\(\)/
  );
  assert.match(
    readFileSync(path.join(wsDir, 'apps/web/src/styles.css'), 'utf8'),
    /@layer reset, base, tokens, recipes, utilities;/
  );

  const archOut = execFileSync(
    process.execPath,
    [
      path.join(wsDir, '.agents/skills/feature-based-architecture/scripts/validate.mjs'),
      path.join(wsDir, 'apps/web/src/features/overview'),
      path.join(wsDir, 'apps/web/src/features/billing'),
      path.join(wsDir, 'apps/web/src/features/payments'),
    ],
    { cwd: wsDir, encoding: 'utf8' }
  );
  assert.match(archOut, /OK feature-based architecture/);
});
