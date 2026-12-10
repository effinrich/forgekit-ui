#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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

function printHelp() {
  console.log(`ForgeKit UI CLI (forgekit-ui)

Usage:
  forgekit-ui list [--components]               List all 10 Page Blocks (or 85 components)
  forgekit-ui add <block-id> [--dir <path>]     Copy an open-code Page Block into your project
  forgekit-ui init-skill [--dir <path>]         Install SKILL.md for AI coding agents
  forgekit-ui mcp                               Launch the local ForgeKit stdio MCP server

Examples:
  npx forgekit-ui list
  npx forgekit-ui add ai-chat-workspace --dir src/components/blocks
  npx forgekit-ui add ai-agent-run-inspector --dir src/components/blocks
  npx forgekit-ui init-skill --dir .agents/skills/forgekit-ui
`);
}

function cmdList(args) {
  const registry = readJson('public/registry.json');
  const showComponents = args.includes('--components');

  if (showComponents) {
    console.log(`ForgeKit UI Components (${registry.components.length}):\n`);
    for (const item of registry.components) {
      console.log(`  ${item.id.padEnd(22)} ${item.category.padEnd(14)} ${item.name} (${item.recipeType})`);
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

  const targetDir = path.resolve(process.cwd(), getFlagValue(args, '--dir', 'src/components/blocks'));
  const force = args.includes('--force');
  const outFile = path.join(targetDir, entry.fileName);

  if (existsSync(outFile) && !force) {
    console.error(`Refusing to overwrite existing file: ${outFile} (pass --force to overwrite).`);
    process.exit(1);
  }

  mkdirSync(targetDir, { recursive: true });
  writeFileSync(outFile, entry.source, 'utf8');

  const relOut = path.relative(process.cwd(), outFile) || outFile;
  console.log(`Added ${entry.name} -> ${relOut}`);
  console.log(`Ensure \`forgekit-ui\` and \`forgekit-ui/styles.css\` are installed in your app.`);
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

const [command, ...rest] = process.argv.slice(2);

if (!command || command === '--help' || command === '-h' || command === 'help') {
  printHelp();
  process.exit(0);
}

switch (command) {
  case 'list':
    cmdList(rest);
    break;
  case 'add':
    cmdAdd(rest);
    break;
  case 'init-skill':
    cmdInitSkill(rest);
    break;
  case 'mcp':
    cmdMcp();
    break;
  default:
    console.error(`Unknown command: "${command}"\n`);
    printHelp();
    process.exit(1);
}
