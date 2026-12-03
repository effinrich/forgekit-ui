import { readFileSync } from 'node:fs';
import path from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from '../src/preset/tokens-metadata.ts';
import { BLOCK_REGISTRY } from '../src/shared/blocks/block-registry.ts';
import { COMPONENT_REGISTRY } from '../src/shared/catalog/component-registry.ts';

const rootDir = process.cwd();

function readRepoFile(relativePath: string): string {
  return readFileSync(path.resolve(rootDir, relativePath), 'utf8');
}

interface ValidationIssue {
  rule: string;
  severity: 'error' | 'warning';
  line: number;
  message: string;
  fix: string;
}

const KNOWN_HELPER_EXPORTS = new Set([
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
]);

const COMPONENT_NAME_SET = new Set(COMPONENT_REGISTRY.map((item) => item.name));
const BLOCK_NAME_SET = new Set(BLOCK_REGISTRY.map((block) => block.name));
const COMPOUND_COMPONENTS = new Map(
  COMPONENT_REGISTRY.filter((item) => item.recipeType === 'sva' && item.parts.length > 1).map(
    (item) => [item.name, item.parts]
  )
);

function getLineNumber(source: string, index: number): number {
  return source.slice(0, index).split('\n').length;
}

function validateForgeKitSnippet(code: string): {
  valid: boolean;
  errorCount: number;
  warningCount: number;
  issues: ValidationIssue[];
} {
  const issues: ValidationIssue[] = [];

  // 1. Zero inline styles rule
  const stylePropRe = /\bstyle\s*=\s*\{/g;
  let match = stylePropRe.exec(code);
  while (match !== null) {
    issues.push({
      rule: 'zero-inline-styles',
      severity: 'error',
      line: getLineNumber(code, match.index),
      message: 'Inline `style={...}` props are forbidden by NoInlineStyle<P> and Oxlint.',
      fix: 'Move styles into a Panda CSS `css({ ... })` class and pass `className={...}` instead.',
    });
    match = stylePropRe.exec(code);
  }

  // 2. Forbid dangerouslySetInnerHTML
  const rawHtmlRe = /\bdangerouslySetInnerHTML\b/g;
  match = rawHtmlRe.exec(code);
  while (match !== null) {
    issues.push({
      rule: 'no-raw-html',
      severity: 'error',
      line: getLineNumber(code, match.index),
      message: 'Avoid dangerouslySetInnerHTML in ForgeKit UI components.',
      fix: 'Render structured JSX elements using safe React bindings.',
    });
    match = rawHtmlRe.exec(code);
  }

  // 3. Validate named imports from forgekit-ui or local shared/ui
  const normalizedImportRe =
    /import\s*\{([^}]+)\}\s*from\s*['"]((?:@forgekit\/ui|forgekit-ui)(?:\/blocks)?|(?:\.\.?\/)+(?:shared\/)?ui)['"]/g;
  match = normalizedImportRe.exec(code);
  while (match !== null) {
    const specifierList = match[1];
    const sourceModule = match[2];
    const line = getLineNumber(code, match.index);
    const items = specifierList
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);

    for (const rawItem of items) {
      if (rawItem.startsWith('type ')) continue;
      const importedName = rawItem.split(/\s+as\s+/)[0]?.trim() ?? '';
      if (!importedName) continue;
      if (importedName.endsWith('Recipe') || importedName.endsWith('Props')) continue;

      const isKnown =
        COMPONENT_NAME_SET.has(importedName) ||
        BLOCK_NAME_SET.has(importedName) ||
        KNOWN_HELPER_EXPORTS.has(importedName);

      if (!isKnown) {
        issues.push({
          rule: 'valid-forgekit-imports',
          severity: 'error',
          line,
          message: `"${importedName}" is not an exported component or block in "${sourceModule}".`,
          fix: 'Call list_components or search_components to find the exact ForgeKit export name.',
        });
      }
    }
    match = normalizedImportRe.exec(code);
  }

  // 4. Compound component anatomy checks (only for components without a callable root API)
  for (const [componentName, parts] of COMPOUND_COMPONENTS.entries()) {
    const entry = COMPONENT_REGISTRY.find((c) => c.name === componentName);
    if (entry) {
      const schema = readRegistryComponentSchema(entry.id);
      if (schema.callable) continue;
    }
    const bareTagRe = new RegExp(`<${componentName}(?=[\\s/>])`, 'g');
    let bareMatch = bareTagRe.exec(code);
    while (bareMatch !== null) {
      const hasLine = parts.includes('Line');
      const hint =
        componentName === 'Separator' && hasLine
          ? '<Separator.Root><Separator.Line /></Separator.Root>'
          : `<${componentName}.Root>...</${componentName}.Root>`;
      issues.push({
        rule: 'compound-anatomy',
        severity: 'error',
        line: getLineNumber(code, bareMatch.index),
        message: `<${componentName}> requires composing its slot parts.`,
        fix: `Compose using ${hint} (available parts: ${parts.join(', ')}).`,
      });
      bareMatch = bareTagRe.exec(code);
    }
  }

  // 5. Raw hex colors instead of semantic tokens
  const hexColorRe = /['"]#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})['"]/g;
  match = hexColorRe.exec(code);
  while (match !== null) {
    issues.push({
      rule: 'semantic-tokens-only',
      severity: 'warning',
      line: getLineNumber(code, match.index),
      message: `Hardcoded hex color ${match[0]} breaks Obsidian Dark / Alabaster Light automatic theming.`,
      fix: 'Replace with a semantic token such as bg.panel, fg.strong, border.default, or accent.default (call get_tokens).',
    });
    match = hexColorRe.exec(code);
  }

  // 6. Tailwind utility strings on className="..."
  const tailwindRe =
    /className\s*=\s*["'][^"']*\b(?:bg-(?:slate|gray|zinc|neutral|stone|emerald|blue|red)-\d{2,3}|text-(?:slate|gray|zinc|neutral|stone|white|black)|px-\d|py-\d|rounded-(?:md|lg|xl|full))\b[^"']*["']/g;
  match = tailwindRe.exec(code);
  while (match !== null) {
    issues.push({
      rule: 'panda-css-only',
      severity: 'warning',
      line: getLineNumber(code, match.index),
      message: 'Detected literal Tailwind utility classes on className.',
      fix: 'Use Panda CSS v2 `css({ ... })` with ForgeKit semantic tokens instead of Tailwind utility strings.',
    });
    match = tailwindRe.exec(code);
  }

  const errorCount = issues.filter((issue) => issue.severity === 'error').length;
  const warningCount = issues.filter((issue) => issue.severity === 'warning').length;

  return {
    valid: errorCount === 0,
    errorCount,
    warningCount,
    issues,
  };
}

interface RegistryPropEntry {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description?: string;
}

interface RegistryComponentEntry {
  id: string;
  callable?: boolean;
  props?: RegistryPropEntry[];
  variants?: Record<string, string[]>;
  defaultVariants?: Record<string, string>;
}

interface RegistryBlockEntry {
  id: string;
  props?: RegistryPropEntry[];
}

function readRegistryComponentSchema(id: string): {
  callable: boolean;
  props: RegistryPropEntry[];
  variants: Record<string, string[]>;
  defaultVariants: Record<string, string>;
} {
  try {
    const raw = readRepoFile('public/registry.json');
    const parsed = JSON.parse(raw) as { components?: RegistryComponentEntry[] };
    const found = parsed.components?.find((item) => item.id === id);
    return {
      callable: Boolean(found?.callable),
      props: found?.props ?? [],
      variants: found?.variants ?? {},
      defaultVariants: found?.defaultVariants ?? {},
    };
  } catch {
    return { callable: false, props: [], variants: {}, defaultVariants: {} };
  }
}

function readRegistryBlockProps(id: string): RegistryPropEntry[] {
  try {
    const raw = readRepoFile('public/registry.json');
    const parsed = JSON.parse(raw) as { blocks?: RegistryBlockEntry[] };
    const found = parsed.blocks?.find((item) => item.id === id);
    return found?.props ?? [];
  } catch {
    return [];
  }
}

const server = new McpServer({
  name: 'forgekit-ui',
  version: '0.1.1',
});

server.registerTool(
  'list_components',
  {
    title: 'List ForgeKit UI Components',
    description:
      'List all 85 ForgeKit UI Ark UI v5 + Panda CSS v2 components, optionally filtered by category or recipe type.',
    inputSchema: {
      category: z
        .enum(['primitives', 'forms', 'overlays', 'navigation', 'data-display'])
        .optional()
        .describe('Optional category filter'),
      recipeType: z.enum(['cva', 'sva']).optional().describe('Optional Panda recipe type filter'),
    },
  },
  async ({ category, recipeType }) => {
    const filtered = COMPONENT_REGISTRY.filter((item) => {
      if (category && item.category !== category) return false;
      if (recipeType && item.recipeType !== recipeType) return false;
      return true;
    });
    const summary = filtered.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      engine: item.engine,
      recipeType: item.recipeType,
      partsCount: item.parts.length,
      summary: item.summary,
    }));
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ total: summary.length, components: summary }, null, 2),
        },
      ],
    };
  }
);

