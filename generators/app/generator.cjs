const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = async function forgekitAppGenerator(tree, options = {}) {
  const installerUrl = pathToFileURL(
    path.resolve(__dirname, '../../bin/monorepo-installer.mjs')
  ).href;
  const { detectPackageManager, resolvePackageName, wireConsumingApp } = await import(installerUrl);

  const packageName = resolvePackageName(tree, options.packageName);
  const packageManager = detectPackageManager(tree);
  wireConsumingApp(tree, {
    appDir: options.app,
    libDir: options.directory,
    packageName,
    packageManager,
    monorepo: 'nx',
  });
};
