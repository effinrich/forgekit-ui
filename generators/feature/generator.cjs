const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = async function forgekitFeatureGenerator(tree, options = {}) {
  const installerUrl = pathToFileURL(
    path.resolve(__dirname, '../../bin/monorepo-installer.mjs')
  ).href;
  const { resolvePackageName, scaffoldFeatureIntoTree } = await import(installerUrl);

  const packageName = resolvePackageName(tree, options.packageName);
  scaffoldFeatureIntoTree(tree, {
    appDir: options.app || 'apps/web',
    feature: options.feature,
    component: options.component || options.feature,
    packageName,
    force: Boolean(options.force),
  });
};
