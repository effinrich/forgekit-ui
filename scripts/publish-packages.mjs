#!/usr/bin/env node
/**
 * Publish forgekit-ui and nx-forgekit-ui at the same version.
 * Owner-only. Does not bump versions — bump package.json files first.
 *
 *   npm run release:npm
 *   npm run release:npm -- --dry-run
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const pluginDir = path.join(root, 'packages/nx-forgekit-ui');

const core = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const plugin = JSON.parse(readFileSync(path.join(pluginDir, 'package.json'), 'utf8'));

if (core.version !== plugin.version) {
  console.error(
    `Version mismatch: forgekit-ui@${core.version} vs nx-forgekit-ui@${plugin.version}`
  );
  process.exit(1);
}
if (plugin.dependencies?.['forgekit-ui'] !== `^${core.version}`) {
  console.error(`nx-forgekit-ui must depend on forgekit-ui@^${core.version}`);
  process.exit(1);
}

function publish(cwd) {
  const args = ['publish', '--access', 'public'];
  if (dryRun) args.push('--dry-run');
  const rel = path.relative(root, cwd) || '.';
  console.log(`\n$ npm ${args.join(' ')}  (cwd: ${rel})`);
  const result = spawnSync('npm', args, { cwd, stdio: 'inherit' });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

publish(root);
publish(pluginDir);
console.log(`\nPublished forgekit-ui@${core.version} and nx-forgekit-ui@${plugin.version}`);
