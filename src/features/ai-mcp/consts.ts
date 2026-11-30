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
    fileHint:
      'Terminal CLI commands (adds upstream Ark UI + Panda CSS + local ForgeKit MCP & Skills)',
    snippet: `# 1. Official upstream Ark UI & Panda CSS MCP servers
claude mcp add ark-ui -- npx -y @ark-ui/mcp
claude mcp add panda-css -- npx -y @pandacss/mcp

# 2. Local ForgeKit UI MCP server (84 recipes, 10 blocks, registry.json & validate_snippet)
claude mcp add forgekit-ui -- npx tsx scripts/mcp-server.ts

# 3. Install ForgeKit UI & Panda CSS Agent Skills
npx skills add effinrich/forgekit-ui
npx skills add chakra-ui/panda

# 4. Scaffold open-code Page Blocks via CLI
npx @forgekit/ui list
npx @forgekit/ui add ai-chat-workspace --dir src/components/blocks`,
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
      'Returns anatomy parts, extracted variant unions, JSX usage snippet, and full live Panda CSS v2 .tsx source.',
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
      'Lists all 10 open-code ForgeKit page blocks (app shells, auth, wizards, settings, SaaS, and AI interfaces).',
  },
  {
    name: 'get_block',
    args: 'id (string)',
    description:
      'Returns composed primitives list, CLI command, and full zero-inline-style TypeScript source for a page block.',
  },
  {
    name: 'validate_snippet',
    args: 'code (string)',
    description:
      'Validates generated TSX against zero-inline-styles, semantic tokens, valid @forgekit/ui imports, and compound sva anatomy.',
  },
] as const;

export const UPSTREAM_LINKS = [
  {
    label: 'ForgeKit UI Agent Skill',
    command: 'npx skills add effinrich/forgekit-ui',
    detail:
      'Installs ForgeKit SKILL.md rules (zero inline styles, compound anatomy, semantic tokens).',
  },
  {
    label: 'ForgeKit Block CLI',
    command: 'npx @forgekit/ui add ai-chat-workspace',
    detail:
      'Scaffolds any of the 10 open-code Page Blocks into your repo with @forgekit/ui imports.',
  },
  {
    label: 'Ark UI MCP',
    command: 'npx -y @ark-ui/mcp',
    detail: 'Official headless Zag.js state machine docs & composition rules.',
  },
  {
    label: 'Panda CSS MCP & Skills',
    command: 'npx -y @pandacss/mcp · npx skills add chakra-ui/panda',
    detail: 'Reads your local panda.config.ts, tokens, and generated recipes.',
  },
] as const;
