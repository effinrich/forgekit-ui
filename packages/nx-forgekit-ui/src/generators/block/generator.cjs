const { formatTreeIfDevkitAvailable, loadRootGenerator } = require('../../load-installer.cjs');

const rootGenerator = loadRootGenerator('block');

module.exports = async function forgekitNxBlockGenerator(tree, options = {}) {
  const result = await rootGenerator(tree, options);
  await formatTreeIfDevkitAvailable(tree, options.skipFormat);
  return result;
};
