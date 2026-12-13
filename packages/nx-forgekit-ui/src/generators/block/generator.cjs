const { formatTreeIfDevkitAvailable, loadInstaller } = require('../../load-installer.cjs');

module.exports = async function forgekitNxBlockGenerator(tree, options = {}) {
  const { resolvePackageName, scaffoldBlockIntoTree } = await loadInstaller();

  const packageName = resolvePackageName(tree, options.packageName);
  scaffoldBlockIntoTree(tree, {
    blockId: options.block,
    targetDir: options.directory || 'apps/web/src/components/blocks',
    packageName,
    force: Boolean(options.force),
  });

  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
};
