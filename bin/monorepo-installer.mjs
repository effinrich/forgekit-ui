import { execFileSync } from 'node:child_process';
import {
    existsSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    statSync,
    writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function resolveForgekitPkgRoot() {
  if (typeof import.meta?.url === 'string' && import.meta.url) {
    const candidate = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
    if (existsSync(path.join(candidate, 'public/kit-sources.json'))) {
      return candidate;
    }
  }
  // Fallback when bundled to CJS by @turbo/gen's esbuild loader (where import.meta.url is undefined)
  const roots = [process.cwd()];
  if (typeof __dirname === 'string') roots.push(__dirname);
  for (const base of roots) {
    let dir = path.resolve(base);
    for (let depth = 0; depth < 6; depth += 1) {
      const inNodeModules = path.join(dir, 'node_modules/forgekit-ui');
      if (existsSync(path.join(inNodeModules, 'public/kit-sources.json'))) {
        return inNodeModules;
      }
      if (existsSync(path.join(dir, 'public/kit-sources.json'))) {
        return dir;
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return process.cwd();
}

const pkgRoot = resolveForgekitPkgRoot();

function defaultForgekitSpec() {
  try {
    const pkg = JSON.parse(readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));
    if (pkg?.version) return `^${pkg.version}`;
  } catch {
    // ignore
  }
  return '^0.2.3';
}

function normalizeRelPath(p) {
  return String(p || '')
    .replace(/\\/g, '/')
    .replace(/^\.?\//, '')
    .replace(/\/+$/, '');
}

export function loadKitSources() {
  const manifestPath = path.join(pkgRoot, 'public/kit-sources.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`ForgeKit kit-sources.json not found at ${manifestPath}`);
  }
  return JSON.parse(readFileSync(manifestPath, 'utf8'));
}

export function loadBlockSources() {
  const manifestPath = path.join(pkgRoot, 'public/block-sources.json');
  return JSON.parse(readFileSync(manifestPath, 'utf8'));
}

export function loadArchPresets() {
  const manifestPath = path.join(pkgRoot, 'public/arch-presets.json');
  return JSON.parse(readFileSync(manifestPath, 'utf8'));
}

export function normalizeArchitecture(raw = 'default') {
  const norm = (typeof raw === 'string' ? raw : 'default').trim().toLowerCase();
  if (!norm || norm === 'default' || norm === 'none' || norm === 'standard') {
    return 'default';
  }
  if (norm === 'feature-based' || norm === 'feature' || norm === 'features' || norm === 'fba') {
    return 'feature-based';
  }
  if (norm === 'fsd' || norm === 'feature-sliced' || norm === 'feature-sliced-design') {
    return 'fsd';
  }
  throw new Error(
    `Unknown architecture "${raw}". Expected one of: default, feature-based, fsd.`
  );
}

export function loadSkillMarkdown() {
  const rootSkill = path.join(pkgRoot, 'SKILL.md');
  const pubSkill = path.join(pkgRoot, 'public/SKILL.md');
  return readFileSync(existsSync(rootSkill) ? rootSkill : pubSkill, 'utf8');
}

/**
 * Disk-backed Tree adapter matching @nx/devkit's Tree interface (`root`, `exists`,
 * `read`, `write`, `children`, `isFile`), with first-class `dryRun` tracking.
 */
export function createFsTree(rootDir, { dryRun = false } = {}) {
  const absRoot = path.resolve(rootDir);
  const staged = new Map();
  const changes = [];

  function toAbs(rel) {
    return path.join(absRoot, rel);
  }

  return {
    root: absRoot,
    dryRun,
    changes,
    exists(filePath) {
      const rel = normalizeRelPath(filePath);
      if (staged.has(rel)) return true;
      return existsSync(toAbs(rel));
    },
    read(filePath, encoding) {
      const rel = normalizeRelPath(filePath);
      if (staged.has(rel)) {
        const val = staged.get(rel);
        return encoding ? val : Buffer.from(val, 'utf8');
      }
      const abs = toAbs(rel);
      if (!existsSync(abs) || !statSync(abs).isFile()) return null;
      return encoding ? readFileSync(abs, encoding) : readFileSync(abs);
    },
    write(filePath, content) {
      const rel = normalizeRelPath(filePath);
      const str = typeof content === 'string' ? content : Buffer.from(content).toString('utf8');
      const existed = staged.has(rel) || existsSync(toAbs(rel));
      if (staged.get(rel) === str) return;
      if (!staged.has(rel) && existsSync(toAbs(rel)) && statSync(toAbs(rel)).isFile()) {
        if (readFileSync(toAbs(rel), 'utf8') === str) return;
      }
      staged.set(rel, str);
      changes.push({ type: existed ? 'UPDATE' : 'CREATE', path: rel });
      if (!dryRun) {
        const abs = toAbs(rel);
        mkdirSync(path.dirname(abs), { recursive: true });
        writeFileSync(abs, str, 'utf8');
      }
    },
    children(dirPath) {
      const relDir = normalizeRelPath(dirPath);
      const names = new Set();
      const absDir = relDir ? toAbs(relDir) : absRoot;
      if (existsSync(absDir) && statSync(absDir).isDirectory()) {
        for (const entry of readdirSync(absDir)) {
          names.add(entry);
        }
      }
      const prefix = relDir ? `${relDir}/` : '';
      for (const key of staged.keys()) {
        if (!prefix || key.startsWith(prefix)) {
          const rest = prefix ? key.slice(prefix.length) : key;
          const first = rest.split('/')[0];
          if (first) names.add(first);
        }
      }
      return [...names].toSorted((a, b) => a.localeCompare(b));
    },
    isFile(filePath) {
      const rel = normalizeRelPath(filePath);
      if (staged.has(rel)) return true;
      const abs = toAbs(rel);
      return existsSync(abs) && statSync(abs).isFile();
    },
  };
}

function readTreeText(tree, relPath) {
  const raw = tree.read(relPath, 'utf-8');
  if (raw == null) return null;
  return typeof raw === 'string' ? raw : Buffer.from(raw).toString('utf8');
}

function readTreeJson(tree, relPath) {
  const text = readTreeText(tree, relPath);
  if (!text) return null;
  return JSON.parse(text);
}

function sortRecordKeys(rec) {
  if (!rec || typeof rec !== 'object' || Array.isArray(rec)) return rec;
  return Object.fromEntries(
    Object.entries(rec).toSorted(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  );
}

function writeTreeJson(tree, relPath, obj) {
  if (relPath.endsWith('package.json') && obj && typeof obj === 'object') {
    if (obj.dependencies) obj.dependencies = sortRecordKeys(obj.dependencies);
    if (obj.devDependencies) obj.devDependencies = sortRecordKeys(obj.devDependencies);
    if (obj.peerDependencies) obj.peerDependencies = sortRecordKeys(obj.peerDependencies);
  }
  tree.write(relPath, `${JSON.stringify(obj, null, 2)}\n`);
}

export function detectMonorepo(tree, requested = 'auto') {
  const norm = (typeof requested === 'string' ? requested : 'auto').toLowerCase();
  if (norm === 'nx') return 'nx';
  if (norm === 'turbo' || norm === 'turborepo') return 'turbo';
  if (tree.exists('nx.json')) return 'nx';
  if (tree.exists('turbo.json')) return 'turbo';
  throw new Error(
    'Could not auto-detect monorepo type (neither nx.json nor turbo.json found). Pass --monorepo nx or --monorepo turbo.'
  );
}

export function detectPackageManager(tree, requested) {
  if (requested && ['npm', 'pnpm', 'yarn', 'bun'].includes(requested)) {
    return requested;
  }
  const rootPkg = readTreeJson(tree, 'package.json');
  const pmField = typeof rootPkg?.packageManager === 'string' ? rootPkg.packageManager : '';
  if (pmField.startsWith('bun@')) return 'bun';
  if (pmField.startsWith('pnpm@')) return 'pnpm';
  if (pmField.startsWith('yarn@')) return 'yarn';
  if (pmField.startsWith('npm@')) return 'npm';
  if (tree.exists('bun.lock') || tree.exists('bun.lockb')) return 'bun';
  if (tree.exists('pnpm-lock.yaml') || tree.exists('pnpm-workspace.yaml')) return 'pnpm';
  if (tree.exists('yarn.lock')) return 'yarn';
  return 'npm';
}

export function workspaceDependencyRange(packageManager) {
  if (packageManager === 'pnpm' || packageManager === 'bun') return 'workspace:*';
  if (packageManager === 'yarn') return 'workspace:^';
  return '*';
}

function parsePnpmCatalogKeys(tree) {
  const keys = new Set();
  const pnpmWs = readTreeText(tree, 'pnpm-workspace.yaml');
  if (!pnpmWs) return keys;
  let inCatalog = false;
  for (const line of pnpmWs.split(/\r?\n/)) {
    if (/^catalog\s*:/.test(line)) {
      inCatalog = true;
      continue;
    }
    if (inCatalog && /^[a-zA-Z0-9_-]+\s*:/.test(line)) {
      inCatalog = false;
      continue;
    }
    if (!inCatalog) continue;
    const m = /^\s+['"]?(@?[a-zA-Z0-9._/-]+)['"]?\s*:\s*\S+/.exec(line);
    if (m) keys.add(m[1]);
  }
  return keys;
}

function collectWorkspaceDependencySpecs(tree, packageManager) {
  const specs = {};
  const sharedKeys = [
    'react',
    'react-dom',
    '@types/react',
    '@types/react-dom',
    'typescript',
    'vite',
    '@vitejs/plugin-react',
    '@pandacss/dev',
    '@ark-ui/react',
    'lucide-react',
  ];

  if (tree.exists('apps')) {
    for (const child of tree.children('apps')) {
      const appPkg = readTreeJson(tree, `apps/${child}/package.json`);
      if (!appPkg) continue;
      const merged = { ...appPkg.devDependencies, ...appPkg.dependencies };
      for (const key of sharedKeys) {
        const val = merged[key];
        if (typeof val === 'string' && !val.startsWith('workspace:') && !specs[key]) {
          specs[key] = val;
        }
      }
    }
  }

  const rootPkg = readTreeJson(tree, 'package.json') || {};
  const rootMerged = { ...rootPkg.devDependencies, ...rootPkg.dependencies };
  for (const [key, val] of Object.entries(rootMerged)) {
    if (typeof val === 'string' && !val.startsWith('workspace:')) {
      specs[key] = val;
    }
  }

  if (packageManager === 'pnpm') {
    for (const catKey of parsePnpmCatalogKeys(tree)) {
      specs[catKey] = 'catalog:';
    }
  }

  return specs;
}

function extractWorkspaceGlobs(tree) {
  const globs = [];
  const rootPkg = readTreeJson(tree, 'package.json');
  if (Array.isArray(rootPkg?.workspaces)) {
    globs.push(...rootPkg.workspaces);
  } else if (Array.isArray(rootPkg?.workspaces?.packages)) {
    globs.push(...rootPkg.workspaces.packages);
  }
  const pnpmWs = readTreeText(tree, 'pnpm-workspace.yaml');
  if (pnpmWs) {
    let inPackages = false;
    for (const line of pnpmWs.split(/\r?\n/)) {
      if (/^packages\s*:/.test(line)) {
        inPackages = true;
        continue;
      }
      if (inPackages && /^[a-zA-Z0-9_-]+\s*:/.test(line)) {
        inPackages = false;
        continue;
      }
      if (!inPackages) continue;
      const m = /^\s*-\s*['"]?([^'"#]+?)['"]?\s*$/.exec(line);
      if (m) globs.push(m[1].trim());
    }
  }
  return globs;
}

function globMatchesPath(globPattern, targetPosix) {
  const normGlob = normalizeRelPath(globPattern);
  const normTarget = normalizeRelPath(targetPosix);
  if (normGlob === normTarget) return true;
  if (normGlob.endsWith('/**')) {
    const base = normGlob.slice(0, -3);
    return normTarget === base || normTarget.startsWith(`${base}/`);
  }
  if (normGlob.endsWith('/*')) {
    const base = normGlob.slice(0, -2);
    if (!normTarget.startsWith(`${base}/`)) return false;
    const rest = normTarget.slice(base.length + 1);
    return !rest.includes('/');
  }
  return false;
}

export function resolveLibraryDirectory(tree, monorepo, requestedDir) {
  if (requestedDir) return normalizeRelPath(requestedDir);
  if (monorepo === 'turbo') {
    return tree.exists('packages/ui/package.json') && !tree.exists('packages/ui/forgekit-ui/package.json')
      ? 'packages/forgekit-ui'
      : 'packages/ui/forgekit-ui';
  }
  const globs = extractWorkspaceGlobs(tree);
  const usesPackages =
    globs.some((g) => normalizeRelPath(g).startsWith('packages/')) ||
    (tree.exists('packages') && !tree.exists('libs'));
  if (usesPackages) {
    return tree.exists('packages/ui/package.json') && !tree.exists('packages/ui/forgekit-ui/package.json')
      ? 'packages/forgekit-ui'
      : 'packages/ui/forgekit-ui';
  }
  return 'libs/ui/forgekit-ui';
}

export function resolvePackageName(tree, requestedName) {
  if (requestedName) return requestedName.trim();
  const rootPkg = readTreeJson(tree, 'package.json');
  const rawName = typeof rootPkg?.name === 'string' ? rootPkg.name.trim() : '';
  if (rawName.startsWith('@') && rawName.includes('/')) {
    const scope = rawName.split('/')[0];
    return `${scope}/forgekit-ui`;
  }
  const clean = rawName
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (clean && !['root', 'source', 'workspace', 'monorepo'].includes(clean)) {
    return `@${clean}/forgekit-ui`;
  }
  return '@workspace/forgekit-ui';
}

function ensureWorkspaceCoversLibrary(tree, libDir, packageManager) {
  const globs = extractWorkspaceGlobs(tree);
  if (globs.some((g) => globMatchesPath(g, libDir))) {
    return;
  }
  const parentDir = path.posix.dirname(libDir);
  const globToAdd = parentDir && parentDir !== '.' ? `${parentDir}/*` : libDir;

  if (tree.exists('pnpm-workspace.yaml')) {
    const current = readTreeText(tree, 'pnpm-workspace.yaml') || 'packages:\n';
    const lines = current.split(/\r?\n/);
    let inPackages = false;
    let insertIdx = -1;
    for (let i = 0; i < lines.length; i += 1) {
      if (/^packages\s*:/.test(lines[i])) {
        inPackages = true;
        insertIdx = i + 1;
        continue;
      }
      if (inPackages) {
        if (/^[a-zA-Z0-9_-]+\s*:/.test(lines[i])) {
          break;
        }
        if (/^\s*-\s*/.test(lines[i])) {
          insertIdx = i + 1;
        }
      }
    }
    if (insertIdx !== -1) {
      lines.splice(insertIdx, 0, `  - '${globToAdd}'`);
      tree.write('pnpm-workspace.yaml', `${lines.join('\n').trimEnd()}\n`);
    } else {
      tree.write('pnpm-workspace.yaml', `packages:\n  - '${globToAdd}'\n${current}`);
    }
    return;
  }

  const rootPkg = readTreeJson(tree, 'package.json');
  if (rootPkg) {
    if (Array.isArray(rootPkg.workspaces)) {
      rootPkg.workspaces.push(globToAdd);
    } else if (rootPkg.workspaces && Array.isArray(rootPkg.workspaces.packages)) {
      rootPkg.workspaces.packages.push(globToAdd);
    } else if (packageManager === 'pnpm') {
      tree.write('pnpm-workspace.yaml', `packages:\n  - 'apps/*'\n  - 'packages/*'\n  - '${globToAdd}'\n`);
      return;
    } else {
      const top = libDir.split('/')[0];
      rootPkg.workspaces = Array.from(new Set(['apps/*', `${top}/*`, globToAdd]));
    }
    writeTreeJson(tree, 'package.json', rootPkg);
  }
}

function updateTsconfigBaseIfPresent(tree, libDir, packageName) {
  for (const candidate of ['tsconfig.base.json', 'tsconfig.json']) {
    if (!tree.exists(candidate)) continue;
    const raw = readTreeText(tree, candidate);
    if (!raw) continue;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      continue;
    }
    // Only add path aliases when the workspace already uses compilerOptions.paths
    // (classic integrated Nx). Modern workspace-package / TS project-reference repos
    // resolve via package.json exports and would hit TS6059 if paths were injected.
    if (!parsed?.compilerOptions?.paths) {
      continue;
    }
    parsed.compilerOptions.paths[packageName] = [`${libDir}/src/index.ts`];
    parsed.compilerOptions.paths[`${packageName}/blocks`] = [`${libDir}/src/blocks/index.ts`];
    writeTreeJson(tree, candidate, parsed);
    break;
  }
}

function buildLibraryPandaConfig() {
  return `import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  designSystem: "@forgekit/ui",
  jsxFramework: "react",
  outExtension: "js",
  include: ["src/**/*.{ts,tsx}", ".storybook/**/*.{ts,tsx}"],
  exclude: [],
  outdir: "styled-system"
})
`;
}

function buildStorybookPandaConfig() {
  return `import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  designSystem: "@forgekit/ui",
  jsxFramework: "react",
  outExtension: "js",
  include: ["src/**/*.{ts,tsx}", ".storybook/**/*.{ts,tsx}"],
  exclude: [],
  staticCss: {
    recipes: "*"
  },
  outdir: "styled-system"
})
`;
}

function buildLibraryPackageJson({
  packageName,
  libDir,
  rootDeps = {},
  forgekitSpec = defaultForgekitSpec(),
}) {
  const relRoot = path.posix.relative(libDir, '.') || '.';
  const pick = (pkg, fallback) => rootDeps[pkg] || fallback;
  return {
    name: packageName,
    version: '0.1.0',
    private: true,
    type: 'module',
    sideEffects: ['**/*.css'],
    exports: {
      '.': './src/index.ts',
      './blocks': './src/blocks/index.ts',
      './styles.css': './src/styles/styles.css',
    },
    scripts: {
      codegen: 'panda codegen',
      'panda:css': 'panda cssgen -c panda.storybook.config.ts --outfile src/styles/panda.css',
      storybook: 'storybook dev -p 6006',
      'build-storybook': 'storybook build --stats-json',
      'chromatic-build': 'storybook build --stats-json',
      chromatic: `chromatic --config-file ${relRoot}/chromatic.config.json`,
      typecheck: 'tsc --noEmit',
      lint: 'oxlint --deny-warnings src .storybook',
      format: 'oxfmt src .storybook',
    },
    dependencies: {
      '@ark-ui/react': pick('@ark-ui/react', '^5.40.3'),
      'forgekit-ui': forgekitSpec,
      'lucide-react': pick('lucide-react', '^0.546.0'),
    },
    devDependencies: {
      '@pandacss/dev': pick('@pandacss/dev', '^2.7.0'),
      '@storybook/addon-a11y': pick('@storybook/addon-a11y', '^11.0.5'),
      '@storybook/addon-docs': pick('@storybook/addon-docs', '^11.0.5'),
      '@storybook/react-vite': pick('@storybook/react-vite', '^11.0.5'),
      '@types/react': pick('@types/react', '^19.2.0'),
      '@types/react-dom': pick('@types/react-dom', '^19.2.0'),
      '@vitejs/plugin-react': pick('@vitejs/plugin-react', '^6.3.1'),
      chromatic: pick('chromatic', '^18.19.1'),
      oxfmt: pick('oxfmt', '^0.82.0'),
      oxlint: pick('oxlint', '^1.97.0'),
      react: pick('react', '^19.2.0'),
      'react-dom': pick('react-dom', '^19.2.0'),
      storybook: pick('storybook', '^11.0.5'),
      typescript: pick('typescript', '^5.9.3'),
      vite: pick('vite', '^8.4.2'),
    },
    peerDependencies: {
      react: '^19.0.0',
      'react-dom': '^19.0.0',
    },
  };
}

function buildLibraryOxlintConfig() {
  return {
    plugins: ['react', 'typescript', 'jsx-a11y'],
    rules: {
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'react/no-multi-comp': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/forbid-dom-props': ['error', { forbid: ['style'] }],
      'react/forbid-component-props': ['error', { forbid: ['style'] }],
    },
    ignorePatterns: ['styled-system', 'dist', 'storybook-static', 'node_modules'],
  };
}

function buildLibraryTsconfig({ composite = false } = {}) {
  if (composite) {
    return {
      include: ['src/**/*.ts', 'src/**/*.tsx', 'styled-system/**/*.d.ts'],
      exclude: [
        'src/**/*.stories.ts',
        'src/**/*.stories.tsx',
        'out-tsc',
        'dist',
        'storybook-static',
      ],
      compilerOptions: {
        composite: true,
        declaration: true,
        declarationMap: true,
        emitDeclarationOnly: true,
        outDir: 'out-tsc',
        tsBuildInfoFile: 'out-tsc/tsconfig.tsbuildinfo',
        target: 'ES2022',
        jsx: 'react-jsx',
        module: 'ESNext',
        lib: ['ES2023', 'DOM', 'DOM.Iterable'],
        types: ['vite/client'],
        moduleResolution: 'bundler',
        verbatimModuleSyntax: false,
        skipLibCheck: true,
        strict: true,
      },
    };
  }

  return {
    include: [
      'src/**/*.ts',
      'src/**/*.tsx',
      '.storybook/**/*.ts',
      '.storybook/**/*.tsx',
      'styled-system/**/*.d.ts',
    ],
    compilerOptions: {
      target: 'ES2022',
      jsx: 'react-jsx',
      module: 'ESNext',
      lib: ['ES2023', 'DOM', 'DOM.Iterable'],
      types: ['vite/client'],
      moduleResolution: 'bundler',
      allowImportingTsExtensions: true,
      verbatimModuleSyntax: false,
      noEmit: true,
      skipLibCheck: true,
      strict: true,
    },
  };
}

function buildLibraryReadme({ packageName, libDir, monorepo }) {
  const runnerHint =
    monorepo === 'nx'
      ? `npx nx run ${packageName}:storybook`
      : `npx turbo run storybook --filter=${packageName}`;
  const codegenHint =
    monorepo === 'nx'
      ? `npx nx run ${packageName}:codegen`
      : `npx turbo run codegen --filter=${packageName}`;
  const relFromSampleApp = path.posix.relative('apps/web', libDir);

  return `# ${packageName}

Open-code ForgeKit UI design-system workspace package (85 Ark UI v5 + Panda CSS v2 components, 10 Page Blocks, dual Obsidian Dark / Alabaster Light semantic theme, and colocated Storybook).

## Consuming in Monorepo Apps (Panda CSS v2 \`designSystem\`)

Configure consuming apps with \`designSystem: "@forgekit/ui"\` and scan this package's \`src/\` folder so local edits to open-code components extract automatically without listing \`"forgekit-ui"\` in \`include\`:

\`\`\`ts
import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  designSystem: "@forgekit/ui",
  include: ["src/**/*.{ts,tsx}", "${relFromSampleApp}/src/**/*.{ts,tsx}"],
  exclude: ["${relFromSampleApp}/src/**/*.stories.{ts,tsx}"],
  outdir: "styled-system",
  jsxFramework: "react"
})
\`\`\`

Import components and blocks by workspace package name:

\`\`\`tsx
import { Button, Card } from "${packageName}"
import { AiChatWorkspace } from "${packageName}/blocks"
\`\`\`

\`init --app\` / \`wire-app\` add \`pandacss()\` from \`@pandacss/vite\` to the app Vite config (\`vite.config.mts\` / \`.ts\`) and declare Panda CSS layers in the app stylesheet. The plugin injects generated CSS during \`dev\` and \`build\`.

If an app does **not** run Panda CSS, import the prebuilt stylesheet instead:

\`\`\`ts
import "${packageName}/styles.css"
\`\`\`

## Commands

- Run Panda CSS v2 codegen: \`${codegenHint}\`
- Launch colocated Storybook (\`${libDir}/.storybook\`): \`${runnerHint}\`
- Chromatic config lives at the monorepo root (\`chromatic.config.json\` with \`onlyChanged: true\` and \`exitOnceUploaded: true\`). Set \`CHROMATIC_PROJECT_TOKEN\` in CI environment variables.
`;
}

function ensureChromaticRootConfig(tree, libDir) {
  if (tree.exists('chromatic.config.json')) return;
  writeTreeJson(tree, 'chromatic.config.json', {
    $schema: 'https://www.chromatic.com/config-file.schema.json',
    onlyChanged: true,
    zip: true,
    storybookBaseDir: libDir,
    storybookConfigDir: '.storybook',
    buildScriptName: 'chromatic-build',
    exitOnceUploaded: true,
  });
}

function configureNxWorkspace(tree, { libDir, packageName, composite = false }) {
  const projectJsonPath = `${libDir}/project.json`;
  writeTreeJson(tree, projectJsonPath, {
    name: packageName,
    $schema: `${path.posix.relative(libDir, '.')}/node_modules/nx/schemas/project-schema.json`,
    sourceRoot: `${libDir}/src`,
    projectType: 'library',
    tags: ['scope:shared', 'type:ui'],
    targets: {
      codegen: {
        command: 'panda codegen',
        options: { cwd: libDir },
        cache: true,
        outputs: ['{projectRoot}/styled-system'],
      },
      'panda-css': {
        command: 'panda cssgen -c panda.storybook.config.ts --outfile src/styles/panda.css',
        options: { cwd: libDir },
        cache: true,
        outputs: ['{projectRoot}/src/styles/panda.css'],
      },
      storybook: {
        command: 'storybook dev -p 6006',
        options: { cwd: libDir },
        dependsOn: ['codegen', 'panda-css'],
        cache: false,
        continuous: true,
      },
      'build-storybook': {
        command: 'storybook build --stats-json',
        options: { cwd: libDir },
        dependsOn: ['codegen', 'panda-css'],
        cache: true,
        outputs: ['{projectRoot}/storybook-static'],
      },
      chromatic: {
        command: `chromatic --config-file ${path.posix.relative(libDir, '.')}/chromatic.config.json`,
        options: { cwd: libDir },
        dependsOn: ['codegen', 'panda-css'],
        cache: false,
      },
      typecheck: {
        command: composite ? 'tsc --build tsconfig.json' : 'tsc --noEmit',
        options: { cwd: libDir },
        dependsOn: ['codegen'],
        cache: true,
      },
      lint: {
        command: 'oxlint --deny-warnings src .storybook',
        options: { cwd: libDir },
        dependsOn: ['codegen'],
        cache: true,
      },
    },
  });

  const nxJson = readTreeJson(tree, 'nx.json') || {};
  nxJson.targetDefaults ??= {};
  nxJson.targetDefaults.codegen ??= {
    cache: true,
    dependsOn: ['^codegen'],
    outputs: ['{projectRoot}/styled-system'],
  };
  for (const targetName of ['build', 'typecheck', 'test', 'lint']) {
    const existing = nxJson.targetDefaults[targetName] ?? {};
    const deps = Array.isArray(existing.dependsOn) ? [...existing.dependsOn] : [];
    if (!deps.includes('^codegen')) {
      deps.push('^codegen');
    }
    nxJson.targetDefaults[targetName] = {
      ...existing,
      dependsOn: deps,
    };
  }
  writeTreeJson(tree, 'nx.json', nxJson);
}

function buildTurboGeneratorConfig({ libDir, packageName }) {
  return `import type { PlopTypes } from "@turbo/gen"
import { registerForgekitGenerators } from "forgekit-ui/turbo"

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  registerForgekitGenerators(plop, {
    libraryDir: "${libDir}",
    packageName: "${packageName}"
  })
}
`;
}

function configureTurboWorkspace(tree, { libDir, packageName, forgekitSpec = defaultForgekitSpec() }) {
  const turboJson = readTreeJson(tree, 'turbo.json') || {
    $schema: 'https://turbo.build/schema.json',
    tasks: {},
  };
  const tasksKey = turboJson.pipeline && !turboJson.tasks ? 'pipeline' : 'tasks';
  turboJson[tasksKey] ??= {};
  const tasks = turboJson[tasksKey];

  tasks.codegen ??= {
    dependsOn: ['^codegen'],
    outputs: ['styled-system/**'],
  };
  tasks['panda:css'] ??= {
    outputs: ['src/styles/panda.css'],
  };
  tasks.storybook ??= {
    dependsOn: ['codegen', 'panda:css'],
    cache: false,
    persistent: true,
  };
  tasks['build-storybook'] = {
    ...tasks['build-storybook'],
    dependsOn: Array.from(
      new Set([...(tasks['build-storybook']?.dependsOn || []), 'codegen', 'panda:css'])
    ),
    outputs: tasks['build-storybook']?.outputs || ['storybook-static/**'],
  };
  tasks.chromatic ??= {
    cache: false,
    env: ['CHROMATIC_PROJECT_TOKEN'],
  };

  for (const taskName of ['build', 'typecheck', 'lint', 'test']) {
    const current = tasks[taskName] || {};
    const deps = Array.isArray(current.dependsOn) ? [...current.dependsOn] : [];
    if (!deps.includes('^codegen')) {
      deps.push('^codegen');
    }
    tasks[taskName] = {
      ...current,
      dependsOn: deps,
    };
  }
  writeTreeJson(tree, 'turbo.json', turboJson);

  const rootPkg = readTreeJson(tree, 'package.json');
  if (rootPkg) {
    rootPkg.scripts ??= {};
    rootPkg.scripts.codegen ??= 'turbo run codegen';
    rootPkg.scripts.storybook ??= 'turbo run storybook';
    rootPkg.scripts['build-storybook'] ??= 'turbo run build-storybook';
    rootPkg.scripts.chromatic ??= `turbo run chromatic --filter=${packageName}`;
    rootPkg.devDependencies ??= {};
    rootPkg.devDependencies['@turbo/gen'] ??= '^2.11.14';
    rootPkg.devDependencies['forgekit-ui'] ??= forgekitSpec;
    writeTreeJson(tree, 'package.json', rootPkg);
  }

  const turboGenPath = 'turbo/generators/config.ts';
  if (!tree.exists(turboGenPath)) {
    tree.write(turboGenPath, buildTurboGeneratorConfig({ libDir, packageName }));
  }
}

export const VITE_CONFIG_FILES = [
  'vite.config.mts',
  'vite.config.ts',
  'vite.config.mjs',
  'vite.config.js',
  'vite.config.cts',
  'vite.config.cjs',
];

const APP_CSS_CANDIDATES = [
  'src/styles.css',
  'src/index.css',
  'src/global.css',
  'src/globals.css',
  'src/app/globals.css',
  'src/app/global.css',
  'styles.css',
];

const APP_ENTRY_CANDIDATES = [
  'src/main.tsx',
  'src/main.jsx',
  'src/main.ts',
  'src/main.js',
  'src/index.tsx',
  'src/index.jsx',
  'src/app/layout.tsx',
  'src/app/layout.jsx',
  'src/app.tsx',
  'src/App.tsx',
];

const PANDA_CSS_LAYER = '@layer reset, base, tokens, recipes, utilities;';

function findExistingTreeFile(tree, appDir, names) {
  for (const name of names) {
    const rel = `${appDir}/${name}`;
    if (tree.exists(rel)) return rel;
  }
  return null;
}

function isEsmImportLine(trimmed) {
  return (
    trimmed.startsWith('import ') ||
    trimmed.startsWith('import{') ||
    trimmed.startsWith('import type')
  );
}

function insertAfterLastImport(source, statement) {
  const lines = source.split('\n');
  let lastImport = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (isEsmImportLine(trimmed)) {
      let end = i;
      const complete =
        lines[i].includes(';') || /from\s+['"][^'"]+['"]\s*;?\s*$/.test(lines[i]);
      if (!complete) {
        while (end + 1 < lines.length && /^\s/.test(lines[end + 1]) && lines[end + 1].trim() !== '') {
          end += 1;
          if (lines[end].includes(';')) break;
        }
      }
      lastImport = end;
      i = end;
    } else if (/^(?:const|let|var)\s+.*=\s*require\s*\(/.test(trimmed)) {
      lastImport = i;
    }
  }
  const line = statement.replace(/\n+$/, '');
  if (lastImport >= 0) {
    lines.splice(lastImport + 1, 0, line);
    return lines.join('\n');
  }
  let insertAt = 0;
  while (
    insertAt < lines.length &&
    (lines[insertAt].startsWith('///') ||
      lines[insertAt].startsWith('//') ||
      lines[insertAt].trim() === '')
  ) {
    insertAt += 1;
  }
  lines.splice(insertAt, 0, line);
  return lines.join('\n');
}

function insertPandaVitePluginCall(source) {
  if (/\bpandacss\s*\(/.test(source)) return source;
  const pluginsIdx = source.search(/\bplugins\s*:\s*\[/);
  if (pluginsIdx === -1) {
    const objectOpen = source.search(
      /defineConfig\s*\(\s*(?:(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*\(\s*)?\{/
    );
    if (objectOpen !== -1) {
      const brace = source.indexOf('{', objectOpen);
      if (brace !== -1) {
        return `${source.slice(0, brace + 1)}\n  plugins: [pandacss()],${source.slice(brace + 1)}`;
      }
    }
    return source;
  }
  const bracket = source.indexOf('[', pluginsIdx);
  const after = source.slice(bracket + 1);
  if (/^\s*\]/.test(after)) {
    return `${source.slice(0, bracket + 1)}pandacss()${after}`;
  }
  const wsMatch = after.match(/^(\s*)/);
  const ws = wsMatch ? wsMatch[1] : '';
  if (ws.includes('\n')) {
    return `${source.slice(0, bracket + 1)}${ws}pandacss(),${after}`;
  }
  return `${source.slice(0, bracket + 1)}pandacss(), ${after.replace(/^\s*/, '')}`;
}

export function wireVitePandaPlugin(tree, appDir) {
  const configPath = findExistingTreeFile(tree, appDir, VITE_CONFIG_FILES);
  if (!configPath) return null;
  let source = readTreeText(tree, configPath) || '';
  const hadImport = /@pandacss\/vite/.test(source);
  const hadCall = /\bpandacss\s*\(/.test(source);
  if (hadImport && hadCall) return configPath;

  if (!hadImport) {
    const isCjs = configPath.endsWith('.cjs') || /(?:^|\n)\s*(?:const|let|var)\s+\w+\s*=\s*require\s*\(/.test(
      source
    );
    const importLine = isCjs
      ? "const pandacss = require('@pandacss/vite').default ?? require('@pandacss/vite');"
      : "import pandacss from '@pandacss/vite';";
    source = insertAfterLastImport(source, importLine);
  }
  if (!hadCall) {
    source = insertPandaVitePluginCall(source);
  }
  tree.write(configPath, source);
  return /\bpandacss\s*\(/.test(source) ? configPath : null;
}

function insertPandaLayer(css) {
  if (/@layer\s+reset\s*,\s*base\s*,\s*tokens\s*,\s*recipes\s*,\s*utilities/.test(css)) {
    return css;
  }
  const stripped = css.replace(/^\uFEFF/, '');
  const leading = stripped.match(
    /^(?:\s*(?:@charset[^;]+;|@import\s+[^;]+;|@layer\s+[^;{]+;)\s*)*/
  );
  if (leading && leading[0]) {
    return `${leading[0]}${PANDA_CSS_LAYER}\n${stripped.slice(leading[0].length)}`;
  }
  return `${PANDA_CSS_LAYER}\n\n${stripped}`;
}

function cssImportPathFromEntry(entryPath, cssPath) {
  const rel = path.posix.relative(path.posix.dirname(entryPath), cssPath);
  return rel.startsWith('.') ? rel : `./${rel}`;
}

function findImportedStylesheet(tree, entryPath) {
  const src = readTreeText(tree, entryPath) || '';
  const match = src.match(/import\s+['"](\.[^'"]+\.css)['"]/);
  if (!match) return null;
  const resolved = path.posix.normalize(
    `${path.posix.dirname(entryPath)}/${match[1].replace(/^\.\//, '')}`
  );
  return tree.exists(resolved) ? resolved : null;
}

function ensureCssImportedInEntry(tree, entryPath, importPath) {
  let src = readTreeText(tree, entryPath) || '';
  const normalized = importPath.replace(/\\/g, '/');
  if (src.includes(normalized)) return;
  src = insertAfterLastImport(src, `import '${normalized}';`);
  tree.write(entryPath, src);
}

export function wireAppPandaStyles(tree, appDir) {
  const entryPath = findExistingTreeFile(tree, appDir, APP_ENTRY_CANDIDATES);
  let cssPath =
    (entryPath ? findImportedStylesheet(tree, entryPath) : null) ||
    findExistingTreeFile(tree, appDir, APP_CSS_CANDIDATES);

  if (!cssPath) {
    if (!entryPath) return null;
    cssPath = `${appDir}/src/styles.css`;
    tree.write(cssPath, `${PANDA_CSS_LAYER}\n`);
    ensureCssImportedInEntry(tree, entryPath, cssImportPathFromEntry(entryPath, cssPath));
  } else {
    const css = insertPandaLayer(readTreeText(tree, cssPath) || '');
    tree.write(cssPath, css);
    if (entryPath) {
      const rel = cssImportPathFromEntry(entryPath, cssPath);
      const entrySrc = readTreeText(tree, entryPath) || '';
      if (!/\.css['"]/.test(entrySrc)) {
        ensureCssImportedInEntry(tree, entryPath, rel);
      }
    }
  }
  return cssPath;
}

function wirePostcssJsConfig(tree, appDir) {
  const candidates = [
    'postcss.config.js',
    'postcss.config.cjs',
    'postcss.config.mjs',
    'postcss.config.ts',
  ];
  const postcssPath = findExistingTreeFile(tree, appDir, candidates);
  if (!postcssPath) return;
  const raw = readTreeText(tree, postcssPath) || '';
  if (/@pandacss\/(?:dev\/)?postcss/.test(raw)) return;
  if (/\bplugins\s*:\s*\{/.test(raw)) {
    const updated = raw.replace(
      /(\bplugins\s*:\s*\{)/,
      `$1\n    '@pandacss/dev/postcss': {},`
    );
    tree.write(postcssPath, updated);
  }
}

export function discoverReactApps(tree, libDir) {
  const apps = [];
  if (!tree.exists('apps')) return apps;
  for (const child of tree.children('apps')) {
    const appDir = normalizeRelPath(`apps/${child}`);
    if (appDir === libDir || appDir.endsWith('-e2e')) continue;
    const pkgPath = `${appDir}/package.json`;
    if (!tree.exists(pkgPath)) continue;
    const pkg = readTreeJson(tree, pkgPath);
    const allDeps = {
      ...pkg?.dependencies,
      ...pkg?.devDependencies,
      ...pkg?.peerDependencies,
    };
    if (allDeps.react || allDeps['react-dom'] || allDeps.next) {
      apps.push(appDir);
    }
  }
  return apps;
}

export function wireConsumingApp(
  tree,
  { appDir, libDir, packageName, packageManager, monorepo, forgekitSpec = defaultForgekitSpec() }
) {
  const normApp = normalizeRelPath(appDir);
  const resolvedMono =
    monorepo || (tree.exists('nx.json') || tree.exists('turbo.json') ? detectMonorepo(tree, 'auto') : 'nx');
  const resolvedLibDir = libDir
    ? normalizeRelPath(libDir)
    : resolveLibraryDirectory(tree, resolvedMono);
  const pkgPath = `${normApp}/package.json`;
  const depRange = workspaceDependencyRange(packageManager);
  const designSystemPkg = 'forgekit-ui';

  if (tree.exists(pkgPath)) {
    const appPkg = readTreeJson(tree, pkgPath) || {};
    appPkg.dependencies ??= {};
    appPkg.dependencies[packageName] = depRange;
    appPkg.dependencies['forgekit-ui'] ??= forgekitSpec;
    appPkg.devDependencies ??= {};
    appPkg.devDependencies['@pandacss/dev'] ??= '^2.7.0';
    if (
      findExistingTreeFile(tree, normApp, VITE_CONFIG_FILES) ||
      appPkg.devDependencies.vite ||
      appPkg.dependencies.vite
    ) {
      appPkg.devDependencies['@pandacss/vite'] ??= '^2.7.0';
    } else if (!tree.exists(`${normApp}/postcss.config.json`)) {
      appPkg.devDependencies['@pandacss/postcss'] ??= '^2.7.0';
    }
    appPkg.scripts ??= {};
    appPkg.scripts.codegen ??= 'panda codegen';
    appPkg.scripts.predev ??= 'panda codegen';
    appPkg.scripts.prebuild ??= 'panda codegen';
    writeTreeJson(tree, pkgPath, appPkg);
  } else if (monorepo === 'nx' && tree.exists(`${normApp}/project.json`)) {
    const rootPkg = readTreeJson(tree, 'package.json');
    if (rootPkg) {
      rootPkg.dependencies ??= {};
      rootPkg.dependencies[packageName] ??= depRange;
      rootPkg.dependencies['forgekit-ui'] ??= forgekitSpec;
      rootPkg.devDependencies ??= {};
      rootPkg.devDependencies['@pandacss/dev'] ??= '^2.7.0';
      rootPkg.devDependencies['@pandacss/vite'] ??= '^2.7.0';
      writeTreeJson(tree, 'package.json', rootPkg);
    }
  }

  // Wire PostCSS JSON config if present (common in Next.js / Mantine apps)
  const postcssJsonPath = `${normApp}/postcss.config.json`;
  if (tree.exists(postcssJsonPath)) {
    const postcssJson = readTreeJson(tree, postcssJsonPath);
    if (postcssJson && typeof postcssJson.plugins === 'object' && postcssJson.plugins !== null) {
      if (!postcssJson.plugins['@pandacss/dev/postcss'] && !postcssJson.plugins['@pandacss/postcss']) {
        postcssJson.plugins['@pandacss/dev/postcss'] = {};
        writeTreeJson(tree, postcssJsonPath, postcssJson);
      }
    }
  }

  // Add workspace design-system package to Next.js transpilePackages if next.config.* uses it
  for (const nextCfg of ['next.config.mjs', 'next.config.js', 'next.config.ts']) {
    const nextPath = `${normApp}/${nextCfg}`;
    if (!tree.exists(nextPath)) continue;
    const rawNext = readTreeText(tree, nextPath) || '';
    if (/\btranspilePackages\s*:\s*\[/.test(rawNext) && !rawNext.includes(packageName)) {
      const updatedNext = rawNext.replace(
        /(\btranspilePackages\s*:\s*\[)([^\]]*)(\])/,
        (_m, open, inner, close) => {
          const trimmedInner = inner.trim();
          const sep = trimmedInner && !trimmedInner.endsWith(',') ? ', ' : trimmedInner ? ' ' : '';
          return `${open}${inner}${sep}'${packageName}'${close}`;
        }
      );
      tree.write(nextPath, updatedNext);
    }
    break;
  }

  // Ensure generated styled-system is ignored in git & prettier when ignore files exist
  for (const ignoreRel of [`${normApp}/.gitignore`, `${normApp}/.prettierignore`]) {
    if (!tree.exists(ignoreRel)) continue;
    const rawIgnore = readTreeText(tree, ignoreRel) || '';
    if (!/^\s*\/?styled-system\/?\s*$/m.test(rawIgnore)) {
      tree.write(ignoreRel, `${rawIgnore.trimEnd()}\nstyled-system\n`);
    }
  }

  const pandaConfigPath = `${normApp}/panda.config.ts`;
  // Ensure oxlint ignores generated Panda CSS `styled-system` in wired apps
  for (const oxlintPath of [`${normApp}/.oxlintrc.json`, '.oxlintrc.json']) {
    if (!tree.exists(oxlintPath)) continue;
    const oxlintJson = readTreeJson(tree, oxlintPath);
    if (!oxlintJson) continue;
    const ignores = Array.isArray(oxlintJson.ignorePatterns)
      ? [...oxlintJson.ignorePatterns]
      : [];
    let changed = false;
    for (const pat of ['styled-system', 'styled-system/**', 'out-tsc']) {
      if (!ignores.includes(pat)) {
        ignores.push(pat);
        changed = true;
      }
    }
    if (changed) {
      oxlintJson.ignorePatterns = ignores;
      writeTreeJson(tree, oxlintPath, oxlintJson);
    }
    break;
  }

  const relLibFromApp = resolvedLibDir ? path.posix.relative(normApp, resolvedLibDir) : null;
  const includeGlobs = relLibFromApp
    ? `["src/**/*.{ts,tsx}", "${relLibFromApp}/src/**/*.{ts,tsx}"]`
    : `["src/**/*.{ts,tsx}"]`;
  const excludeGlobs = relLibFromApp
    ? `\n  exclude: ["${relLibFromApp}/src/**/*.stories.{ts,tsx}"],`
    : '';

  if (!tree.exists(pandaConfigPath)) {
    tree.write(
      pandaConfigPath,
      `import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  designSystem: "${designSystemPkg}",
  include: ${includeGlobs},${excludeGlobs}
  outdir: "styled-system",
  jsxFramework: "react"
})
`
    );
  } else {
    let existing = readTreeText(tree, pandaConfigPath) || '';
    const escapedPkg = designSystemPkg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    existing = existing.replace(
      /(\binclude\s*:\s*\[)([^\]]*)(\])/,
      (_m, open, inner, close) => {
        const cleaned = inner
          .replace(new RegExp(`['"][^'"]*${escapedPkg}[^'"]*['"]\\s*,?`, 'g'), '')
          .replace(/,\s*$/, '');
        return `${open}${cleaned}${close}`;
      }
    );
    if (!/\bdesignSystem\s*:/.test(existing)) {
      existing = existing.replace(
        /defineConfig\s*\(\s*\{/,
        `defineConfig({\n  designSystem: "${designSystemPkg}",`
      );
    }
    tree.write(pandaConfigPath, existing);
  }

  wirePostcssJsConfig(tree, normApp);
  wireVitePandaPlugin(tree, normApp);
  wireAppPandaStyles(tree, normApp);
}

export function ejectForgekitItemIntoTree(
  tree,
  { itemId, libDir, monorepo = 'auto', force = false }
) {
  const id = String(itemId || '')
    .trim()
    .toLowerCase();
  if (!id) {
    throw new Error('Missing component or block ID (e.g. button, dialog, ai-chat-workspace).');
  }
  const detectedMono = tree.exists('nx.json') || tree.exists('turbo.json')
    ? detectMonorepo(tree, monorepo)
    : 'turbo';
  const resolvedLibDir = resolveLibraryDirectory(tree, detectedMono, libDir);
  const kit = loadKitSources();

  const compMainKey = `src/components/${id}/${id}.tsx`;
  const blockMainKey = `src/blocks/${id}/${id}.tsx`;

  if (kit.files[compMainKey]) {
    const destMain = `${resolvedLibDir}/${compMainKey}`;
    if (tree.exists(destMain) && !force) {
      throw new Error(`Refusing to overwrite existing component: ${destMain} (pass --force to overwrite).`);
    }
    if (!tree.exists(`${resolvedLibDir}/src/components/no-inline-style.ts`)) {
      tree.write(
        `${resolvedLibDir}/src/components/no-inline-style.ts`,
        kit.files['src/components/no-inline-style.ts']
      );
    }
    tree.write(destMain, kit.files[compMainKey]);
    const storyKey = `src/components/${id}/${id}.stories.tsx`;
    if (kit.files[storyKey]) {
      tree.write(`${resolvedLibDir}/${storyKey}`, kit.files[storyKey]);
    }
    return { kind: 'component', id, outPath: destMain, libDir: resolvedLibDir };
  }

  if (kit.files[blockMainKey]) {
    const destMain = `${resolvedLibDir}/${blockMainKey}`;
    if (tree.exists(destMain) && !force) {
      throw new Error(`Refusing to overwrite existing block: ${destMain} (pass --force to overwrite).`);
    }
    tree.write(destMain, kit.files[blockMainKey]);
    const storyKey = `src/blocks/${id}/${id}.stories.tsx`;
    if (kit.files[storyKey]) {
      tree.write(`${resolvedLibDir}/${storyKey}`, kit.files[storyKey]);
    }
    return { kind: 'block', id, outPath: destMain, libDir: resolvedLibDir };
  }

  throw new Error(
    `Unknown ForgeKit component or block "${itemId}". Run \`forgekit-ui list --components\` or \`forgekit-ui list\` to see valid IDs.`
  );
}

export function scaffoldBlockIntoTree(tree, { blockId, targetDir, packageName = 'forgekit-ui', force = false }) {
  const blockSources = loadBlockSources();
  const entry = blockSources[String(blockId || '').toLowerCase()];
  if (!entry) {
    throw new Error(
      `Unknown block "${blockId}". Available blocks: ${Object.keys(blockSources).join(', ')}`
    );
  }
  const normDir = normalizeRelPath(targetDir || 'src/components/blocks');
  const outPath = `${normDir}/${entry.fileName}`;
  if (tree.exists(outPath) && !force) {
    throw new Error(`Refusing to overwrite existing file: ${outPath} (pass --force to overwrite).`);
  }
  let source = entry.source;
  if (packageName && packageName !== 'forgekit-ui') {
    source = source
      .replace(/from\s+(['"])forgekit-ui\1/g, `from $1${packageName}$1`)
      .replace(/from\s+(['"])forgekit-ui\/blocks\1/g, `from $1${packageName}/blocks$1`);
  }
  tree.write(outPath, source);
  return { outPath, blockName: entry.name };
}

function toPascalCase(kebab) {
  return kebab
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

export function scaffoldFeatureIntoTree(
  tree,
  { appDir = 'apps/web', feature, component, packageName = 'forgekit-ui', force = false }
) {
  const kebabRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const featName = String(feature || '').trim();
  const compName = String(component || featName).trim();
  if (!kebabRe.test(featName) || !kebabRe.test(compName)) {
    throw new Error(
      `Feature ("${featName}") and component ("${compName}") names must be kebab-case (e.g. task-list).`
    );
  }
  const normApp = normalizeRelPath(appDir);
  const basePath = normApp
    ? `${normApp}/src/features/${featName}/${compName}`
    : `src/features/${featName}/${compName}`;
  const mainFile = `${basePath}/${compName}.tsx`;
  if (tree.exists(mainFile) && !force) {
    throw new Error(`Refusing to overwrite existing feature component: ${mainFile}`);
  }
  const pascal = toPascalCase(compName);
  tree.write(
    mainFile,
    `import { Button, Card, Status } from "${packageName}"

export function ${pascal}() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>${pascal}</Card.Title>
      </Card.Header>
      <Card.Body>
        <Status.Root tone="emerald">
          <Status.Dot />
          <Status.Label>Ready</Status.Label>
        </Status.Root>
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">
          Continue
        </Button>
      </Card.Footer>
    </Card.Root>
  )
}
`
  );
  return { basePath, mainFile, componentName: pascal };
}

function applyFeatureBasedArchitecture(tree, { monorepo, packageName, wiredApps, forceWorkflow }) {
  const preset = loadArchPresets();
  for (const [relPath, content] of Object.entries(preset.files)) {
    const isSkillAsset = relPath.startsWith('.agents/skills/feature-based-architecture/');
    if (!isSkillAsset && tree.exists(relPath) && !forceWorkflow) {
      continue;
    }
    tree.write(relPath, content);
  }

  const rootPkg = readTreeJson(tree, 'package.json');
  if (rootPkg) {
    rootPkg.scripts ??= {};
    rootPkg.scripts['validate:arch'] ??=
      monorepo === 'nx' ? 'nx run-many -t validate-arch' : 'turbo run validate:arch';
    writeTreeJson(tree, 'package.json', rootPkg);
  }

  if (monorepo === 'nx') {
    const nxJson = readTreeJson(tree, 'nx.json') || {};
    nxJson.targetDefaults ??= {};
    nxJson.targetDefaults['validate-arch'] ??= { cache: true };
    writeTreeJson(tree, 'nx.json', nxJson);
  } else {
    const turboJson = readTreeJson(tree, 'turbo.json') || { tasks: {} };
    const tasksKey = turboJson.pipeline && !turboJson.tasks ? 'pipeline' : 'tasks';
    turboJson[tasksKey] ??= {};
    turboJson[tasksKey]['validate:arch'] ??= {};
    writeTreeJson(tree, 'turbo.json', turboJson);
  }

  for (const appDir of wiredApps) {
    const relRoot = path.posix.relative(appDir, '.') || '.';
    const validateCmd = `node ${relRoot}/.agents/skills/feature-based-architecture/scripts/validate.mjs`;
    const scaffoldCmd = `node ${relRoot}/.agents/skills/feature-based-architecture/scripts/scaffold.mjs`;

    const appPkgPath = `${appDir}/package.json`;
    if (tree.exists(appPkgPath)) {
      const appPkg = readTreeJson(tree, appPkgPath) || {};
      appPkg.scripts ??= {};
      appPkg.scripts['validate:arch'] ??= validateCmd;
      appPkg.scripts['scaffold:feature'] ??= scaffoldCmd;
      writeTreeJson(tree, appPkgPath, appPkg);
    }

    const appProjPath = `${appDir}/project.json`;
    if (monorepo === 'nx' && tree.exists(appProjPath)) {
      const proj = readTreeJson(tree, appProjPath) || {};
      proj.targets ??= {};
      proj.targets['validate-arch'] ??= {
        command: validateCmd,
        options: { cwd: appDir },
        cache: true,
      };
      writeTreeJson(tree, appProjPath, proj);
    }

    if (!tree.exists(`${appDir}/src/features`)) {
      scaffoldFeatureIntoTree(tree, {
        appDir,
        feature: 'overview',
        component: 'overview-card',
        packageName,
      });
    }
  }
}

const FSD_LAYERS = new Set(['app', 'pages', 'widgets', 'features', 'entities', 'shared']);

function applyFsdArchitecture(tree, { monorepo, libDir, packageName, wiredApps }) {
  const rootPkg = readTreeJson(tree, 'package.json');
  if (rootPkg) {
    rootPkg.devDependencies ??= {};
    rootPkg.devDependencies['feature-sliced-design-skill'] ??= '^0.1.0';
    rootPkg.scripts ??= {};
    rootPkg.scripts.prepare ??= 'skills experimental_sync -y';
    rootPkg.scripts.gate ??=
      monorepo === 'nx'
        ? 'node .agents/skills/feature-sliced-nx/scripts/gate.mjs'
        : 'node .agents/skills/feature-sliced-design/scripts/gate.mjs';
    writeTreeJson(tree, 'package.json', rootPkg);
  }

  if (monorepo === 'nx') {
    // 1. Tag ForgeKit UI library as fsd:layer:shared + fsd:domain:shared so all FSD layers may import it
    const libProjPath = `${libDir}/project.json`;
    if (tree.exists(libProjPath)) {
      const libProj = readTreeJson(tree, libProjPath) || {};
      const tags = Array.isArray(libProj.tags) ? [...libProj.tags] : [];
      for (const fsdTag of ['fsd:layer:shared', 'fsd:domain:shared']) {
        if (!tags.includes(fsdTag)) tags.push(fsdTag);
      }
      libProj.tags = tags;
      writeTreeJson(tree, libProjPath, libProj);
    }

    // 2. Ignore the design-system kit in fsd.nx.json segment checks (it is an 85-component Panda kit, not a slice)
    const libsRootSeg = libDir.split('/')[0] || 'libs';
    const existingFsdNx = readTreeJson(tree, 'fsd.nx.json') || {
      libs: libsRootSeg,
      maxFileLines: 200,
      ignore: [],
    };
    const ignores = Array.isArray(existingFsdNx.ignore) ? [...existingFsdNx.ignore] : [];
    if (!ignores.includes(libDir)) {
      ignores.push(libDir);
    }
    existingFsdNx.ignore = ignores;
    writeTreeJson(tree, 'fsd.nx.json', existingFsdNx);

    // 3. Tag wired consuming apps with fsd:layer:app
    for (const appDir of wiredApps) {
      const appProjPath = `${appDir}/project.json`;
      if (tree.exists(appProjPath)) {
        const proj = readTreeJson(tree, appProjPath) || {};
        const tags = Array.isArray(proj.tags) ? [...proj.tags] : [];
        if (!tags.includes('fsd:layer:app')) tags.push('fsd:layer:app');
        proj.tags = tags;
        writeTreeJson(tree, appProjPath, proj);
      } else if (tree.exists(`${appDir}/package.json`)) {
        const appPkg = readTreeJson(tree, `${appDir}/package.json`) || {};
        appPkg.nx ??= {};
        const tags = Array.isArray(appPkg.nx.tags) ? [...appPkg.nx.tags] : [];
        if (!tags.includes('fsd:layer:app')) tags.push('fsd:layer:app');
        appPkg.nx.tags = tags;
        writeTreeJson(tree, `${appDir}/package.json`, appPkg);
      }
    }
    return;
  }

  // Turborepo: feature-sliced-design per-app single-src layout
  const turboJson = readTreeJson(tree, 'turbo.json') || { tasks: {} };
  const tasksKey = turboJson.pipeline && !turboJson.tasks ? 'pipeline' : 'tasks';
  turboJson[tasksKey] ??= {};
  turboJson[tasksKey].gate ??= { dependsOn: ['^codegen'] };
  writeTreeJson(tree, 'turbo.json', turboJson);

  const primaryApp = wiredApps[0];
  const gateSrc = primaryApp ? `${primaryApp}/src` : 'src';
  const rootBaselineIgnore = [];
  const appBaselineIgnore = [];

  if (primaryApp && tree.exists(gateSrc)) {
    const existingChildren = tree.children(gateSrc);
    const hasNonFsdFolder = existingChildren.some(
      (name) => !FSD_LAYERS.has(name) && !tree.isFile(`${gateSrc}/${name}`)
    );
    const hasAnyFsdLayer = existingChildren.some((name) => FSD_LAYERS.has(name));

    const allowedRootFiles = new Set(['main.ts', 'main.tsx', 'index.ts', 'index.tsx', 'vite-env.d.ts']);
    const isAllowedFsdRootFile = (name) => allowedRootFiles.has(name) || name.endsWith('.d.ts');

    for (const child of existingChildren) {
      const childIsFile = tree.isFile(`${gateSrc}/${child}`);
      if (childIsFile) {
        if (!isAllowedFsdRootFile(child)) {
          rootBaselineIgnore.push(`${gateSrc}/${child}`);
          appBaselineIgnore.push(`src/${child}`);
        }
        continue;
      }
      if (FSD_LAYERS.has(child) && !hasNonFsdFolder) continue;
      // On brownfield apps (e.g. Next.js Pages Router with src/components + src/pages),
      // baseline existing non-FSD folders (including legacy Next.js `pages/`) relative to cwd.
      if (!FSD_LAYERS.has(child) || hasNonFsdFolder) {
        rootBaselineIgnore.push(`${gateSrc}/${child}`);
        appBaselineIgnore.push(`src/${child}`);
      }
    }
    if (!hasAnyFsdLayer && rootBaselineIgnore.length === 0) {
      tree.write(
        `${gateSrc}/pages/home/ui/home.tsx`,
        `import { Button, Card, Status } from "${packageName}"

export function Home() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>Home</Card.Title>
      </Card.Header>
      <Card.Body>
        <Status tone="emerald" label="Feature-Sliced Design Active" />
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">Get Started</Button>
      </Card.Footer>
    </Card.Root>
  )
}
`
      );
      tree.write(`${gateSrc}/pages/home/index.ts`, `export { Home } from "./ui/home"\n`);
    }
  }

  const isBrownfield = rootBaselineIgnore.length > 0;
  if (!tree.exists('fsd.gate.json')) {
    writeTreeJson(tree, 'fsd.gate.json', {
      src: gateSrc,
      maxFiles: isBrownfield ? null : 80,
      maxLines: isBrownfield ? null : 4000,
      maxFileLines: 200,
      ignore: rootBaselineIgnore,
      steiger: false,
      extra: [],
    });
  }

  for (const appDir of wiredApps) {
    const appPkgPath = `${appDir}/package.json`;
    if (!tree.exists(appPkgPath)) continue;
    const relRoot = path.posix.relative(appDir, '.') || '.';
    const appPkg = readTreeJson(tree, appPkgPath) || {};
    appPkg.scripts ??= {};
    appPkg.scripts.gate ??= `node ${relRoot}/.agents/skills/feature-sliced-design/scripts/gate.mjs`;
    appPkg.scripts['scaffold:slice'] ??= `node ${relRoot}/.agents/skills/feature-sliced-design/scripts/scaffold.mjs`;
    writeTreeJson(tree, appPkgPath, appPkg);
    if (!tree.exists(`${appDir}/fsd.gate.json`)) {
      writeTreeJson(tree, `${appDir}/fsd.gate.json`, {
        src: 'src',
        maxFiles: isBrownfield ? null : 80,
        maxLines: isBrownfield ? null : 4000,
        maxFileLines: 200,
        ignore: appDir === primaryApp ? appBaselineIgnore : [],
        steiger: false,
        extra: [],
      });
    }
  }
}

/**
 * Core virtual-tree installer for both Nx and Turborepo workspaces.
 */
export function installForgekitMonorepo(tree, rawOptions = {}) {
  const monorepo = detectMonorepo(tree, rawOptions.monorepo);
  const architecture = normalizeArchitecture(rawOptions.architecture);
  const packageManager = detectPackageManager(tree, rawOptions.packageManager);
  const libDir = resolveLibraryDirectory(tree, monorepo, rawOptions.directory || rawOptions.dir);
  const packageName = resolvePackageName(tree, rawOptions.packageName || rawOptions.name);

  if (tree.exists(`${libDir}/package.json`) && !rawOptions.force) {
    throw new Error(
      `Library already exists at ${libDir}/package.json. Pass --force to overwrite.`
    );
  }

  const kit = loadKitSources();
  const forgekitSpec = rawOptions.forgekitVersion || `^${kit.version}`;

  // 1. Copy all 85 components (src/components/) and 10 blocks (src/blocks/) + colocated stories + .storybook
  for (const [relFile, content] of Object.entries(kit.files)) {
    tree.write(`${libDir}/${relFile}`, content);
  }

  const rootDeps = collectWorkspaceDependencySpecs(tree, packageManager);

  const tsBase = readTreeJson(tree, 'tsconfig.base.json');
  const composite = Boolean(tsBase?.compilerOptions?.composite);

  // 2. Write Panda v2 configs (designSystem: "@forgekit/ui"), 3-line exports package.json, tsconfig, oxlint, README
  tree.write(`${libDir}/panda.config.ts`, buildLibraryPandaConfig());
  tree.write(`${libDir}/panda.storybook.config.ts`, buildStorybookPandaConfig());
  writeTreeJson(
    tree,
    `${libDir}/package.json`,
    buildLibraryPackageJson({ packageName, libDir, rootDeps, forgekitSpec })
  );
  writeTreeJson(tree, `${libDir}/tsconfig.json`, buildLibraryTsconfig({ composite }));
  writeTreeJson(tree, `${libDir}/.oxlintrc.json`, buildLibraryOxlintConfig());
  tree.write(
    `${libDir}/README.md`,
    buildLibraryReadme({ packageName, libDir, monorepo })
  );

  // 3. Ensure workspace globs + tsconfig.base.json paths + root chromatic.config.json
  ensureWorkspaceCoversLibrary(tree, libDir, packageManager);
  updateTsconfigBaseIfPresent(tree, libDir, packageName);
  ensureChromaticRootConfig(tree, libDir);

  // 4. Configure Nx or Turborepo task pipelines
  if (monorepo === 'nx') {
    configureNxWorkspace(tree, { libDir, packageName, composite });
  } else {
    configureTurboWorkspace(tree, { libDir, packageName, forgekitSpec });
  }

  // 5. Wire consuming apps (--app <dir> or --all-apps)
  const requestedApps = [];
  if (Array.isArray(rawOptions.apps)) {
    requestedApps.push(...rawOptions.apps);
  } else if (typeof rawOptions.app === 'string' && rawOptions.app.trim()) {
    requestedApps.push(
      ...rawOptions.app
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    );
  }
  if (rawOptions.allApps) {
    for (const detected of discoverReactApps(tree, libDir)) {
      if (!requestedApps.includes(detected)) {
        requestedApps.push(detected);
      }
    }
  }

  const wiredApps = [];
  for (const appDir of requestedApps) {
    const normApp = normalizeRelPath(appDir);
    if (!normApp) continue;
    wireConsumingApp(tree, {
      appDir: normApp,
      libDir,
      packageName,
      packageManager,
      monorepo,
      forgekitSpec,
    });
    wiredApps.push(normApp);
  }

  // 6. Apply selected application architecture preset (default | feature-based | fsd)
  if (architecture === 'feature-based') {
    applyFeatureBasedArchitecture(tree, {
      monorepo,
      packageName,
      wiredApps,
      forceWorkflow: Boolean(rawOptions.forceWorkflow),
    });
  } else if (architecture === 'fsd') {
    applyFsdArchitecture(tree, {
      monorepo,
      libDir,
      packageName,
      wiredApps,
    });
  }

  // 7. Install ForgeKit Agent Skill unless skipped
  if (!rawOptions.skipSkill) {
    tree.write('.agents/skills/forgekit-ui/SKILL.md', loadSkillMarkdown());
  }

  return {
    monorepo,
    architecture,
    packageManager,
    libDir,
    packageName,
    wiredApps,
    bundledFileCount: Object.keys(kit.files).length,
  };
}

function quoteWinCmdArg(arg) {
  const str = String(arg);
  if (!/[ \t"&()<>^|]/.test(str)) return str;
  return `"${str.replace(/"/g, '""')}"`;
}

function runCmd(bin, args, cwd) {
  const isWin = process.platform === 'win32';
  if (isWin && ['npm', 'npx', 'pnpm', 'yarn'].includes(bin)) {
    const cmdLine = `"${[quoteWinCmdArg(`${bin}.cmd`), ...args.map(quoteWinCmdArg)].join(' ')}"`;
    execFileSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', cmdLine], {
      cwd,
      stdio: 'inherit',
      windowsVerbatimArguments: true,
    });
    return;
  }
  execFileSync(bin, args, {
    cwd,
    stdio: 'inherit',
  });
}

function runPkgExec(packageManager, args, cwd) {
  if (packageManager === 'bun') {
    runCmd('bunx', args, cwd);
    return;
  }
  if (packageManager === 'pnpm') {
    runCmd('pnpm', ['exec', ...args], cwd);
    return;
  }
  if (packageManager === 'yarn') {
    runCmd('yarn', args, cwd);
    return;
  }
  runCmd('npx', args, cwd);
}

/**
 * Post-install lifecycle: installs workspace dependencies and runs `panda codegen && panda lib`
 * inside `<libDir>` so `./panda/*`, `./css`, `./jsx`, `./tokens`, and `./types` exports are ready.
 */
export function runPostInstallSetup(rootDir, summary, { skipInstall = false, skipCodegen = false } = {}) {
  if (!skipInstall) {
    runCmd(summary.packageManager, ['install'], rootDir);
    if (summary.architecture === 'fsd') {
      const fsdFlag = summary.monorepo === 'nx' ? '--nx' : '--agnostic';
      const preFsdNx =
        summary.monorepo === 'nx' && existsSync(path.join(rootDir, 'fsd.nx.json'))
          ? JSON.parse(readFileSync(path.join(rootDir, 'fsd.nx.json'), 'utf8'))
          : null;
      const preFsdGate =
        summary.monorepo === 'turbo' && existsSync(path.join(rootDir, 'fsd.gate.json'))
          ? JSON.parse(readFileSync(path.join(rootDir, 'fsd.gate.json'), 'utf8'))
          : null;

      runPkgExec(summary.packageManager, ['fsd-adopt', fsdFlag], rootDir);

      if (preFsdNx) {
        writeFileSync(
          path.join(rootDir, 'fsd.nx.json'),
          `${JSON.stringify(preFsdNx, null, 2)}\n`,
          'utf8'
        );
      }
      if (preFsdGate) {
        writeFileSync(
          path.join(rootDir, 'fsd.gate.json'),
          `${JSON.stringify(preFsdGate, null, 2)}\n`,
          'utf8'
        );
      }
    }
  }
  if (!skipCodegen) {
    const libAbs = path.join(rootDir, summary.libDir);
    runPkgExec(summary.packageManager, ['panda', 'codegen'], libAbs);
    runPkgExec(
      summary.packageManager,
      ['panda', 'cssgen', '-c', 'panda.storybook.config.ts', '--outfile', 'src/styles/panda.css'],
      libAbs
    );
    for (const appRel of summary.wiredApps) {
      const appAbs = path.join(rootDir, appRel);
      if (existsSync(path.join(appAbs, 'panda.config.ts'))) {
        runPkgExec(summary.packageManager, ['panda', 'codegen'], appAbs);
      }
    }
    if (summary.monorepo === 'nx') {
      try {
        runPkgExec(summary.packageManager, ['nx', 'sync', '--yes'], rootDir);
      } catch {
        // Older Nx versions (<19.8) do not have `nx sync`; safe to ignore.
      }
    }
  }
}
