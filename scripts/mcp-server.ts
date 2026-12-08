import { readFileSync } from 'node:fs';
import path from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  getBlock,
  getComponent,
  getTokens,
  listBlocks,
  listComponents,
  searchComponents,
  validateSnippet,
} from '../src/server/catalog-queries.ts';

const rootDir = process.cwd();

function readRepoFile(relativePath: string): string {
  return readFileSync(path.resolve(rootDir, relativePath), 'utf8');
}

function textContent(data: unknown) {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(data, null, 2),
      },
    ],
  };
}

function errorContent(message: string) {
  return {
    isError: true as const,
    content: [
      {
        type: 'text' as const,
        text: message,
      },
    ],
  };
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
  async ({ category, recipeType }) => textContent(listComponents({ category, recipeType }))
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
    const result = getComponent(id);
    if (!result.ok) return errorContent(result.message);
    return textContent(result.data);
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
  async ({ query }) => textContent(searchComponents(query))
);

server.registerTool(
  'get_tokens',
  {
    title: 'Get ForgeKit Semantic Tokens',
    description:
      'Return Obsidian Dark and Alabaster Light semantic color tokens and typography scale.',
  },
  async () => textContent(getTokens())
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
  async ({ category }) => textContent(listBlocks({ category }))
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
    const result = getBlock(id);
    if (!result.ok) return errorContent(result.message);
    return textContent(result.data);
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
  async ({ code }) => textContent(validateSnippet(code))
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
  async (uri) => {
    const { semanticColors, typography } = getTokens();
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify({ semanticColors, typography }, null, 2),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error: unknown) => {
  console.error('ForgeKit MCP server error:', error);
  process.exit(1);
});
