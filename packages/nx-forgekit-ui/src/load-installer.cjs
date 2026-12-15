const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function loadInstaller() {
  const localRepoPath = path.resolve(__dirname, '../../../bin/monorepo-installer.mjs');
  if (fs.existsSync(localRepoPath)) {
    return import(pathToFileURL(localRepoPath).href);
  }
  return import('forgekit-ui/monorepo-installer');
}

function loadRootGenerator(name) {
  const localPath = path.resolve(__dirname, `../../../generators/${name}/generator.cjs`);
  if (fs.existsSync(localPath)) {
    return require(localPath);
  }
  return require(`forgekit-ui/generators/${name}/generator.cjs`);
}

async function formatTreeIfDevkitAvailable(tree, skipFormat) {
  if (skipFormat) return;
  try {
    const devkit = require('@nx/devkit');
    if (typeof devkit.formatFiles === 'function') {
      await devkit.formatFiles(tree);
    }
  } catch {
    // @nx/devkit formatting is optional during standalone unit/e2e runs without prettier
  }
}

module.exports = {
  loadInstaller,
  loadRootGenerator,
  formatTreeIfDevkitAvailable,
};
