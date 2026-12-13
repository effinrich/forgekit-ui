const { formatTreeIfDevkitAvailable, loadInstaller } = require('../../load-installer.cjs');

module.exports = async function forgekitNxEjectGenerator(tree, options = {}) {
  const { ejectForgekitItemIntoTree } = await loadInstaller();

  ejectForgekitItemIntoTree(tree, {
    itemId: options.item,
    libDir: options.directory,
    monorepo: 'nx',
    force: Boolean(options.force),
  });

  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
};
