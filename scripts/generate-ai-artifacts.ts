import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
    parseSync,
    type Comment,
    type TSInterfaceDeclaration,
    type TSSignature,
    type TSType,
    type TSTypeAliasDeclaration,
} from 'oxc-parser';
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from '../src/preset/tokens-metadata.ts';
import { BLOCK_CATEGORIES, BLOCK_REGISTRY } from '../src/shared/blocks/block-registry.ts';
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from '../src/shared/catalog/component-registry.ts';

/** Shared with catalog-queries validate_snippet and forgekit_api/validate.py */
const VALIDATE_HELPER_EXPORTS = [
  'createSelectCollection',
  'createComboboxCollection',
  'createListboxCollection',
  'createTreeCollection',
  'Highlight',
  'parseColor',
  'useTour',
  'Toaster',
  'createToaster',
  'createForgekitPreset',
  'forgekitPreset',
  'obsidianPreset',
  'COMPONENT_REGISTRY',
  'CATALOG_CATEGORIES',
  'BLOCK_REGISTRY',
  'BLOCK_CATEGORIES',
] as const;

export interface PropDocEntry {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description?: string;
}

interface ExtractedRecipeSchema {
  variants: Record<string, string[]>;
  defaultVariants: Record<string, string>;
}

interface ExtractedComponentApi {
  callable: boolean;
  props: PropDocEntry[];
  variants: Record<string, string[]>;
  defaultVariants: Record<string, string>;
}

