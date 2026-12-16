const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = async function forgekitBlockGenerator(tree, options = {}) {
  const installerUrl = pathToFileURL(
    path.resolve(__dirname, '../../bin/monorepo-installer.mjs')
  ).href;
  const { resolvePackageName, scaffoldBlockIntoTree } = await import(installerUrl);

  const packageName = resolvePackageName(tree, options.packageName);
  scaffoldBlockIntoTree(tree, {
    blockId: options.block,
    targetDir: options.directory || 'apps/web/src/components/blocks',
    packageName,
    force: Boolean(options.force),
  });
};
