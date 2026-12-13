const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = async function forgekitInitGenerator(tree, options = {}) {
  const installerUrl = pathToFileURL(
    path.resolve(__dirname, '../../bin/monorepo-installer.mjs')
  ).href;
  const { installForgekitMonorepo, runPostInstallSetup } = await import(installerUrl);

  const summary = installForgekitMonorepo(tree, {
    monorepo: 'nx',
    architecture: options.architecture || 'default',
    directory: options.directory,
    packageName: options.packageName,
    app: options.app,
    allApps: Boolean(options.allApps),
    skipSkill: Boolean(options.skipSkill),
    force: options.force !== false,
  });

  return async () => {
    if (options.skipInstall && options.skipCodegen) return;
    runPostInstallSetup(tree.root, summary, {
      skipInstall: Boolean(options.skipInstall),
      skipCodegen: Boolean(options.skipCodegen),
    });
  };
};
