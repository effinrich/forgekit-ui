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

const server = new McpServer({
  name: 'forgekit-ui',
  version: '1.3.0',
});

server.registerTool(
  'list_components',
  {
    title: 'List ForgeKit UI Components',
    description:
      'List all 84 ForgeKit UI Ark UI v5 + Panda CSS v2 components, optionally filtered by category or recipe type.',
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
      'Return metadata, anatomy parts, usage snippet, and full TypeScript Panda CSS v2 recipe source for a ForgeKit UI component.',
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

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              ...entry,
              importStatement: `import { ${entry.name} } from './shared/ui';`,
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
    description: 'Search the 84 ForgeKit UI components by name, engine, slot part, or summary.',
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
      'List all 8 free open-code ForgeKit page blocks (app shells, auth, wizards, settings, SaaS & data), optionally filtered by category.',
    inputSchema: {
      category: z
        .enum(['shells', 'auth', 'forms', 'saas'])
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
        .describe('Block kebab-case ID (e.g. "dashboard-shell", "auth-sign-in", "onboarding-wizard")'),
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
              importStatement: `import { ${entry.name} } from './shared/blocks';`,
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
