#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    createFsTree,
    detectMonorepo,
    detectPackageManager,
    ejectForgekitItemIntoTree,
    installForgekitMonorepo,
    resolvePackageName,
    runPostInstallSetup,
    scaffoldFeatureIntoTree,
    wireConsumingApp,
} from './monorepo-installer.mjs';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(scriptDir, '..');

function readJson(relativePath) {
  const fullPath = path.join(pkgRoot, relativePath);
  return JSON.parse(readFileSync(fullPath, 'utf8'));
}

function getFlagValue(args, flag, fallback) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) {
    return args[idx + 1];
  }
  const prefixed = args.find((arg) => arg.startsWith(`${flag}=`));
  if (prefixed) {
    return prefixed.slice(flag.length + 1);
  }
  return fallback;
}

function getMultiFlagValues(args, flag) {
  const values = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === flag && i + 1 < args.length) {
      values.push(args[i + 1]);
      i += 1;
    } else if (arg.startsWith(`${flag}=`)) {
      values.push(arg.slice(flag.length + 1));
    }
  }
  return values
    .flatMap((v) => v.split(','))
    .map((s) => s.trim())
    .filter(Boolean);
}

function printHelp() {
  console.log(`ForgeKit UI CLI (forgekit-ui)

Usage:
  forgekit-ui init [options]                    Install open-code ForgeKit UI monorepo library, Storybook, and Panda v2 designSystem in Nx or Turborepo
  forgekit-ui eject <id> [--dir <lib-dir>]      Reset or sync any of the 85 components or 10 blocks (+ story) in your UI library from upstream
  forgekit-ui wire-app <app-dir> [options]      Wire a monorepo app to consume ForgeKit UI via Panda CSS v2 designSystem
  forgekit-ui add-feature <feature> [component] Scaffold a feature-based component folder (<app>/src/features/<feature>/<component>/)
  forgekit-ui list [--components]               List all 10 Page Blocks (or 85 components)
  forgekit-ui add <block-id> [--dir <path>]     Copy an open-code Page Block into an app directory
  forgekit-ui init-skill [--dir <path>]         Install SKILL.md for AI coding agents
  forgekit-ui adopt --url <url> | --repo <dir>  Extract brand tokens, WCAG-safe preset, and component inventory
  forgekit-ui mcp                               Launch the local ForgeKit stdio MCP server

Init Options:
  --monorepo <nx|turbo>                     Target monorepo tool (auto-detects nx.json or turbo.json by default)
  --architecture, --arch <mode>             App architecture: default | feature-based | fsd (default: default)
  --dir, --directory <path>                 UI library path (defaults to packages/ui/forgekit-ui or libs/ui/forgekit-ui)
  --package-name, --name <pkg>              Package name (defaults to @<workspace>/forgekit-ui)
  --app <app-dir>                           Consuming app directory to wire with designSystem (repeatable or comma-separated)
  --all-apps                                Auto-detect and wire React apps under apps/*
  --dry-run                                 Preview all file creations/updates without writing to disk
  --skip-install                            Skip running package manager install
  --skip-codegen                            Skip running panda codegen and panda lib
  --skip-skill                              Skip installing .agents/skills/forgekit-ui/SKILL.md
  --force                                   Overwrite existing UI library directory

Examples:
  npx forgekit-ui init
  npx forgekit-ui init --monorepo nx --arch fsd --dir libs/ui/forgekit-ui --app apps/web
  npx forgekit-ui init --monorepo turbo --arch feature-based --all-apps
  npx forgekit-ui add-feature billing invoice-table --app apps/web
  npx nx g forgekit-ui:feature billing invoice-table --app=apps/web --no-interactive
  npx turbo gen forgekit-feature --args billing invoice-table
  npx forgekit-ui wire-app apps/admin
  npx forgekit-ui add ai-chat-workspace --dir apps/web/src/components/blocks
`);
}

