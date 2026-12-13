const { formatTreeIfDevkitAvailable, loadInstaller } = require('../../load-installer.cjs');

module.exports = async function forgekitNxFeatureGenerator(tree, options = {}) {
  const { resolvePackageName, scaffoldFeatureIntoTree } = await loadInstaller();

  const packageName = resolvePackageName(tree, options.packageName);
  scaffoldFeatureIntoTree(tree, {
    appDir: options.app || 'apps/web',
    feature: options.feature,
    component: options.component || options.feature,
    packageName,
    force: Boolean(options.force),
  });

  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
};
