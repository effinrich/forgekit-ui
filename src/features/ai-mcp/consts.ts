export interface IdeMcpConfig {
  id: string;
  label: string;
  fileHint: string;
  snippet: string;
}

export const IDE_MCP_CONFIGS: IdeMcpConfig[] = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    fileHint: 'Terminal CLI commands (adds upstream Ark UI + Panda CSS + local ForgeKit MCP)',
    snippet: `# 1. Official upstream Ark UI & Panda CSS MCP servers
claude mcp add ark-ui -- npx -y @ark-ui/mcp
claude mcp add panda-css -- npx -y @pandacss/mcp

# 2. Local ForgeKit UI MCP server (84 recipes, tokens & SKILL.md)
claude mcp add forgekit-ui -- npx tsx scripts/mcp-server.ts

# 3. Install official Panda CSS Agent Skills
npx skills add chakra-ui/panda`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    fileHint: '.cursor/mcp.json',
    snippet: `{
  "mcpServers": {
    "ark-ui": {
      "command": "npx",
      "args": ["-y", "@ark-ui/mcp"]
    },
    "panda-css": {
      "command": "npx",
      "args": ["-y", "@pandacss/mcp"]
    },
    "forgekit-ui": {
      "command": "npx",
      "args": ["tsx", "scripts/mcp-server.ts"]
    }
  }
}`,
  },
  {
    id: 'windsurf',
    label: 'Windsurf',
    fileHint: '~/.codeium/windsurf/mcp_config.json',
    snippet: `{
  "mcpServers": {
    "ark-ui": {
      "command": "npx",
      "args": ["-y", "@ark-ui/mcp"]
    },
    "panda-css": {
      "command": "npx",
      "args": ["-y", "@pandacss/mcp"]
    },
    "forgekit-ui": {
      "command": "npx",
      "args": ["tsx", "scripts/mcp-server.ts"]
    }
  }
}`,
  },
  {
    id: 'zed',
    label: 'Zed',
    fileHint: 'settings.json (context_servers)',
    snippet: `{
  "context_servers": {
    "ark-ui": {
      "source": "custom",
      "command": "npx",
      "args": ["-y", "@ark-ui/mcp"]
    },
    "panda-css": {
      "source": "custom",
      "command": "npx",
      "args": ["-y", "@pandacss/mcp"]
    },
    "forgekit-ui": {
      "source": "custom",
      "command": "npx",
      "args": ["tsx", "scripts/mcp-server.ts"]
    }
  }
}`,
  },
];

export const FORGEKIT_MCP_TOOLS = [
  {
    name: 'list_components',
    args: 'category?, recipeType?',
    description:
      'Lists all 84 ForgeKit components with category, engine, recipe kind, and parts count.',
  },
  {
    name: 'get_component',
    args: 'id (string)',
    description:
      'Returns anatomy parts, JSX usage snippet, and the full live Panda CSS v2 .tsx source.',
  },
  {
    name: 'search_components',
    args: 'query (string)',
    description: 'Fuzzy-searches all 84 components by name, engine, slot part, or summary.',
  },
  {
    name: 'get_tokens',
    args: 'none',
    description:
      'Returns Obsidian Dark and Alabaster Light semantic color tokens and typography scale.',
  },
  {
    name: 'list_blocks',
    args: 'category?',
    description:
      'Lists all 8 open-code ForgeKit page blocks (app shells, auth, wizards, settings, SaaS).',
  },
  {
    name: 'get_block',
    args: 'id (string)',
    description:
      'Returns composed primitives list and full zero-inline-style TypeScript source for a page block.',
  },
] as const;

export const UPSTREAM_LINKS = [
  {
    label: 'Ark UI MCP',
    command: 'npx -y @ark-ui/mcp',
    detail: 'Official headless Zag.js state machine docs & composition rules.',
  },
  {
    label: 'Panda CSS MCP',
    command: 'npx -y @pandacss/mcp',
    detail: 'Reads your local panda.config.ts, tokens, and generated recipes.',
  },
  {
    label: 'Panda CSS Agent Skills',
    command: 'npx skills add chakra-ui/panda',
    detail: 'Installs panda-css, panda-css-theming, and panda-css-migrate skills.',
  },
  {
    label: 'Upstream llms.txt Endpoints',
    command: 'https://ark-ui.com/llms.txt · https://panda-css.com/llms.txt',
    detail: 'Machine-readable Markdown documentation indices for LLM ingestion.',
  },
] as const;
