import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from '../src/preset/tokens-metadata.ts';
import { BLOCK_CATEGORIES, BLOCK_REGISTRY } from '../src/shared/blocks/block-registry.ts';
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from '../src/shared/catalog/component-registry.ts';

interface ExtractedRecipeSchema {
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

function readRecipeSchemaForComponent(componentId: string): ExtractedRecipeSchema {
  const filePath = path.resolve(process.cwd(), `src/shared/ui/${componentId}/${componentId}.tsx`);
  try {
    const source = readFileSync(filePath, 'utf8');
    return extractRecipeSchema(source);
  } catch {
    return { variants: {}, defaultVariants: {} };
  }
}

function readInstallableBlockSource(blockId: string): string {
  const filePath = path.resolve(process.cwd(), `src/shared/blocks/${blockId}/${blockId}.tsx`);
  const raw = readFileSync(filePath, 'utf8');
  return raw
    .replace(/from\s+['"]\.\.\/\.\.\/ui['"]/g, "from '@forgekit/ui'")
    .replace(/from\s+['"]\.\.\/\.\.\/types\/design-system['"]/g, "from '@forgekit/ui/blocks'");
}

function buildRegistryJson() {
  const components = COMPONENT_REGISTRY.map((item) => {
    const schema = readRecipeSchemaForComponent(item.id);
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      engine: item.engine,
      recipeType: item.recipeType,
      compound: item.recipeType === 'sva' && item.parts.length > 1,
      importStatement: `import { ${item.name} } from '@forgekit/ui';`,
      sourcePath: `src/shared/ui/${item.id}/${item.id}.tsx`,
      parts: item.parts,
      variants: schema.variants,
      defaultVariants: schema.defaultVariants,
      summary: item.summary,
      usage: item.usage,
    };
  });

  const blocks = BLOCK_REGISTRY.map((block) => ({
    id: block.id,
    name: block.name,
    category: block.category,
    importStatement: `import { ${block.name} } from '@forgekit/ui/blocks';`,
    cliCommand: `npx @forgekit/ui add ${block.id}`,
    sourcePath: `src/shared/blocks/${block.id}/${block.id}.tsx`,
    primitives: block.primitives,
    summary: block.summary,
  }));

  return {
    $schema: 'https://forgekit-ui.dev/schemas/registry.v1.json',
    name: '@forgekit/ui',
    repository: 'https://github.com/effinrich/forgekit-ui',
    version: '0.1.0',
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
      'Compound anatomy required: sva components must compose their named parts (e.g. <Separator.Root><Separator.Line /></Separator.Root>, <Card.Root><Card.Header>...</Card.Header></Card.Root>).',
      'Container-responsive sections: wrap standalone Page Blocks in containerType: "inline-size" and use @container queries for narrow layouts.',
      'Validate generated TSX with the validate_snippet MCP tool before finishing.',
    ],
    antiPatterns: [
      {
        avoid: '<Separator />',
        useInstead: '<Separator.Root><Separator.Line /></Separator.Root>',
        reason: 'Separator is a Panda sva compound component.',
      },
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

> Pure Ark UI v5 + Panda CSS v2 React component kit (${COMPONENT_REGISTRY.length} components + ${BLOCK_REGISTRY.length} page blocks) with dual Obsidian Dark & Alabaster High-Contrast Light semantic tokens, machine-readable registry.json, and zero inline styles.

## Documentation & Machine-Readable Endpoints

- Structured Component & Block Registry: /registry.json (\`@forgekit/ui/registry.json\`)
- Full API & Token Reference: /llms-full.txt (\`@forgekit/ui/llms-full.txt\`)
- Agent Skill Definition: /SKILL.md (\`@forgekit/ui/SKILL.md\`)
- Upstream Ark UI llms.txt: https://ark-ui.com/llms.txt
- Upstream Panda CSS llms.txt: https://panda-css.com/llms.txt

## CLI & Agent Skills

- Install ForgeKit Agent Skill: \`npx skills add effinrich/forgekit-ui\`
- List Blocks & Components: \`npx @forgekit/ui list\`
- Scaffold an Open-Code Block: \`npx @forgekit/ui add ai-chat-workspace\`
- Official Panda CSS Agent Skills: \`npx skills add chakra-ui/panda\`

## Local & Upstream MCP Servers

- ForgeKit UI MCP (local stdio, 7 tools + 4 resources): \`npx tsx scripts/mcp-server.ts\` (or \`npm run mcp\`)
- Ark UI MCP (upstream): \`npx -y @ark-ui/mcp\`
- Panda CSS MCP (upstream): \`npx -y @pandacss/mcp\`

## Categories (${COMPONENT_REGISTRY.length} Components)

${categoryLines}

## Page Blocks (${BLOCK_REGISTRY.length} Free Open-Code Sections)

${blockIndex}

## Component Index

${componentIndex}
`;
}

function buildLlmsFullTxt(): string {
  const tokenRows = SEMANTIC_COLOR_TOKENS.map(
    (t) => `- \`${t.token}\` (\`${t.cssVar}\`): Obsidian=${t.obsidianValue} | Light=${t.lightValue} — ${t.usage}`
  ).join('\n');

  const typeRows = TYPOGRAPHY_SCALE.map(
    (t) => `- \`${t.token}\`: ${t.family} (${t.size}) — ${t.role}`
  ).join('\n');

  const componentDocs = COMPONENT_REGISTRY.map((item) => {
    const schema = readRecipeSchemaForComponent(item.id);
    const variantLines = Object.entries(schema.variants)
      .map(([key, vals]) => `\`${key}\`: ${vals.map((v) => `\`"${v}"\``).join(' | ')}`)
      .join('; ');
    const variantRow = variantLines ? `\n- **Variants**: ${variantLines}` : '';
    return `### ${item.name}

- **ID**: \`${item.id}\`
- **Category**: ${item.category}
- **Engine**: ${item.engine}
- **Recipe Type**: \`${item.recipeType}\`
- **Parts**: ${item.parts.map((p) => `\`${p}\``).join(', ')}${variantRow}
- **Summary**: ${item.summary}

\`\`\`tsx
import { ${item.name} } from '@forgekit/ui';

${item.usage}
\`\`\`
`;
  }).join('\n');

  const blockDocs = BLOCK_REGISTRY.map(
    (block) => `### ${block.name}

- **ID**: \`${block.id}\`
- **Category**: ${block.category}
- **CLI Scaffold**: \`npx @forgekit/ui add ${block.id}\`
- **Primitives Composed**: ${block.primitives.map((p) => `\`${p}\``).join(', ')}
- **Source**: \`src/shared/blocks/${block.id}/${block.id}.tsx\`
- **Summary**: ${block.summary}
`
  ).join('\n');

  return `# ForgeKit UI — Full Reference (${COMPONENT_REGISTRY.length} Components + ${BLOCK_REGISTRY.length} Page Blocks)

## Architecture Rules

1. **Zero Inline Styles**: Never pass \`style={...}\` props. All components enforce \`NoInlineStyle<P>\` and Oxlint \`react/forbid-dom-props\`.
2. **Pure Panda CSS v2**: Use \`css()\`, \`cva()\`, \`sva()\`, and \`createSlotRecipeContext\` backed by \`forgekitPreset\` / \`obsidianPreset\`.
3. **Headless State Machines**: Interactive primitives wrap \`@ark-ui/react@5.40.1\` subpaths.
4. **Dual-Theme Semantics**: Toggle \`data-theme="obsidian"\` + \`.dark\` vs \`data-theme="light"\` + \`.light\` on \`document.documentElement\`.
5. **Validate Before Returning Code**: Run the MCP \`validate_snippet\` tool on generated TSX to verify zero inline styles, valid \`@forgekit/ui\` imports, semantic tokens, and compound anatomy.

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
  High-Contrast Light semantic tokens, machine-readable registry.json, and a strict zero-inline-style contract.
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
3. **Compound Anatomy**: All \`sva\` components must use their compound slots (e.g. \`<Separator.Root><Separator.Line /></Separator.Root>\`, \`<Card.Root><Card.Header>...</Card.Header></Card.Root>\`, \`<Dialog.Root>...\`). Check \`/registry.json\` or \`get_component\` before composing.
4. **Forward Conflicting Ark Props**: When wrapping an Ark UI primitive whose prop collides with a CSS property (e.g. \`ImageCropper.Handle\` \`position\`), pass \`{ forwardProps: ['position'] }\` to \`withContext\`.
5. **Validate Generated Snippets**: Call the MCP \`validate_snippet\` tool on every generated TSX snippet to catch inline styles, invalid imports, or broken compound anatomy before finishing.
6. **Extract Static CSS & Verify**: After modifying recipes, run \`npm run panda:css\` (\`diagnostics: 0\`) and verify with \`npm run format:check && npm run validate:arch && npm run lint && npm run test:browser\`.

## CLI Scaffolding

\`\`\`bash
npx @forgekit/ui list
npx @forgekit/ui add ai-chat-workspace --dir src/components/blocks
npx @forgekit/ui init-skill
\`\`\`

## Component Inventory (${COMPONENT_REGISTRY.length} Components)

${categorySummary}

## Quick Usage Pattern

\`\`\`tsx
import { Button, Card, Separator, Status } from '@forgekit/ui';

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

## Page Blocks (${BLOCK_REGISTRY.length} Ready-Made Open-Code Sections)

${BLOCK_REGISTRY.map((b) => `- **${b.name}** (\`${b.id}\`, \`${b.category}\`): ${b.summary}`).join('\n')}

## Local MCP Server Tools (7 Tools + 4 Resources)

Run \`npm run mcp\` (stdio) to query live repository state:
- \`list_components\`: Filter all ${COMPONENT_REGISTRY.length} components by category or recipe type.
- \`get_component\`: Retrieve anatomy parts, exact variant unions, usage snippet, and full TypeScript recipe source.
- \`search_components\`: Fuzzy search components by name, engine, part, or summary.
- \`get_tokens\`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- \`list_blocks\`: Filter all ${BLOCK_REGISTRY.length} free open-code page blocks by category (\`shells\`, \`auth\`, \`forms\`, \`saas\`, \`ai\`).
- \`get_block\`: Retrieve composed primitives and full TypeScript source for a page block.
- \`validate_snippet\`: Lint generated TSX for zero-inline-styles, semantic tokens, valid \`@forgekit/ui\` imports, and compound anatomy rules.

MCP Resources: \`forgekit://registry\`, \`forgekit://skill\`, \`forgekit://llms\`, \`forgekit://tokens\`.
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
const llms = buildLlmsTxt();
const llmsFull = buildLlmsFullTxt();
const skill = buildSkillMd();

writeFileSync(path.join(publicDir, 'registry.json'), registryJson, 'utf8');
writeFileSync(path.join(publicDir, 'block-sources.json'), blockSourcesJson, 'utf8');
writeFileSync(path.join(publicDir, 'llms.txt'), llms, 'utf8');
writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFull, 'utf8');
writeFileSync(path.join(publicDir, 'SKILL.md'), skill, 'utf8');
writeFileSync(path.join(rootDir, 'SKILL.md'), skill, 'utf8');

const tsModule = `// Auto-generated by scripts/generate-ai-artifacts.ts — do not edit manually.
export const FORGEKIT_LLMS_TXT = ${JSON.stringify(llms)};
export const FORGEKIT_LLMS_FULL_TXT = ${JSON.stringify(llmsFull)};
export const FORGEKIT_SKILL_MD = ${JSON.stringify(skill)};
export const FORGEKIT_REGISTRY_JSON = ${JSON.stringify(registryJson)};
`;

writeFileSync(path.join(sharedAiDir, 'generated-artifacts.ts'), tsModule, 'utf8');

console.log(
  `Generated ForgeKit AI artifacts: registry.json (${registryJson.length}B), block-sources.json (${blockSourcesJson.length}B), llms.txt (${llms.length}B), llms-full.txt (${llmsFull.length}B), SKILL.md (${skill.length}B) + root /SKILL.md`
);
