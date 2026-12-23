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

function readFlagValue(argv, flag) {
  const eq = `${flag}=`;
  const idx = argv.findIndex((arg) => arg === flag || arg.startsWith(eq));
  if (idx === -1) return null;
  const head = argv[idx];
  if (head.startsWith(eq) && head.length > eq.length) return head.slice(eq.length);
  return argv[idx + 1] ?? null;
}

/**
 * Turbo's rust CLI rewrites `turbo gen <name> --args a b` as
 * `gen raw run --json '{"generator_name":"...","args":["a","b"]}'`.
 * Direct `--args` still works when @turbo/gen is invoked by hand.
 */
export function parseTurboGenArgs(argv = process.argv) {
  const idx = argv.findIndex((arg) => arg === '--args' || arg.startsWith('--args='));
  if (idx !== -1) {
    const out = [];
    const head = argv[idx];
    if (head.startsWith('--args=') && head.length > '--args='.length) {
      out.push(head.slice('--args='.length));
    }
    for (let i = idx + 1; i < argv.length; i += 1) {
      const arg = argv[i];
      if (arg === '--') continue;
      if (arg.startsWith('-')) break;
      out.push(arg);
    }
    if (out.length > 0) return out;
  }

  const jsonRaw = readFlagValue(argv, '--json');
  if (!jsonRaw) return [];
  try {
    const parsed = JSON.parse(jsonRaw);
    return Array.isArray(parsed?.args) ? parsed.args.map(String) : [];
  } catch {
    return [];
  }
}

export function looksLikeAppDir(value) {
  const v = String(value || '')
    .trim()
    .replace(/\\/g, '/');
  if (!v) return false;
  return v.includes('/') || /^(apps|packages|libs)($|[-_])/i.test(v);
}

export function resolveForgekitFeatureAnswers(raw = {}, argv = process.argv) {
  const turboArgs = parseTurboGenArgs(argv);
  const fromFields = [raw.appDir, raw.feature, raw.component]
    .map((v) => String(v || '').trim())
    .filter(Boolean);
  const values = turboArgs.length > 0 ? turboArgs : fromFields;

  let appDir = String(raw.appDir || '').trim();
  let feature = String(raw.feature || '').trim();
  let component = String(raw.component || '').trim();

  if (values.length > 0) {
    if (looksLikeAppDir(values[0])) {
      appDir = values[0];
      feature = values[1] || feature;
      component = values[2] || component;
    } else {
      feature = values[0] || feature;
      if (values.length >= 3 && looksLikeAppDir(values[2])) {
        component = values[1] || component;
        appDir = values[2];
      } else if (values.length === 2 && looksLikeAppDir(values[1])) {
        appDir = values[1];
      } else {
        component = values[1] || component;
        if (values[2]) appDir = values[2];
      }
    }
  }

  return {
    appDir: appDir || 'apps/web',
    feature,
    component: component || feature,
  };
}

const FEATURE_ARGS_USAGE =
  'Usage:\n' +
  '  npx turbo gen forgekit-feature --args billing invoice-table\n' +
  '  npx turbo gen forgekit-feature --args apps/web billing invoice-table';

async function collectForgekitFeatureAnswers(inquirerOrCtx = {}) {
  const existing = inquirerOrCtx.answers && typeof inquirerOrCtx.answers === 'object'
    ? inquirerOrCtx.answers
    : {};
  const turboArgs = parseTurboGenArgs();
  if (turboArgs.length > 0) {
    const resolved = resolveForgekitFeatureAnswers(existing);
    if (!resolved.feature) {
      throw new Error(`Missing feature name. ${FEATURE_ARGS_USAGE}`);
    }
    return resolved;
  }

  const prompt =
    typeof inquirerOrCtx.prompt === 'function'
      ? inquirerOrCtx.prompt.bind(inquirerOrCtx)
      : typeof inquirerOrCtx === 'function'
        ? inquirerOrCtx
        : inquirerOrCtx.prompt
          ? inquirerOrCtx.prompt
          : null;

  if (!process.stdin.isTTY || typeof prompt !== 'function') {
    const resolved = resolveForgekitFeatureAnswers(existing);
    if (!resolved.feature) {
      throw new Error(
        `turbo gen forgekit-feature needs a TTY or --args. ${FEATURE_ARGS_USAGE}`
      );
    }
    return resolved;
  }

  const prompted = await prompt([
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
    {
      type: 'input',
      name: 'appDir',
      message: 'Target application directory:',
      default: 'apps/web',
    },
  ]);
  return resolveForgekitFeatureAnswers({ ...existing, ...prompted }, []);
}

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
    prompts: collectForgekitFeatureAnswers,
    actions: [
      function addFeatureAction(answers) {
        const resolved = resolveForgekitFeatureAnswers(answers);
        if (!resolved.feature) {
          throw new Error(`Missing feature name. ${FEATURE_ARGS_USAGE}`);
        }
        const rootDir = answers?.turbo?.paths?.root || process.cwd();
        const tree = createFsTree(rootDir);
        const packageName = resolvePackageName(tree, defaults.packageName);
        const result = scaffoldFeatureIntoTree(tree, {
          appDir: resolved.appDir,
          feature: resolved.feature,
          component: resolved.component,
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