server.registerTool(
  'get_component',
  {
    title: 'Get ForgeKit Component Source & API',
    description:
      'Return metadata, anatomy parts, extracted variant unions, usage snippet, and full TypeScript Panda CSS v2 recipe source for a ForgeKit UI component.',
    inputSchema: {
      id: z.string().describe('Component kebab-case ID (e.g. "accordion", "search-select", "sheet")'),
    },
  },
  async ({ id }) => {
    const entry = COMPONENT_REGISTRY.find(
      (item) => item.id === id.toLowerCase() || item.name.toLowerCase() === id.toLowerCase()
    );
    if (!entry) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Component "${id}" not found. Call list_components to inspect all ${COMPONENT_REGISTRY.length} available IDs.`,
          },
        ],
      };
    }

    let source = '';
    try {
      source = readRepoFile(`src/shared/ui/${entry.id}/${entry.id}.tsx`);
    } catch {
      source = '// Source file unavailable';
    }

    const schema = readRegistryComponentSchema(entry.id);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              ...entry,
              importStatement: `import { ${entry.name} } from 'forgekit-ui';`,
              callable: schema.callable,
              props: schema.props,
              variants: schema.variants,
              defaultVariants: schema.defaultVariants,
              source,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  'search_components',
  {
    title: 'Search ForgeKit Components',
    description: 'Search the 85 ForgeKit UI components by name, engine, slot part, or summary.',
    inputSchema: {
      query: z.string().min(1).describe('Search keyword (e.g. "picker", "drawer", "date", "table")'),
    },
  },
  async ({ query }) => {
    const q = query.trim().toLowerCase();
    const matches = COMPONENT_REGISTRY.filter(
      (item) =>
        item.id.includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.engine.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.parts.some((part) => part.toLowerCase().includes(q))
    );
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              query,
              count: matches.length,
              matches: matches.map((m) => ({
                id: m.id,
                name: m.name,
                category: m.category,
                engine: m.engine,
                summary: m.summary,
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  'get_tokens',
  {
    title: 'Get ForgeKit Semantic Tokens',
    description:
      'Return Obsidian Dark and Alabaster Light semantic color tokens and typography scale.',
  },
  async () => {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              themes: ['obsidian', 'light'],
              semanticColors: SEMANTIC_COLOR_TOKENS,
              typography: TYPOGRAPHY_SCALE,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  'list_blocks',
  {
    title: 'List ForgeKit Page Blocks',
    description:
      'List all 10 free open-code ForgeKit page blocks (app shells, auth, wizards, settings, SaaS & data, and AI interfaces), optionally filtered by category.',
    inputSchema: {
      category: z
        .enum(['shells', 'auth', 'forms', 'saas', 'ai'])
        .optional()
        .describe('Optional block category filter'),
    },
  },
  async ({ category }) => {
    const filtered = category
      ? BLOCK_REGISTRY.filter((block) => block.category === category)
      : BLOCK_REGISTRY;
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ total: filtered.length, blocks: filtered }, null, 2),
        },
      ],
    };
  }
);

server.registerTool(
  'get_block',
  {
    title: 'Get ForgeKit Page Block Source',
    description:
      'Return metadata, composed primitives, and full zero-inline-style TypeScript source for a ForgeKit page block.',
    inputSchema: {
      id: z
        .string()
        .describe(
          'Block kebab-case ID (e.g. "dashboard-shell", "ai-chat-workspace", "ai-agent-run-inspector")'
        ),
    },
  },
  async ({ id }) => {
    const entry = BLOCK_REGISTRY.find(
      (block) => block.id === id.toLowerCase() || block.name.toLowerCase() === id.toLowerCase()
    );
    if (!entry) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Block "${id}" not found. Call list_blocks to inspect all ${BLOCK_REGISTRY.length} available blocks.`,
          },
        ],
      };
    }

    let source = '';
    try {
      source = readRepoFile(`src/shared/blocks/${entry.id}/${entry.id}.tsx`);
    } catch {
      source = '// Block source file unavailable';
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              ...entry,
              importStatement: `import { ${entry.name} } from 'forgekit-ui/blocks';`,
              cliCommand: `npx forgekit-ui add ${entry.id}`,
              props: readRegistryBlockProps(entry.id),
              source,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  'validate_snippet',
  {
    title: 'Validate ForgeKit TSX Snippet',
    description:
      'Validate generated React/TSX code against ForgeKit UI rules: zero inline styles, valid forgekit-ui imports, compound sva anatomy (e.g. Separator.Root/Line, Card.Root, Dialog.Root), and semantic-token-only styling.',
    inputSchema: {
      code: z.string().min(1).describe('TSX snippet to validate against ForgeKit UI contracts'),
    },
  },
  async ({ code }) => {
    const result = validateForgeKitSnippet(code);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }
);

