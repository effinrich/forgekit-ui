const { formatTreeIfDevkitAvailable, loadRootGenerator } = require('../../load-installer.cjs');

const rootGenerator = loadRootGenerator('init');

module.exports = async function forgekitNxInitGenerator(tree, options = {}) {
  const result = await rootGenerator(tree, options);
  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
  return result;
};