function findMatchingBrace(source: string, openIndex: number): number {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let escaped = false;

  for (let i = openIndex; i < source.length; i += 1) {
    const ch = source[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (!inDouble && !inTemplate && ch === "'") {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && !inTemplate && ch === '"') {
      inDouble = !inDouble;
      continue;
    }
    if (!inSingle && !inDouble && ch === '`') {
      inTemplate = !inTemplate;
      continue;
    }
    if (inSingle || inDouble || inTemplate) continue;

    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function extractTopLevelObjectKeys(objectBody: string): Array<{ key: string; start: number; end: number }> {
  const entries: Array<{ key: string; start: number; end: number }> = [];
  let depth = 0;
  let i = 0;

  while (i < objectBody.length) {
    const ch = objectBody[i];
    if (ch === '{' || ch === '[' || ch === '(') {
      depth += 1;
      i += 1;
      continue;
    }
    if (ch === '}' || ch === ']' || ch === ')') {
      depth -= 1;
      i += 1;
      continue;
    }

    if (depth === 0) {
      const rest = objectBody.slice(i);
      const match = /^(['"]?)([A-Za-z0-9_-]+)\1\s*:\s*\{/.exec(rest);
      if (match) {
        const braceStart = i + match[0].length - 1;
        const braceEnd = findMatchingBrace(objectBody, braceStart);
        if (braceEnd !== -1) {
          entries.push({ key: match[2], start: braceStart, end: braceEnd });
          i = braceEnd + 1;
          continue;
        }
      }
    }
    i += 1;
  }

  return entries;
}

function extractRecipeSchema(source: string): ExtractedRecipeSchema {
  const variants: Record<string, string[]> = {};
  const defaultVariants: Record<string, string> = {};

  const variantsMatch = /\bvariants\s*:\s*\{/.exec(source);
  if (variantsMatch) {
    const openIdx = variantsMatch.index + variantsMatch[0].length - 1;
    const closeIdx = findMatchingBrace(source, openIdx);
    if (closeIdx !== -1) {
      const body = source.slice(openIdx + 1, closeIdx);
      const propEntries = extractTopLevelObjectKeys(body);
      for (const prop of propEntries) {
        const optionBody = body.slice(prop.start + 1, prop.end);
        const optionKeys = extractTopLevelObjectKeys(optionBody).map((entry) => entry.key);
        if (optionKeys.length > 0) {
          variants[prop.key] = optionKeys;
        }
      }
    }
  }

  const defaultsMatch = /\bdefaultVariants\s*:\s*\{/.exec(source);
  if (defaultsMatch) {
    const openIdx = defaultsMatch.index + defaultsMatch[0].length - 1;
    const closeIdx = findMatchingBrace(source, openIdx);
    if (closeIdx !== -1) {
      const body = source.slice(openIdx + 1, closeIdx);
      const pairRe = /([A-Za-z0-9_-]+)\s*:\s*['"]([^'"]+)['"]/g;
      let pair = pairRe.exec(body);
      while (pair !== null) {
        defaultVariants[pair[1]] = pair[2];
        pair = pairRe.exec(body);
      }
    }
  }

  return { variants, defaultVariants };
}

function normalizeTypeText(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

function extractJsDocInfo(
  nodeStart: number,
  source: string,
  comments: ReadonlyArray<Comment>
): { description?: string; defaultValue?: string } {
  let leading: Comment | undefined;
  for (const comment of comments) {
    if (comment.end > nodeStart) break;
    if (comment.type === 'Block' && comment.value.startsWith('*')) {
      const gap = source.slice(comment.end, nodeStart);
      if (gap.trim() === '') {
        leading = comment;
      }
    }
  }
  if (!leading) return {};

  const cleanedLines = leading.value
    .replace(/^\*/, '')
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean);

  let defaultValue: string | undefined;
  const descriptionLines: string[] = [];

  for (const line of cleanedLines) {
    const inlineDefault = /@default\s+(.+?)(?=\s+@[a-zA-Z]|$)/.exec(line);
    if (inlineDefault) {
      defaultValue = inlineDefault[1].trim();
      const withoutTag = line
        .replace(inlineDefault[0], '')
        .replace(/\s+/g, ' ')
        .trim();
      if (withoutTag && !withoutTag.startsWith('@')) {
        descriptionLines.push(withoutTag);
      }
      continue;
    }
    if (line.startsWith('@')) continue;
    descriptionLines.push(line);
  }

  return {
    description: descriptionLines.length > 0 ? descriptionLines.join(' ') : undefined,
    defaultValue,
  };
}

function collectPropertySignatures(
  members: ReadonlyArray<TSSignature>,
  source: string,
  comments: ReadonlyArray<Comment>,
  out: PropDocEntry[]
): void {
  for (const member of members) {
    if (member.type !== 'TSPropertySignature') continue;
    const rawKey = source.slice(member.key.start, member.key.end);
    const propName = rawKey.replace(/^['"]|['"]$/g, '');
    const propType = member.typeAnnotation
      ? normalizeTypeText(
          source.slice(
            member.typeAnnotation.typeAnnotation.start,
            member.typeAnnotation.typeAnnotation.end
          )
        )
      : 'unknown';
    const required = !member.optional;
    const jsdoc = extractJsDocInfo(member.start, source, comments);
    out.push({
      name: propName,
      type: propType,
      required,
      ...(jsdoc.defaultValue ? { defaultValue: jsdoc.defaultValue } : {}),
      ...(jsdoc.description ? { description: jsdoc.description } : {}),
    });
  }
}

function extractPropsFromTypeNode(
  typeNode: TSType,
  source: string,
  comments: ReadonlyArray<Comment>,
  out: PropDocEntry[]
): void {
  if (typeNode.type === 'TSTypeLiteral') {
    collectPropertySignatures(typeNode.members, source, comments, out);
  } else if (typeNode.type === 'TSIntersectionType') {
    for (const part of typeNode.types) {
      extractPropsFromTypeNode(part, source, comments, out);
    }
  } else if (typeNode.type === 'TSParenthesizedType') {
    extractPropsFromTypeNode(typeNode.typeAnnotation, source, comments, out);
  }
}

function extractTsPropsAndCallable(
  filePath: string,
  source: string,
  exportName: string,
  recipeType?: 'cva' | 'sva'
): { props: PropDocEntry[]; callable: boolean } {
  const parsed = parseSync(filePath, source);
  const targetPropsName = `${exportName}Props`;
  const props: PropDocEntry[] = [];
  let callable = recipeType === 'cva';

  let fallbackPropsDecl: TSInterfaceDeclaration | TSTypeAliasDeclaration | null = null;
  let exactPropsDecl: TSInterfaceDeclaration | TSTypeAliasDeclaration | null = null;

  for (const stmt of parsed.program.body) {
    if (stmt.type !== 'ExportNamedDeclaration' || !stmt.declaration) continue;
    const decl = stmt.declaration;

    if (decl.type === 'TSInterfaceDeclaration') {
      if (decl.id.name === targetPropsName) {
        exactPropsDecl = decl;
      } else if (!fallbackPropsDecl && decl.id.name.endsWith('Props')) {
        fallbackPropsDecl = decl;
      }
    } else if (decl.type === 'TSTypeAliasDeclaration') {
      if (decl.id.name === targetPropsName) {
        exactPropsDecl = decl;
      } else if (!fallbackPropsDecl && decl.id.name.endsWith('Props')) {
        fallbackPropsDecl = decl;
      }
    } else if (decl.type === 'FunctionDeclaration' && decl.id?.name === exportName) {
      callable = true;
    } else if (decl.type === 'VariableDeclaration') {
      for (const declarator of decl.declarations) {
        if (
          declarator.id.type !== 'Identifier' ||
          declarator.id.name !== exportName ||
          !declarator.init
        ) {
          continue;
        }
        const init = declarator.init;
        if (init.type === 'ArrowFunctionExpression' || init.type === 'FunctionExpression') {
          callable = true;
        } else if (init.type === 'CallExpression') {
          const callee = source.slice(init.callee.start, init.callee.end);
          if (
            callee === 'Object.assign' ||
            callee === 'forwardRef' ||
            callee === 'React.forwardRef' ||
            callee === 'styled' ||
            callee.endsWith('.forwardRef')
          ) {
            callable = true;
          }
        }
      }
    }
  }

  const chosen = exactPropsDecl ?? fallbackPropsDecl;
  if (chosen) {
    if (chosen.type === 'TSInterfaceDeclaration') {
      collectPropertySignatures(chosen.body.body, source, parsed.comments, props);
    } else if (chosen.type === 'TSTypeAliasDeclaration') {
      extractPropsFromTypeNode(chosen.typeAnnotation, source, parsed.comments, props);
    }
  }

  return { props, callable };
}

function mergeVariantProps(
  extractedProps: PropDocEntry[],
  schema: ExtractedRecipeSchema
): PropDocEntry[] {
  const existing = new Set(extractedProps.map((p) => p.name));
  const merged = [...extractedProps];

  for (const [variantName, values] of Object.entries(schema.variants)) {
    const unionType = values.map((v) => `"${v}"`).join(' | ');
    const defaultVal = schema.defaultVariants[variantName]
      ? `"${schema.defaultVariants[variantName]}"`
      : undefined;

    if (existing.has(variantName)) {
      const idx = merged.findIndex((p) => p.name === variantName);
      if (idx !== -1 && !merged[idx].defaultValue && defaultVal) {
        merged[idx] = { ...merged[idx], defaultValue: defaultVal };
      }
      continue;
    }

    merged.push({
      name: variantName,
      type: unionType,
      required: false,
      ...(defaultVal ? { defaultValue: defaultVal } : {}),
      description: 'Visual style variant',
    });
  }

  return merged;
}

function extractComponentApi(
  componentId: string,
  componentName: string,
  recipeType: 'cva' | 'sva'
): ExtractedComponentApi {
  const filePath = path.resolve(process.cwd(), `src/shared/ui/${componentId}/${componentId}.tsx`);
  try {
    const source = readFileSync(filePath, 'utf8');
    const schema = extractRecipeSchema(source);
    const { props, callable } = extractTsPropsAndCallable(filePath, source, componentName, recipeType);
    return {
      callable,
      props: mergeVariantProps(props, schema),
      variants: schema.variants,
      defaultVariants: schema.defaultVariants,
    };
  } catch {
    return { callable: recipeType === 'cva', props: [], variants: {}, defaultVariants: {} };
  }
}

function extractBlockProps(blockId: string, blockName: string): PropDocEntry[] {
  const filePath = path.resolve(process.cwd(), `src/shared/blocks/${blockId}/${blockId}.tsx`);
  try {
    const source = readFileSync(filePath, 'utf8');
    const { props } = extractTsPropsAndCallable(filePath, source, blockName);
    return props;
  } catch {
    return [];
  }
}

function readInstallableBlockSource(blockId: string): string {
  const filePath = path.resolve(process.cwd(), `src/shared/blocks/${blockId}/${blockId}.tsx`);
  const raw = readFileSync(filePath, 'utf8');
  return raw
    .replace(/from\s+['"]\.\.\/\.\.\/ui['"]/g, "from 'forgekit-ui'")
    .replace(/from\s+['"]\.\.\/\.\.\/types\/design-system['"]/g, "from 'forgekit-ui/blocks'");
}

const componentApiCache = new Map<string, ExtractedComponentApi>();
for (const item of COMPONENT_REGISTRY) {
  componentApiCache.set(item.id, extractComponentApi(item.id, item.name, item.recipeType));
}

const blockPropsCache = new Map<string, PropDocEntry[]>();
for (const block of BLOCK_REGISTRY) {
  blockPropsCache.set(block.id, extractBlockProps(block.id, block.name));
}

function buildRegistryJson() {
  const components = COMPONENT_REGISTRY.map((item) => {
    const api = componentApiCache.get(item.id) ?? {
      callable: item.recipeType === 'cva',
      props: [],
      variants: {},
      defaultVariants: {},
    };
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      engine: item.engine,
      recipeType: item.recipeType,
      callable: api.callable,
      compound: item.recipeType === 'sva' && item.parts.length > 1,
      importStatement: `import { ${item.name} } from 'forgekit-ui';`,
      sourcePath: `src/shared/ui/${item.id}/${item.id}.tsx`,
      parts: item.parts,
      props: api.props,
      variants: api.variants,
      defaultVariants: api.defaultVariants,
      summary: item.summary,
      usage: item.usage,
    };
  });

  const blocks = BLOCK_REGISTRY.map((block) => ({
    id: block.id,
    name: block.name,
    category: block.category,
    importStatement: `import { ${block.name} } from 'forgekit-ui/blocks';`,
    cliCommand: `npx forgekit-ui add ${block.id}`,
    sourcePath: `src/shared/blocks/${block.id}/${block.id}.tsx`,
    primitives: block.primitives,
    props: blockPropsCache.get(block.id) ?? [],
    summary: block.summary,
  }));

  return {
    $schema: 'https://forgekit-ui.dev/schemas/registry.v1.json',
    name: 'forgekit-ui',
    repository: 'https://github.com/effinrich/forgekit-ui',
    version: '0.2.0',
    engine: {
      primitives: '@ark-ui/react@5.40.1',
      styling: '@pandacss/dev@2.6.0',
      react: '19',
    },
    stats: {
      components: components.length,
      blocks: blocks.length,
      semanticColorTokens: SEMANTIC_COLOR_TOKENS.length,
      typographyTokens: TYPOGRAPHY_SCALE.length,
    },
    compositionRules: [
      'Zero inline styles: never emit style={...} on any DOM element or ForgeKit component.',
      'Semantic tokens only: use bg.canvas, bg.panel, bg.subtle, bg.muted, fg.strong, fg.default, fg.muted, fg.subtle, border.subtle, border.default, border.strong, accent.*, and status.* instead of raw hex values.',
      'Use createForgekitPreset({ neutral, accent, radius, typography }) or forgekitPreset from forgekit-ui/preset instead of hand-writing raw definePreset boilerplate.',
      'Prefer the exported prop-driven component API; reach for compound sub-parts (e.g. Dialog.Root, Card.Header) when custom slot layout is needed.',
      'Validate generated TSX with the validate_snippet MCP tool before finishing.',
    ],
    antiPatterns: [
      {
        avoid: '<div style={{ gap: 12 }}>',
        useInstead: '<div className={css({ display: "flex", gap: "3" })}>',
        reason: 'NoInlineStyle<P> and Oxlint react/forbid-dom-props reject inline styles.',
      },
      {
        avoid: 'color: "#10B981"',
        useInstead: 'color: "accent.default"',
        reason: 'Hardcoded hex colors break Alabaster High-Contrast Light and Theme Builder overrides.',
      },
    ],
    categories: {
      components: CATALOG_CATEGORIES,
      blocks: BLOCK_CATEGORIES,
    },
    tokens: {
      themes: ['obsidian', 'light'],
      semanticColors: SEMANTIC_COLOR_TOKENS,
      typography: TYPOGRAPHY_SCALE,
    },
    components,
    blocks,
  };
}

function walkRelativeFiles(baseDir: string, currentRel = ''): string[] {
  const fullDir = currentRel ? path.join(baseDir, currentRel) : baseDir;
  const results: string[] = [];
  for (const entry of readdirSync(fullDir, { withFileTypes: true })) {
    const nextRel = currentRel ? `${currentRel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkRelativeFiles(baseDir, nextRel));
    } else if (entry.isFile()) {
      results.push(nextRel);
    }
  }
  return results.sort();
}

function rewriteStyledSystemToRelative(source: string, targetFilePosix: string): string {
  const fromDir = path.posix.dirname(targetFilePosix);
  const relToStyled = path.posix.relative(fromDir, 'styled-system');
  const prefix = relToStyled.startsWith('.') ? relToStyled : `./${relToStyled}`;
  return source.replace(
    /from\s+(['"])styled-system\/([^'"]+)\1/g,
    (_m, quote: string, sub: string) => `from ${quote}${prefix}/${sub}${quote}`
  );
}

function buildBlockStorySource(blockId: string, blockName: string): string {
  return `import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"
import { ${blockName} } from "./${blockId}"

const meta: Meta<typeof ${blockName}> = {
  title: "Blocks/${blockName}",
  component: ${blockName},
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen"
  }
}

export default meta
type Story = StoryObj<typeof ${blockName}>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.firstElementChild).not.toBeNull()
  }
}
`;
}

function buildPureBlocksIndex(): string {
  const lines = BLOCK_REGISTRY.map(
    (b) => `export * from "./${b.id}/${b.id}"`
  );
  return `${lines.join('\n')}\n`;
}

function buildKitSourcesJson(): { version: string; files: Record<string, string> } {
  const root = process.cwd();
  const files: Record<string, string> = {};

  // 1. All 85 exported UI components + colocated stories under src/components/
  const uiBase = path.resolve(root, 'src/shared/ui');
  for (const rel of walkRelativeFiles(uiBase)) {
    if (rel.endsWith('.test.ts') || rel.endsWith('.test.tsx')) continue;
    const targetPath = `src/components/${rel}`;
    const raw = readFileSync(path.join(uiBase, rel), 'utf8');
    files[targetPath] = rewriteStyledSystemToRelative(raw, targetPath);
  }

  // 2. All 10 exported Page Blocks + colocated stories under src/blocks/
  //    (strips internal block-registry.ts, block-source-loader.ts, and studio renderBlockPreview)
  const blocksBase = path.resolve(root, 'src/shared/blocks');
  for (const rel of walkRelativeFiles(blocksBase)) {
    if (
      rel === 'block-source-loader.ts' ||
      rel === 'block-registry.ts' ||
      rel === 'index.tsx' ||
      rel.endsWith('.test.ts') ||
      rel.endsWith('.test.tsx')
    ) {
      continue;
    }
    const targetPath = `src/blocks/${rel}`;
    const raw = readFileSync(path.join(blocksBase, rel), 'utf8');
    const rewritten = rewriteStyledSystemToRelative(raw, targetPath).replace(
      /from\s+(['"])forgekit-ui\1/g,
      (_m, quote: string) => `from ${quote}../../components${quote}`
    );
    files[targetPath] = rewritten;
  }
  files['src/blocks/index.ts'] = buildPureBlocksIndex();

  for (const block of BLOCK_REGISTRY) {
    const storyPath = `src/blocks/${block.id}/${block.id}.stories.tsx`;
    if (!files[storyPath]) {
      files[storyPath] = buildBlockStorySource(block.id, block.name);
    }
  }

  // 3. Root barrel (no internal src/preset, src/theme, or src/types dumped)
  files['src/index.ts'] = 'export * from "./components"\n';

  // 4. Base CSS + Storybook config (richtillman-studio isolated react-vite pattern)
  const rawIndexCss = readFileSync(path.resolve(root, 'src/index.css'), 'utf8');
  files['src/styles/styles.css'] = rawIndexCss.replace(
    /@import\s+(['"])\.\/styles\/panda\.css\1;/,
    '@import "./panda.css";'
  );

  const pandaCssPath = path.resolve(root, 'src/styles/panda.css');
  try {
    files['src/styles/panda.css'] = readFileSync(pandaCssPath, 'utf8');
  } catch {
    files['src/styles/panda.css'] = '@layer reset, base, tokens, recipes, utilities;\n';
  }

  files['.storybook/main.ts'] = `import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {}
  }
}

export default config
`;

  const rawPreview = readFileSync(path.resolve(root, '.storybook/preview.ts'), 'utf8');
  files['.storybook/preview.ts'] = rawPreview.replace(
    /import\s+(['"])\.\.\/src\/index\.css\1/,
    'import "../src/styles/styles.css"'
  );

  const pkgJson = JSON.parse(readFileSync(path.resolve(root, 'package.json'), 'utf8')) as {
    version: string;
  };
  return { version: pkgJson.version, files };
}

function buildBlockSourcesJson(): Record<string, { id: string; name: string; category: string; fileName: string; source: string }> {
  const map: Record<
    string,
    { id: string; name: string; category: string; fileName: string; source: string }
  > = {};
  for (const block of BLOCK_REGISTRY) {
    map[block.id] = {
      id: block.id,
      name: block.name,
      category: block.category,
      fileName: `${block.id}.tsx`,
      source: readInstallableBlockSource(block.id),
    };
  }
  return map;
}

function buildLlmsTxt(): string {
  const categoryLines = CATALOG_CATEGORIES.map(
    (cat) => `- ${cat.label} (${cat.count}): ${cat.summary}`
  ).join('\n');

  const componentIndex = CATALOG_CATEGORIES.map((cat) => {
    const items = COMPONENT_REGISTRY.filter((item) => item.category === cat.id);
    const list = items.map((item) => `- ${item.name} (\`${item.id}\`): ${item.summary}`).join('\n');
    return `### ${cat.label} (${items.length})\n\n${list}`;
  }).join('\n\n');

  const blockIndex = BLOCK_REGISTRY.map(
    (block) =>
      `- ${block.name} (\`${block.id}\`, ${block.category}): ${block.summary} [Uses: ${block.primitives.join(', ')}]`
  ).join('\n');

  return `# ForgeKit UI

> Pure Ark UI v5 + Panda CSS v2 React component kit (${COMPONENT_REGISTRY.length} components + ${BLOCK_REGISTRY.length} prop-driven page blocks) with dual Obsidian Dark & Alabaster High-Contrast Light semantic tokens, configurable forgekitPreset, machine-readable registry.json, and zero inline styles.

## Documentation & Machine-Readable Endpoints

- Structured Component & Block Registry: /registry.json (\`forgekit-ui/registry.json\`)
- Full API & Token Reference: /llms-full.txt (\`forgekit-ui/llms-full.txt\`)
- Agent Skill Definition: /SKILL.md (\`forgekit-ui/SKILL.md\`)
- Keyed HTTP API: https://ui.forgekit.cloud/api/v1 (OpenAPI: https://ui.forgekit.cloud/api/v1/openapi.json)
- API docs: https://ui.forgekit.cloud/docs/api (\`#/docs/api\`)
- Pricing: https://ui.forgekit.cloud/pricing (\`#/pricing\`)
- Upstream Ark UI llms.txt: https://ark-ui.com/llms.txt
- Upstream Panda CSS llms.txt: https://panda-css.com/llms.txt

## CLI & Monorepo Plugins (Nx & Turborepo)

- Install ForgeKit Agent Skill: \`npx skills add effinrich/forgekit-ui\`
- Install Open-Code Design System in Nx or Turborepo: \`npx forgekit-ui init\` (scaffolds \`<packages|libs>/ui/forgekit-ui\` with Storybook, \`panda lib\`, root \`chromatic.config.json\`, and wires consuming apps with \`designSystem\`)
- Nx Generator (AIO or Community Plugin): \`npx nx g forgekit-ui:init\` or \`npx nx add nx-forgekit-ui\`
- Turborepo Generator (\`@turbo/gen\`): \`npx forgekit-ui init --monorepo turbo\` (also registers \`turbo gen forgekit-block\` & \`turbo gen forgekit-app\`)
- List Blocks & Components: \`npx forgekit-ui list\`
- Scaffold an Open-Code Block: \`npx forgekit-ui add ai-chat-workspace\`
- Official Panda CSS Agent Skills: \`npx skills add chakra-ui/panda\`

## Local & Upstream MCP Servers

- ForgeKit UI MCP (local stdio, 7 tools + 4 resources): \`npx tsx scripts/mcp-server.ts\` (or \`npm run mcp\`)
- Ark UI MCP (upstream): \`npx -y @ark-ui/mcp\`
- Panda CSS MCP (upstream): \`npx -y @pandacss/mcp\`

## Keyed HTTP API

Free HTTP API at https://ui.forgekit.cloud/api/v1. Same catalog as the local MCP server. Send \`Authorization: Bearer fk_live_…\` or \`X-Api-Key\`. About 1,000 calls per day per key; over the limit returns 429. Contact: rich@forgekit.cloud

- \`GET /api/v1/account\` (auth): probe. **200** \`{ "plan": "free", "email" }\` when the key is valid, **401** when it is not.
- \`POST /api/v1/keys/request\` (no auth): body \`{ "email" }\` sends a magic link. Start at https://ui.forgekit.cloud/keys (\`#/keys\`).
- \`GET /api/v1/keys/claim?token=\` (claim token): creates the key and reveals it once (HTML or JSON).
- \`GET /api/v1/components\` (auth): list. Query \`category\`, \`recipeType\`.
- \`GET /api/v1/components/search\` (auth): query \`q\`.
- \`GET /api/v1/components/{id}\` (auth): component detail.
- \`GET /api/v1/blocks\` (auth): list page blocks.
- \`GET /api/v1/blocks/{id}\` (auth): block detail.
- \`GET /api/v1/tokens\` (auth): semantic tokens.
- \`POST /api/v1/validate\` (auth): body \`{ "code" }\`.
- \`GET /api/v1/openapi.json\` (no auth): OpenAPI contract.
- Pricing: https://ui.forgekit.cloud/pricing (\`#/pricing\`). Docs: https://ui.forgekit.cloud/docs/api (\`#/docs/api\`).
- \`/registry.json\`, \`/llms.txt\`, \`/SKILL.md\`, and \`/llms-full.txt\` stay unauthenticated.

## Categories (${COMPONENT_REGISTRY.length} Components)

${categoryLines}

## Page Blocks (${BLOCK_REGISTRY.length} Prop-Driven Open-Code Sections)

${blockIndex}

## Component Index

${componentIndex}
`;
}

function formatPropsMarkdown(props: PropDocEntry[]): string {
  if (props.length === 0) return '';
  const rows = props.map((prop) => {
    const req = prop.required ? ' (required)' : '';
    const def = prop.defaultValue ? ` = \`${prop.defaultValue}\`` : '';
    const desc = prop.description ? ` — ${prop.description}` : '';
    return `  - \`${prop.name}\`: \`${prop.type}\`${req}${def}${desc}`;
  });
  return `\n- **Props**:\n${rows.join('\n')}`;
}

function buildLlmsFullTxt(): string {
  const tokenRows = SEMANTIC_COLOR_TOKENS.map(
    (t) => `- \`${t.token}\` (\`${t.cssVar}\`): Obsidian=${t.obsidianValue} | Light=${t.lightValue} — ${t.usage}`
  ).join('\n');

  const typeRows = TYPOGRAPHY_SCALE.map(
    (t) => `- \`${t.token}\`: ${t.family} (${t.size}) — ${t.role}`
  ).join('\n');

  const componentDocs = COMPONENT_REGISTRY.map((item) => {
    const api = componentApiCache.get(item.id) ?? {
      callable: item.recipeType === 'cva',
      props: [],
      variants: {},
      defaultVariants: {},
    };
    const variantLines = Object.entries(api.variants)
      .map(([key, vals]) => `\`${key}\`: ${vals.map((v) => `\`"${v}"\``).join(' | ')}`)
      .join('; ');
    const variantRow = variantLines ? `\n- **Variants**: ${variantLines}` : '';
    const propsBlock = formatPropsMarkdown(api.props);
    return `### ${item.name}

- **ID**: \`${item.id}\`
- **Category**: ${item.category}
- **Engine**: ${item.engine}
- **Callable Prop API**: \`${String(api.callable)}\`
- **Compound Parts**: ${item.parts.map((p) => `\`${p}\``).join(', ')}${variantRow}${propsBlock}
- **Summary**: ${item.summary}

\`\`\`tsx
import { ${item.name} } from 'forgekit-ui';

${item.usage}
\`\`\`
`;
  }).join('\n');

  const blockDocs = BLOCK_REGISTRY.map((block) => {
    const propsBlock = formatPropsMarkdown(blockPropsCache.get(block.id) ?? []);
    return `### ${block.name}

- **ID**: \`${block.id}\`
- **Category**: ${block.category}
- **Import**: \`import { ${block.name} } from 'forgekit-ui/blocks';\`
- **CLI Scaffold**: \`npx forgekit-ui add ${block.id}\`
- **Primitives Composed**: ${block.primitives.map((p) => `\`${p}\``).join(', ')}${propsBlock}
- **Summary**: ${block.summary}
`;
  }).join('\n');

  return `# ForgeKit UI — Full Reference (${COMPONENT_REGISTRY.length} Components + ${BLOCK_REGISTRY.length} Page Blocks)

## Architecture Rules

1. **Zero Inline Styles**: Never pass \`style={...}\` props. All components enforce \`NoInlineStyle<P>\` and Oxlint \`react/forbid-dom-props\`.
2. **Configurable Preset**: Import \`forgekitPreset\` or \`createForgekitPreset({ neutral, accent, radius, typography })\` from \`forgekit-ui/preset\`.
3. **Headless State Machines**: Interactive primitives wrap \`@ark-ui/react@5.40.1\` subpaths.
4. **Dual-Theme Semantics**: Toggle \`data-theme="obsidian"\` + \`.dark\` vs \`data-theme="light"\` + \`.light\` on \`document.documentElement\`.
5. **Validate Before Returning Code**: Run the MCP \`validate_snippet\` tool, or \`POST /api/v1/validate\` with \`{ "code" }\`, on generated TSX to verify zero inline styles, valid \`forgekit-ui\` imports, and semantic tokens.

## Keyed HTTP API

Base URL: https://ui.forgekit.cloud/api/v1. Auth: \`Authorization: Bearer fk_live_…\` or \`X-Api-Key\`. Probe \`GET /api/v1/account\` returns **200** \`{ "plan": "free", "email" }\` or **401**. Mint a key via \`POST /api/v1/keys/request\` (\`{ "email" }\`) and \`GET /api/v1/keys/claim?token=\` (shown once). Catalog routes (auth): \`GET /components\`, \`GET /components/search?q=\`, \`GET /components/{id}\`, \`GET /blocks\`, \`GET /blocks/{id}\`, \`GET /tokens\`, \`POST /validate\`. OpenAPI (no auth): https://ui.forgekit.cloud/api/v1/openapi.json. Docs: https://ui.forgekit.cloud/docs/api. Pricing: https://ui.forgekit.cloud/pricing. About 1,000 calls/day/key, then 429. Contact: rich@forgekit.cloud

## Semantic Color Tokens

${tokenRows}

## Typography Scale

${typeRows}

## All ${BLOCK_REGISTRY.length} Page Blocks

${blockDocs}

## All ${COMPONENT_REGISTRY.length} Components

${componentDocs}
`;
}

function buildSkillMd(): string {
  const categorySummary = CATALOG_CATEGORIES.map((cat) => {
    const names = COMPONENT_REGISTRY.filter((c) => c.category === cat.id)
      .map((c) => c.name)
      .join(', ');
    return `- **${cat.label} (${cat.count})**: ${names}`;
  }).join('\n');

  return `---
name: "forgekit-ui"
description: >-
  Guides AI coding agents building React UIs with ForgeKit UI — an ${COMPONENT_REGISTRY.length}-component,
  ${BLOCK_REGISTRY.length}-block pure Ark UI v5 + Panda CSS v2 design system with Obsidian Dark and Alabaster
  High-Contrast Light semantic tokens, configurable forgekitPreset, machine-readable registry.json, and a strict zero-inline-style contract.
  Use when building, styling, or reviewing React UI that imports forgekit-ui, or when choosing ForgeKit UI components,
  blocks, tokens, or the Panda preset.
---

# ForgeKit UI Agent Skill

Install directly in any agent-enabled workspace:

\`\`\`bash
npx skills add effinrich/forgekit-ui
\`\`\`

Use this skill alongside upstream \`@ark-ui/mcp\`, \`@pandacss/mcp\`, and \`npx skills add chakra-ui/panda\`.

## Non-Negotiable Rules

1. **Zero Inline Styles**: Never emit \`style={...}\` in JSX. Every component wraps its props in \`NoInlineStyle<P>\` and Oxlint rejects inline \`style\` props with \`--deny-warnings\`.
2. **Semantic Tokens Only**: Use semantic tokens (\`bg.canvas\`, \`bg.panel\`, \`bg.subtle\`, \`bg.muted\`, \`fg.strong\`, \`fg.default\`, \`fg.muted\`, \`fg.subtle\`, \`border.subtle\`, \`border.default\`, \`border.strong\`, \`accent.default\`, \`accent.hover\`, \`accent.subtle\`, \`accent.fg\`, \`status.emerald.*\`, \`status.amber.*\`, \`status.crimson.*\`) instead of hardcoded hex values so Obsidian Dark and Alabaster Light stay contrast-compliant.
3. **Owned Preset Export**: Register \`forgekitPreset\` or \`createForgekitPreset({ neutral, accent, radius, typography })\` from \`forgekit-ui/preset\` in \`panda.config.ts\`.
4. **Prop-Driven First, Compound Escape Hatch**: Prefer the typed prop API on components and blocks; drop down to compound sub-parts (\`Dialog.Root\`, \`Card.Header\`, etc.) only when custom slot composition is needed.
5. **Validate Generated Snippets**: Call the MCP \`validate_snippet\` tool on every generated TSX snippet to catch inline styles or invalid imports before finishing.
6. **Extract Static CSS & Verify**: After modifying recipes, run \`npm run panda:css\` (\`diagnostics: 0\`) and verify with \`npm run format:check && npm run validate:arch && npm run lint && npm run test:browser\`.

## CLI & Monorepo Scaffolding (Nx & Turborepo)

\`\`\`bash
# Auto-detect Nx or Turborepo, install full open-code UI kit + Storybook + Panda v2 panda lib into <packages|libs>/ui/forgekit-ui
npx forgekit-ui init
npx forgekit-ui init --monorepo nx --arch fsd --dir libs/ui/forgekit-ui --app apps/web
npx forgekit-ui init --monorepo turbo --arch feature-based --dir packages/ui/forgekit-ui --app apps/web

# Native Nx generators (AIO or standalone nx-forgekit-ui plugin; prompts for default | feature-based | fsd interactively)
npx nx g forgekit-ui:init --architecture=fsd --directory=libs/ui/forgekit-ui --app=apps/web --no-interactive
npx nx add nx-forgekit-ui
npx nx g forgekit-ui:feature billing invoice-table --app=apps/web --no-interactive

# Turborepo @turbo/gen
npx turbo gen forgekit-feature --args billing invoice-table
npx turbo gen forgekit-feature --args apps/web billing invoice-table

# Individual Page Blocks & Agent Skill
npx forgekit-ui list
npx forgekit-ui add ai-chat-workspace --dir src/components/blocks
npx forgekit-ui init-skill
\`\`\`

### Panda CSS v2 Monorepo Contract (\`panda lib\` + \`designSystem\`)

- \`forgekit-ui\` on npm runs \`panda lib\` at publish time (\`dist-lib/panda/{lib.json,preset.mjs,buildinfo.json}\`), keeping Panda's generated \`./panda/*\`, \`./css\`, \`./jsx\`, and \`./tokens\` exports inside \`node_modules/forgekit-ui\`.
- \`<packages|libs>/ui/forgekit-ui\` sets \`designSystem: "@forgekit/ui"\` in \`panda.config.ts\`, holds only the exported components (\`src/components/*\`) and blocks (\`src/blocks/*\`) + stories, and keeps a clean 3-line \`package.json#exports\` (\`.\`, \`./blocks\`, \`./styles.css\`).
- Consuming apps set \`designSystem: "@forgekit/ui"\` in \`panda.config.ts\` and include \`<relToLib>/src/**/*.{ts,tsx}\` so local edits extract automatically without listing \`"forgekit-ui"\` in \`include\`. \`init --app\` adds \`pandacss()\` to the app Vite config and Panda CSS layers to the app stylesheet.
- Storybook lives colocated at \`<packages|libs>/ui/forgekit-ui/.storybook\` (\`@storybook/react-vite\`), stories import sibling modules (\`./button\`), and Chromatic config lives at the monorepo root (\`chromatic.config.json\` with \`onlyChanged: true\` and \`exitOnceUploaded: true\`).

## Component Inventory (${COMPONENT_REGISTRY.length} Components)

${categorySummary}

## Quick Usage Pattern

\`\`\`tsx
import { Button, Card, Separator, Status } from 'forgekit-ui';

export function ReleaseCard() {
  return (
    <Card.Root variant="outline">
      <Card.Header>
        <Card.Title>ForgeKit Preset</Card.Title>
        <Card.Description>Zero-runtime Panda CSS v2 layers</Card.Description>
      </Card.Header>
      <Card.Body>
        <Status.Root tone="emerald">
          <Status.Dot>
            <Status.Pulse />
          </Status.Dot>
          <Status.Label>Operational</Status.Label>
        </Status.Root>
        <Separator.Root>
          <Separator.Line />
        </Separator.Root>
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">Export Preset</Button>
      </Card.Footer>
    </Card.Root>
  );
}
\`\`\`

## Page Blocks (${BLOCK_REGISTRY.length} Prop-Driven Open-Code Sections)

${BLOCK_REGISTRY.map((b) => `- **${b.name}** (\`${b.id}\`, \`${b.category}\`): ${b.summary}`).join('\n')}

## Local MCP Server Tools (7 Tools + 4 Resources)

Run \`npm run mcp\` (stdio) to query live repository state:
- \`list_components\`: Filter all ${COMPONENT_REGISTRY.length} components by category or recipe type.
- \`get_component\`: Retrieve props API, anatomy parts, variant unions, usage snippet, and TypeScript source.
- \`search_components\`: Fuzzy search components by name, engine, part, or summary.
- \`get_tokens\`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- \`list_blocks\`: Filter all ${BLOCK_REGISTRY.length} page blocks by category (\`shells\`, \`auth\`, \`forms\`, \`saas\`, \`ai\`).
- \`get_block\`: Retrieve props API, composed primitives, and full TypeScript source for a page block.
- \`validate_snippet\`: Lint generated TSX for zero-inline-styles, semantic tokens, and valid \`forgekit-ui\` imports.

MCP Resources: \`forgekit://registry\`, \`forgekit://skill\`, \`forgekit://llms\`, \`forgekit://tokens\`.

## Keyed HTTP API

Use this when you cannot run the local stdio MCP server. It exposes the same catalog (components, blocks, tokens, snippet validation) plus account and key provisioning.

- Base URL: \`https://ui.forgekit.cloud/api/v1\`
- Header: \`Authorization: Bearer fk_live_…\` or \`X-Api-Key: fk_live_…\`
- Probe: \`GET /api/v1/account\` returns **200** \`{ "plan": "free", "email" }\` for a valid key and **401** for a missing or invalid key.
- Get a key: open https://ui.forgekit.cloud/keys (\`#/keys\`), \`POST /api/v1/keys/request\` with \`{ "email" }\`, then open the magic link (\`GET /api/v1/keys/claim?token=…\`). The key is shown once.
- Contract: https://ui.forgekit.cloud/api/v1/openapi.json (no auth). Docs: https://ui.forgekit.cloud/docs/api (\`#/docs/api\`). Pricing: https://ui.forgekit.cloud/pricing (\`#/pricing\`, free and rate-limited).
- Free limit is about 1,000 calls per day per key. **429** means the key is over that limit.
- Contact: rich@forgekit.cloud

| Method | Path | Auth | Input |
| --- | --- | --- | --- |
| GET | \`/api/v1/account\` | Bearer | — |
| POST | \`/api/v1/keys/request\` | none | \`{ "email" }\` |
| GET | \`/api/v1/keys/claim\` | \`token\` query | one-time reveal |
| GET | \`/api/v1/components\` | Bearer | \`category\`, \`recipeType\` |
| GET | \`/api/v1/components/search\` | Bearer | \`q\` |
| GET | \`/api/v1/components/{id}\` | Bearer | — |
| GET | \`/api/v1/blocks\` | Bearer | — |
| GET | \`/api/v1/blocks/{id}\` | Bearer | — |
| GET | \`/api/v1/tokens\` | Bearer | — |
| POST | \`/api/v1/validate\` | Bearer | \`{ "code" }\` |
| GET | \`/api/v1/openapi.json\` | none | — |

\`\`\`bash
curl -s https://ui.forgekit.cloud/api/v1/account -H "Authorization: Bearer fk_live_…"
\`\`\`

\`/components\`, \`/components/search\`, \`/components/{id}\`, \`/blocks\`, \`/blocks/{id}\`, \`/tokens\`, and \`/validate\` match MCP tools \`list_components\`, \`search_components\`, \`get_component\`, \`list_blocks\`, \`get_block\`, \`get_tokens\`, and \`validate_snippet\`.
`;
}

const rootDir = process.cwd();
const publicDir = path.resolve(rootDir, 'public');
mkdirSync(publicDir, { recursive: true });

const sharedAiDir = path.resolve(rootDir, 'src/shared/ai');
mkdirSync(sharedAiDir, { recursive: true });

const registryObj = buildRegistryJson();
const registryJson = `${JSON.stringify(registryObj, null, 2)}\n`;
const blockSourcesJson = `${JSON.stringify(buildBlockSourcesJson(), null, 2)}\n`;
const kitSourcesObj = buildKitSourcesJson();
const kitSourcesJson = `${JSON.stringify(kitSourcesObj, null, 2)}\n`;
const llms = buildLlmsTxt();
const llmsFull = buildLlmsFullTxt();
const skill = buildSkillMd();

const componentPropsMap: Record<string, PropDocEntry[]> = {};
const componentCallableMap: Record<string, boolean> = {};
for (const comp of registryObj.components) {
  componentPropsMap[comp.id] = comp.props;
  componentCallableMap[comp.id] = comp.callable;
}

const blockPropsMap: Record<string, PropDocEntry[]> = {};
for (const block of registryObj.blocks) {
  blockPropsMap[block.id] = block.props;
}

writeFileSync(
  path.join(publicDir, 'validate-helpers.json'),
  `${JSON.stringify([...VALIDATE_HELPER_EXPORTS], null, 2)}\n`,
  'utf8'
);
writeFileSync(path.join(publicDir, 'registry.json'), registryJson, 'utf8');
writeFileSync(path.join(publicDir, 'block-sources.json'), blockSourcesJson, 'utf8');
writeFileSync(path.join(publicDir, 'kit-sources.json'), kitSourcesJson, 'utf8');
writeFileSync(path.join(publicDir, 'llms.txt'), llms, 'utf8');
writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFull, 'utf8');
writeFileSync(path.join(publicDir, 'SKILL.md'), skill, 'utf8');
writeFileSync(path.join(rootDir, 'SKILL.md'), skill, 'utf8');

const tsModule = `// Auto-generated by scripts/generate-ai-artifacts.ts — do not edit manually.
export interface PropDocEntry {
  name: string
  type: string
  required: boolean
  defaultValue?: string
  description?: string
}

export const COMPONENT_PROPS_MAP: Record<string, PropDocEntry[]> = ${JSON.stringify(componentPropsMap)}
export const COMPONENT_CALLABLE_MAP: Record<string, boolean> = ${JSON.stringify(componentCallableMap)}
export const BLOCK_PROPS_MAP: Record<string, PropDocEntry[]> = ${JSON.stringify(blockPropsMap)}
`;

writeFileSync(path.join(sharedAiDir, 'generated-artifacts.ts'), tsModule, 'utf8');

console.log(
  `Generated ForgeKit AI artifacts: registry.json (${registryJson.length}B), block-sources.json (${blockSourcesJson.length}B), kit-sources.json (${Object.keys(kitSourcesObj.files).length} files, ${kitSourcesJson.length}B), llms.txt (${llms.length}B), llms-full.txt (${llmsFull.length}B), SKILL.md (${skill.length}B) + root /SKILL.md, generated-artifacts.ts (prop maps only)`
);
