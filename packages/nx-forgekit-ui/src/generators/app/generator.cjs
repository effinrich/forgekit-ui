const { formatTreeIfDevkitAvailable, loadInstaller } = require('../../load-installer.cjs');

module.exports = async function forgekitNxAppGenerator(tree, options = {}) {
  const { detectPackageManager, resolvePackageName, wireConsumingApp } = await loadInstaller();

  const packageName = resolvePackageName(tree, options.packageName);
  const packageManager = detectPackageManager(tree);
  wireConsumingApp(tree, {
    appDir: options.app,
    libDir: options.directory,
    packageName,
    packageManager,
    monorepo: 'nx',
  });

  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
};