function cmdInit(args) {
  const cwd = getFlagValue(args, '--cwd', process.cwd());
  const rootDir = path.resolve(cwd);
  const dryRun = args.includes('--dry-run');
  const skipInstall = args.includes('--skip-install') || dryRun;
  const skipCodegen = args.includes('--skip-codegen') || dryRun;
  const skipSkill = args.includes('--skip-skill');
  const force = args.includes('--force');
  const allApps = args.includes('--all-apps');
  const monorepo = getFlagValue(args, '--monorepo', 'auto');
  const forgekitVersion = getFlagValue(args, '--forgekit-version', undefined);
  const architecture =
    getFlagValue(args, '--architecture', undefined) ??
    getFlagValue(args, '--arch', 'default');
  const directory =
    getFlagValue(args, '--directory', undefined) ?? getFlagValue(args, '--dir', undefined);
  const packageName =
    getFlagValue(args, '--package-name', undefined) ?? getFlagValue(args, '--name', undefined);
  const apps = getMultiFlagValues(args, '--app');

  const tree = createFsTree(rootDir, { dryRun });
  const summary = installForgekitMonorepo(tree, {
    monorepo,
    architecture,
    directory,
    packageName,
    apps,
    allApps,
    skipSkill,
    force,
    forgekitVersion,
  });

  if (dryRun) {
    console.log(
      `[dry-run] ForgeKit UI (${summary.monorepo}, arch: ${summary.architecture}) -> ${summary.libDir} (${summary.packageName})`
    );
    for (const change of tree.changes) {
      console.log(`  ${change.type.padEnd(6)} ${change.path}`);
    }
    console.log(`\nTotal staged file operations: ${tree.changes.length}`);
    return;
  }

  console.log(
    `Scaffolded ${summary.packageName} in ${summary.libDir} (${tree.changes.length} files written for ${summary.monorepo}, architecture: ${summary.architecture}).`
  );
  if (summary.wiredApps.length > 0) {
    console.log(
      `Wired consuming app(s) with designSystem: "@forgekit/ui" -> ${summary.wiredApps.join(', ')}`
    );
  }

  if (!skipInstall || !skipCodegen) {
    console.log('Running post-install Panda CSS v2 codegen...');
    runPostInstallSetup(rootDir, summary, { skipInstall, skipCodegen });
  } else {
    console.log(
      `Next steps:\n  1. ${summary.packageManager} install\n  2. cd ${summary.libDir} && npx panda codegen`
    );
  }
}

function cmdEject(args) {
  const itemId = args.find((arg) => !arg.startsWith('-'));
  if (!itemId) {
    console.error(
      'Error: missing <component-or-block-id>. Usage: forgekit-ui eject button [--dir libs/ui/forgekit-ui]'
    );
    process.exit(1);
  }
  const rootDir = path.resolve(getFlagValue(args, '--cwd', process.cwd()));
  const dryRun = args.includes('--dry-run');
  const force = args.includes('--force');
  const libDir =
    getFlagValue(args, '--directory', undefined) ?? getFlagValue(args, '--dir', undefined);
  const tree = createFsTree(rootDir, { dryRun });
  const res = ejectForgekitItemIntoTree(tree, {
    itemId,
    libDir,
    force,
  });
  console.log(
    `${dryRun ? '[dry-run] ' : ''}Synced ${res.kind} "${res.id}" -> ${res.outPath}`
  );
}

