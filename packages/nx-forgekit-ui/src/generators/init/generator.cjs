const { formatTreeIfDevkitAvailable, loadInstaller } = require('../../load-installer.cjs');

module.exports = async function forgekitNxInitGenerator(tree, options = {}) {
  const { installForgekitMonorepo, runPostInstallSetup } = await loadInstaller();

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

  await formatTreeIfDevkitAvailable(tree, options.skipFormat);

  return async () => {
    if (options.skipInstall && options.skipCodegen) return;
    runPostInstallSetup(tree.root, summary, {
      skipInstall: Boolean(options.skipInstall),
      skipCodegen: Boolean(options.skipCodegen),
    });
  };
};
