import path from 'node:path';
import {
  createFsTree,
  detectPackageManager,
  ejectForgekitItemIntoTree,
  installForgekitMonorepo,
  loadBlockSources,
  resolvePackageName,
  runPostInstallSetup,
  scaffoldBlockIntoTree,
  scaffoldFeatureIntoTree,
  wireConsumingApp,
} from './monorepo-installer.mjs';

/**
 * Registers ForgeKit UI generators (`forgekit-init`, `forgekit-app`, `forgekit-block`)
 * onto a Turborepo `@turbo/gen` Plop instance (`turbo/generators/config.ts`).
 */
export function registerForgekitGenerators(plop, defaults = {}) {
  const blockSources = loadBlockSources();
  const blockIds = Object.keys(blockSources);

  plop.setGenerator('forgekit-init', {
    description:
      'Install ForgeKit UI open-code design system, Storybook, Chromatic config, and Panda CSS v2 panda lib into packages/ui/forgekit-ui',
    prompts: [
      {
        type: 'input',
        name: 'directory',
        message: 'Where should the ForgeKit UI package be installed?',
        default: defaults.libraryDir || 'packages/ui/forgekit-ui',
      },
      {
        type: 'input',
        name: 'packageName',
        message: 'Package name for the UI library (leave blank to infer @<workspace>/forgekit-ui):',
        default: defaults.packageName || '',
      },
      {
        type: 'list',
        name: 'architecture',
        message: 'Which application architecture should consuming apps use?',
        choices: [
          {
            name: 'default — Keep existing project structure (UI kit + Storybook + Panda designSystem only)',
            value: 'default',
          },
          {
            name: 'feature-based — Feature folders (src/features/<feature>/<component>/ + validate.mjs gate)',
            value: 'feature-based',
          },
          {
            name: 'fsd — Feature-Sliced Design (feature-sliced-design-skill layers, public APIs, closed gate)',
            value: 'fsd',
          },
        ],
        default: defaults.architecture || 'default',
      },
      {
        type: 'input',
        name: 'app',
        message: 'Optional consuming app path(s) to wire with designSystem (comma-separated, e.g. apps/web):',
        default: '',
      },
    ],
    actions: [
      function installAction(answers) {
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const summary = installForgekitMonorepo(tree, {
          monorepo: 'turbo',
          architecture: answers.architecture || defaults.architecture || 'default',
          directory: answers.directory,
          packageName: answers.packageName || undefined,
          app: answers.app || undefined,
          force: true,
        });
        runPostInstallSetup(rootDir, summary, {
          skipInstall: Boolean(defaults.skipInstall),
          skipCodegen: Boolean(defaults.skipCodegen),
        });
        return `Installed ${summary.packageName} in ${summary.libDir} (${tree.changes.length} files written)`;
      },
    ],
  });

  plop.setGenerator('forgekit-app', {
    description:
      'Wire an existing Turborepo app to consume ForgeKit UI via Panda CSS v2 designSystem',
    prompts: [
      {
        type: 'input',
        name: 'appDir',
        message: 'Path to the consuming app directory (e.g. apps/web):',
        default: 'apps/web',
      },
      {
        type: 'input',
        name: 'packageName',
        message: 'ForgeKit UI workspace package name:',
        default: defaults.packageName || '',
      },
    ],
    actions: [
      function wireAppAction(answers) {
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const packageName = resolvePackageName(tree, answers.packageName || defaults.packageName);
        const packageManager = detectPackageManager(tree);
        wireConsumingApp(tree, {
          appDir: answers.appDir,
          libDir: defaults.libraryDir,
          packageName,
          packageManager,
          monorepo: 'turbo',
        });
        return `Wired ${answers.appDir} -> designSystem: "forgekit-ui" (${packageName})`;
      },
    ],
  });

  plop.setGenerator('forgekit-block', {
    description: 'Copy an open-code ForgeKit UI Page Block into an app or library directory',
    prompts: [
      {
        type: 'list',
        name: 'blockId',
        message: 'Select a ForgeKit UI Page Block:',
        choices: blockIds,
      },
      {
        type: 'input',
        name: 'targetDir',
        message: 'Destination directory relative to workspace root:',
        default: 'apps/web/src/components/blocks',
      },
    ],
    actions: [
      function addBlockAction(answers) {
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const packageName = resolvePackageName(tree, defaults.packageName);
        const result = scaffoldBlockIntoTree(tree, {
          blockId: answers.blockId,
          targetDir: path.posix.normalize(answers.targetDir),
          packageName,
          force: true,
        });
        return `Added ${result.blockName} -> ${result.outPath}`;
      },
    ],
  });

  plop.setGenerator('forgekit-feature', {
    description:
      'Scaffold a feature-based architecture component folder (<app>/src/features/<feature>/<component>/)',
    prompts: [
      {
        type: 'input',
        name: 'appDir',
        message: 'Target application directory:',
        default: 'apps/web',
      },
      {
        type: 'input',
        name: 'feature',
        message: 'Feature name (kebab-case, e.g. billing):',
      },
      {
        type: 'input',
        name: 'component',
        message: 'Component name (kebab-case, leave blank to match feature name):',
        default: '',
      },
    ],
    actions: [
      function addFeatureAction(answers) {
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const packageName = resolvePackageName(tree, defaults.packageName);
        const result = scaffoldFeatureIntoTree(tree, {
          appDir: answers.appDir,
          feature: answers.feature,
          component: answers.component || undefined,
          packageName,
        });
        return `Scaffolded ${result.componentName} -> ${result.basePath}/`;
      },
    ],
  });

  plop.setGenerator('forgekit-eject', {
    description:
      'Eject any ForgeKit UI component or block (+ story) into your UI wrapper library for local customization',
    prompts: [
      {
        type: 'input',
        name: 'itemId',
        message: 'Component or block ID to eject (e.g. button, dialog, ai-chat-workspace):',
      },
      {
        type: 'input',
        name: 'directory',
        message: 'UI wrapper library path:',
        default: defaults.libraryDir || 'packages/ui/forgekit-ui',
      },
    ],
    actions: [
      function ejectAction(answers) {
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const res = ejectForgekitItemIntoTree(tree, {
          itemId: answers.itemId,
          libDir: answers.directory || defaults.libraryDir,
          monorepo: 'turbo',
          force: true,
        });
        return `Ejected ${res.kind} "${res.id}" -> ${res.outPath}`;
      },
    ],
  });
}

export default function generator(plop) {
  registerForgekitGenerators(plop);
}