function cmdWireApp(args) {
  const appDir = args.find((arg) => !arg.startsWith('-'));
  if (!appDir) {
    console.error('Error: missing <app-dir>. Usage: forgekit-ui wire-app apps/web');
    process.exit(1);
  }
  const rootDir = path.resolve(getFlagValue(args, '--cwd', process.cwd()));
  const dryRun = args.includes('--dry-run');
  const tree = createFsTree(rootDir, { dryRun });
  const monorepo = detectMonorepo(tree, getFlagValue(args, '--monorepo', 'auto'));
  const packageManager = detectPackageManager(tree);
  const packageName = resolvePackageName(
    tree,
    getFlagValue(args, '--package-name', undefined) ?? getFlagValue(args, '--name', undefined)
  );

  const libDir =
    getFlagValue(args, '--directory', undefined) ?? getFlagValue(args, '--dir', undefined);

  wireConsumingApp(tree, {
    appDir,
    libDir,
    packageName,
    packageManager,
    monorepo,
  });

  for (const change of tree.changes) {
    console.log(`${dryRun ? '[dry-run] ' : ''}${change.type.padEnd(6)} ${change.path}`);
  }
}

function cmdAddFeature(args) {
  const positionals = [];
  const flagsWithValues = new Set(['--cwd', '--app', '--package-name', '--name']);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (flagsWithValues.has(arg)) {
      i += 1;
      continue;
    }
    if (!arg.startsWith('-')) {
      positionals.push(arg);
    }
  }
  const [feature, component] = positionals;
  if (!feature) {
    console.error(
      'Error: missing <feature>. Usage: forgekit-ui add-feature <feature> [component] [--app apps/web]'
    );
    process.exit(1);
  }
  const rootDir = path.resolve(getFlagValue(args, '--cwd', process.cwd()));
  const dryRun = args.includes('--dry-run');
  const force = args.includes('--force');
  const appDir = getFlagValue(args, '--app', 'apps/web');
  const tree = createFsTree(rootDir, { dryRun });
  const packageName = resolvePackageName(
    tree,
    getFlagValue(args, '--package-name', undefined) ?? getFlagValue(args, '--name', undefined)
  );
  const res = scaffoldFeatureIntoTree(tree, {
    appDir,
    feature,
    component,
    packageName,
    force,
  });
  console.log(
    `${dryRun ? '[dry-run] ' : ''}Scaffolded ${res.componentName} -> ${res.basePath}/ (${tree.changes.length} files)`
  );
}

function cmdList(args) {
  const registry = readJson('public/registry.json');
  const showComponents = args.includes('--components');

  if (showComponents) {
    console.log(`ForgeKit UI Components (${registry.components.length}):\n`);
    for (const item of registry.components) {
      console.log(
        `  ${item.id.padEnd(22)} ${item.category.padEnd(14)} ${item.name} (${item.recipeType})`
      );
    }
    return;
  }

  console.log(`ForgeKit UI Page Blocks (${registry.blocks.length}):\n`);
  for (const block of registry.blocks) {
    console.log(`  ${block.id.padEnd(26)} ${block.category.padEnd(8)} ${block.name}`);
  }
  console.log('\nRun `forgekit add <block-id> --dir src/components/blocks` to scaffold a block.');
}

