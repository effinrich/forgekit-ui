const { formatTreeIfDevkitAvailable, loadRootGenerator } = require('../../load-installer.cjs');

const rootGenerator = loadRootGenerator('eject');

module.exports = async function forgekitNxEjectGenerator(tree, options = {}) {
  const result = await rootGenerator(tree, options);
  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
  return result;
};
