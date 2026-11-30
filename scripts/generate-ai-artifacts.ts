import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from '../src/preset/tokens-metadata.ts';
import { BLOCK_REGISTRY } from '../src/shared/blocks/block-registry.ts';
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from '../src/shared/catalog/component-registry.ts';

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

> Pure Ark UI v5 + Panda CSS v2 React component kit (${COMPONENT_REGISTRY.length} components + ${BLOCK_REGISTRY.length} page blocks) with dual Obsidian Dark & Alabaster High-Contrast Light semantic tokens and zero inline styles.

## Documentation & Machine-Readable Endpoints

- Full API & Token Reference: /llms-full.txt
- Agent Skill Definition: /SKILL.md
- Upstream Ark UI llms.txt: https://ark-ui.com/llms.txt
- Upstream Panda CSS llms.txt: https://panda-css.com/llms.txt

## Local & Upstream MCP Servers

- ForgeKit UI MCP (local stdio): \`npx tsx scripts/mcp-server.ts\` (or \`npm run mcp\`)
- Ark UI MCP (upstream): \`npx -y @ark-ui/mcp\`
- Panda CSS MCP (upstream): \`npx -y @pandacss/mcp\`
- Official Panda CSS Agent Skills: \`npx skills add chakra-ui/panda\`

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

  const componentDocs = COMPONENT_REGISTRY.map(
    (item) => `### ${item.name}

- **ID**: \`${item.id}\`
- **Category**: ${item.category}
- **Engine**: ${item.engine}
- **Recipe Type**: \`${item.recipeType}\`
- **Parts**: ${item.parts.map((p) => `\`${p}\``).join(', ')}
- **Summary**: ${item.summary}

\`\`\`tsx
import { ${item.name} } from './shared/ui';

${item.usage}
\`\`\`
`
  ).join('\n');

  const blockDocs = BLOCK_REGISTRY.map(
    (block) => `### ${block.name}

- **ID**: \`${block.id}\`
- **Category**: ${block.category}
- **Primitives Composed**: ${block.primitives.map((p) => `\`${p}\``).join(', ')}
- **Source**: \`src/shared/blocks/${block.id}/${block.id}.tsx\`
- **Summary**: ${block.summary}
`
  ).join('\n');

  return `# ForgeKit UI — Full Reference (${COMPONENT_REGISTRY.length} Components + ${BLOCK_REGISTRY.length} Page Blocks)

## Architecture Rules

1. **Zero Inline Styles**: Never pass \`style={...}\` props. All components enforce \`NoInlineStyle<P>\` and Oxlint \`react/forbid-dom-props\`.
2. **Pure Panda CSS v2**: Use \`css()\`, \`cva()\`, \`sva()\`, and \`createSlotRecipeContext\` backed by \`obsidianPreset\` / \`forgekitPreset\`.
3. **Headless State Machines**: Interactive primitives wrap \`@ark-ui/react@5.40.1\` subpaths.
4. **Dual-Theme Semantics**: Toggle \`data-theme="obsidian"\` + \`.dark\` vs \`data-theme="light"\` + \`.light\` on \`document.documentElement\`.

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
  Guides AI coding agents building React UIs with ForgeKit UI — an 84-component
  pure Ark UI v5 + Panda CSS v2 design system with Obsidian Dark and Alabaster
  High-Contrast Light semantic tokens and a strict zero-inline-style contract.
---

# ForgeKit UI Agent Skill

Use this skill alongside upstream \`@ark-ui/mcp\`, \`@pandacss/mcp\`, and \`npx skills add chakra-ui/panda\`.

## Non-Negotiable Rules

1. **Zero Inline Styles**: Never emit \`style={...}\` in JSX. Every component wraps its props in \`NoInlineStyle<P>\` and Oxlint rejects inline \`style\` props with \`--deny-warnings\`.
2. **Semantic Tokens Only**: Use semantic tokens (\`bg.canvas\`, \`bg.panel\`, \`bg.subtle\`, \`bg.muted\`, \`fg.strong\`, \`fg.default\`, \`fg.muted\`, \`fg.subtle\`, \`border.subtle\`, \`border.default\`, \`border.strong\`, \`accent.default\`, \`accent.hover\`, \`accent.subtle\`, \`accent.fg\`, \`status.emerald.*\`, \`status.amber.*\`, \`status.crimson.*\`) instead of hardcoded hex values so Obsidian Dark and Alabaster Light stay contrast-compliant.
3. **Forward Conflicting Ark Props**: When wrapping an Ark UI primitive whose prop collides with a CSS property (e.g. \`ImageCropper.Handle\` \`position\`), pass \`{ forwardProps: ['position'] }\` to \`withContext\`.
4. **Extract Static CSS**: After adding or modifying recipes, run \`npm run panda:css\` and verify \`diagnostics: 0\`.
5. **Verify Before Finishing**: Run \`npm run format:check && npm run validate:arch && npm run lint && npm run test:browser\`.

## Component Inventory (${COMPONENT_REGISTRY.length} Components)

${categorySummary}

## Quick Usage Pattern

\`\`\`tsx
import { Button, Card, Status } from '@/src/shared/ui';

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
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" size="sm">Export Preset</Button>
      </Card.Footer>
    </Card.Root>
  );
}
\`\`\`

## Page Blocks (${BLOCK_REGISTRY.length} Ready-Made Sections)

${BLOCK_REGISTRY.map((b) => `- **${b.name}** (\`${b.id}\`): ${b.summary}`).join('\n')}

## Local MCP Server Tools

Run \`npm run mcp\` (stdio) to query live repository state:
- \`list_components\`: Filter all ${COMPONENT_REGISTRY.length} components by category or recipe type.
- \`get_component\`: Retrieve anatomy parts, usage snippet, and full TypeScript recipe source.
- \`search_components\`: Fuzzy search components by name, engine, part, or summary.
- \`get_tokens\`: Inspect Obsidian Dark and Alabaster Light semantic tokens and typography scale.
- \`list_blocks\`: Filter all ${BLOCK_REGISTRY.length} free open-code page blocks by category.
- \`get_block\`: Retrieve composed primitives and full TypeScript source for a page block.
`;
}

const publicDir = path.resolve(process.cwd(), 'public');
mkdirSync(publicDir, { recursive: true });

const sharedAiDir = path.resolve(process.cwd(), 'src/shared/ai');
mkdirSync(sharedAiDir, { recursive: true });

const llms = buildLlmsTxt();
const llmsFull = buildLlmsFullTxt();
const skill = buildSkillMd();

writeFileSync(path.join(publicDir, 'llms.txt'), llms, 'utf8');
writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFull, 'utf8');
writeFileSync(path.join(publicDir, 'SKILL.md'), skill, 'utf8');

const tsModule = `// Auto-generated by scripts/generate-ai-artifacts.ts — do not edit manually.
export const FORGEKIT_LLMS_TXT = ${JSON.stringify(llms)};
export const FORGEKIT_LLMS_FULL_TXT = ${JSON.stringify(llmsFull)};
export const FORGEKIT_SKILL_MD = ${JSON.stringify(skill)};
`;

writeFileSync(path.join(sharedAiDir, 'generated-artifacts.ts'), tsModule, 'utf8');

console.log(
  `Generated ForgeKit AI artifacts in public/ and src/shared/ai/: llms.txt (${llms.length}B), llms-full.txt (${llmsFull.length}B), SKILL.md (${skill.length}B)`
);