function cmdAdd(args) {
  const blockId = args.find((arg) => !arg.startsWith('-'));
  if (!blockId) {
    console.error('Error: missing <block-id>. Run `forgekit list` to see available Page Blocks.');
    process.exit(1);
  }

  const blockSources = readJson('public/block-sources.json');
  const entry = blockSources[blockId.toLowerCase()];
  if (!entry) {
    console.error(
      `Error: unknown block "${blockId}". Available blocks:\n  ${Object.keys(blockSources).join(', ')}`
    );
    process.exit(1);
  }

  const targetDir = path.resolve(
    process.cwd(),
    getFlagValue(args, '--dir', 'src/components/blocks')
  );
  const customPkg = getFlagValue(args, '--package-name', 'forgekit-ui');
  const force = args.includes('--force');
  const outFile = path.join(targetDir, entry.fileName);

  if (existsSync(outFile) && !force) {
    console.error(
      `Refusing to overwrite existing file: ${outFile} (pass --force to overwrite).`
    );
    process.exit(1);
  }

  let source = entry.source;
  if (customPkg && customPkg !== 'forgekit-ui') {
    source = source
      .replace(/from\s+(['"])forgekit-ui\1/g, `from $1${customPkg}$1`)
      .replace(/from\s+(['"])forgekit-ui\/blocks\1/g, `from $1${customPkg}/blocks$1`);
  }

  mkdirSync(targetDir, { recursive: true });
  writeFileSync(outFile, source, 'utf8');

  const relOut = path.relative(process.cwd(), outFile) || outFile;
  console.log(`Added ${entry.name} -> ${relOut}`);
  console.log(`Ensure \`${customPkg}\` is installed or wired in your workspace.`);
  const usesArkDirect = entry.source.includes('@ark-ui/react');
  const directDeps = usesArkDirect ? 'lucide-react @ark-ui/react' : 'lucide-react';
  console.log(
    `If using pnpm with strict hoisting, also add direct block imports to your app: pnpm add ${directDeps}`
  );
}

function cmdInitSkill(args) {
  const skillPath = existsSync(path.join(pkgRoot, 'SKILL.md'))
    ? path.join(pkgRoot, 'SKILL.md')
    : path.join(pkgRoot, 'public/SKILL.md');
  const content = readFileSync(skillPath, 'utf8');

  const targetDir = path.resolve(
    process.cwd(),
    getFlagValue(args, '--dir', '.agents/skills/forgekit-ui')
  );
  const outFile = path.join(targetDir, 'SKILL.md');
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(outFile, content, 'utf8');

  const relOut = path.relative(process.cwd(), outFile) || outFile;
  console.log(`Installed ForgeKit UI Agent Skill -> ${relOut}`);
}

function cmdMcp() {
  const serverScript = path.join(pkgRoot, 'scripts/mcp-server.ts');
  if (!existsSync(serverScript)) {
    console.error('MCP server script not found in this installation.');
    process.exit(1);
  }
  const localTsx = path.join(pkgRoot, 'node_modules/tsx/dist/cli.mjs');
  const child = existsSync(localTsx)
    ? spawn(process.execPath, [localTsx, serverScript], { cwd: pkgRoot, stdio: 'inherit' })
    : spawn('npx', ['tsx', serverScript], {
        cwd: pkgRoot,
        stdio: 'inherit',
        shell: process.platform === 'win32',
      });
  child.on('exit', (code) => {
    process.exit(code ?? 0);
  });
}

function cmdAdopt(args) {
  const adoptScript = path.join(pkgRoot, 'scripts/adopt/cli.ts');
  if (!existsSync(adoptScript)) {
    console.error('Brand adoption CLI script not found in this installation.');
    process.exit(1);
  }
  const localTsx = path.join(pkgRoot, 'node_modules/tsx/dist/cli.mjs');
  const child = existsSync(localTsx)
    ? spawn(process.execPath, [localTsx, adoptScript, ...args], {
        cwd: process.cwd(),
        stdio: 'inherit',
      })
    : spawn('npx', ['tsx', adoptScript, ...args], {
        cwd: process.cwd(),
        stdio: 'inherit',
        shell: process.platform === 'win32',
      });
  child.on('exit', (code) => {
    process.exit(code ?? 0);
  });
}

const [command, ...rest] = process.argv.slice(2);

if (!command || command === '--help' || command === '-h' || command === 'help') {
  printHelp();
  process.exit(0);
}

try {
  switch (command) {
    case 'init':
      cmdInit(rest);
      break;
    case 'eject':
      cmdEject(rest);
      break;
    case 'wire-app':
      cmdWireApp(rest);
      break;
    case 'add-feature':
      cmdAddFeature(rest);
      break;
    case 'list':
      cmdList(rest);
      break;
    case 'add':
      cmdAdd(rest);
      break;
    case 'init-skill':
      cmdInitSkill(rest);
      break;
    case 'adopt':
      cmdAdopt(rest);
      break;
    case 'mcp':
      cmdMcp();
      break;
    default:
      console.error(`Unknown command: "${command}"\n`);
      printHelp();
      process.exit(1);
  }
} catch (error) {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