server.registerResource(
  'forgekit-registry',
  'forgekit://registry',
  {
    title: 'ForgeKit UI Machine-Readable Registry (registry.json)',
    description:
      'Complete JSON manifest of all 85 components (with extracted variant unions and anatomy parts), 10 page blocks, composition rules, and semantic tokens.',
    mimeType: 'application/json',
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: 'application/json',
        text: readRepoFile('public/registry.json'),
      },
    ],
  })
);

server.registerResource(
  'forgekit-skill',
  'forgekit://skill',
  {
    title: 'ForgeKit UI Agent Skill (SKILL.md)',
    description: 'Zero-inline-style Ark UI v5 + Panda CSS v2 authoring rules and component index.',
    mimeType: 'text/markdown',
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: 'text/markdown',
        text: readRepoFile('public/SKILL.md'),
      },
    ],
  })
);

server.registerResource(
  'forgekit-llms',
  'forgekit://llms',
  {
    title: 'ForgeKit UI llms.txt',
    description: 'Concise machine-readable documentation index for ForgeKit UI.',
    mimeType: 'text/plain',
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: 'text/plain',
        text: readRepoFile('public/llms.txt'),
      },
    ],
  })
);

server.registerResource(
  'forgekit-tokens',
  'forgekit://tokens',
  {
    title: 'ForgeKit Semantic Tokens JSON',
    description: 'Dual-theme Obsidian Dark and Alabaster Light semantic token contract.',
    mimeType: 'application/json',
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: 'application/json',
        text: JSON.stringify(
          { semanticColors: SEMANTIC_COLOR_TOKENS, typography: TYPOGRAPHY_SCALE },
          null,
          2
        ),
      },
    ],
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error: unknown) => {
  console.error('ForgeKit MCP server error:', error);
  process.exit(1);
});
