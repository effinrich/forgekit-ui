const { formatTreeIfDevkitAvailable, loadRootGenerator } = require('../../load-installer.cjs');

const rootGenerator = loadRootGenerator('app');

module.exports = async function forgekitNxAppGenerator(tree, options = {}) {
  const result = await rootGenerator(tree, options);
  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
  return result;
};
