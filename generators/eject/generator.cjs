const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = async function forgekitEjectGenerator(tree, options = {}) {
  const installerUrl = pathToFileURL(
    path.resolve(__dirname, '../../bin/monorepo-installer.mjs')
  ).href;
  const { ejectForgekitItemIntoTree } = await import(installerUrl);

  ejectForgekitItemIntoTree(tree, {
    itemId: options.item,
    libDir: options.directory,
    monorepo: 'nx',
    force: Boolean(options.force),
  });
};
