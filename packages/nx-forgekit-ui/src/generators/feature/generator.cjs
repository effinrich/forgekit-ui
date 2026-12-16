const { formatTreeIfDevkitAvailable, loadRootGenerator } = require('../../load-installer.cjs');

const rootGenerator = loadRootGenerator('feature');

module.exports = async function forgekitNxFeatureGenerator(tree, options = {}) {
  const result = await rootGenerator(tree, options);
  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
  return result;
};
