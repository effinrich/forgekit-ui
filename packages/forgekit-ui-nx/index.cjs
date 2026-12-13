const initGenerator = require('./src/generators/init/generator.cjs');
const appGenerator = require('./src/generators/app/generator.cjs');
const blockGenerator = require('./src/generators/block/generator.cjs');
const featureGenerator = require('./src/generators/feature/generator.cjs');

module.exports = {
  initGenerator,
  libraryGenerator: initGenerator,
  appGenerator,
  blockGenerator,
  featureGenerator,
};
