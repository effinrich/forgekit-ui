# ForgeKit UI — Paper Design System Guide

Paper (`paper.design`) parses inline HTML styles (`style="..."`) and layer labels (`layer-name="..."`) rather than `<style>` blocks or CSS class names during HTML paste and `write_html` MCP calls.

ForgeKit UI serializes all 143 tokens, 85 Ark UI v5 + Panda CSS v2 components (including open overlay surface anatomy), and 10 Page Blocks into inline-styled, `layer-name`-annotated Paper artboards across both `Obsidian Dark` and `Alabaster Light`.

## Fastest Way: Copy & Paste Straight Into Your Open Paper Canvas

1. Open **`/paper`** (`#/docs/paper`) in the browser alongside your open Paper file.
2. Click **Copy Visible Artboards** (or **Copy for Paper** on any individual artboard header, such as `01. Foundations & Design Tokens` or `07. Composed Page Blocks`).
3. Click onto your Paper canvas and press **`Ctrl+V`** (`Cmd+V` on macOS). Every frame, swatch, component, and text node pastes as editable layers with computed styles and `layer-name` labels intact.

## Automated Remote Sync via Paper Hosted MCP (`npm run paper:sync`)

One-time OAuth 2.0 Device Code authorization (stores gitignored `.env.paper.session` with auto-refreshing tokens):

```sh
npm run paper:auth
```

Full export + remote push (regenerates tokens/HTML/JSON, syncs 141 Theme tokens via `create_tokens`, pushes all 14 artboards idempotently, and arranges them in a 7×2 Obsidian Dark / Alabaster Light matrix):

```sh
npm run paper:sync
```

Targeted remote commands:

```sh
npm run paper:push:remote
npm run paper:tokens
npm run paper:push:remote -- --theme obsidian --artboard foundations
npm run paper:push:remote -- --force-recreate
```

## Automated Local Sync via Paper Desktop MCP (`npm run paper:push`)

When Paper Desktop is open locally with an active design file:

```sh
npm run paper:push
```

Optional filters and connection flags:

```sh
npm run paper:push -- --theme obsidian
npm run paper:push -- --theme light --artboard foundations
npm run paper:push -- --url http://127.0.0.1:29979/mcp
npm run paper:push -- --stdio paper
npm run paper:push -- --dry-run
```

`scripts/sync-to-paper-mcp.ts` supports both Paper's hosted Remote MCP (`https://mcp.paper.design`) and Paper Desktop's local MCP server (`http://127.0.0.1:29979/mcp`, SSE fallback, or `paper mcp` stdio CLI).

## Regenerating Static Paper Artifacts

```sh
npm run paper:export
```

Updates (`public/paper-artboards.json` and `public/paper-design-system.html` are gitignored build artifacts regenerated on demand by `npm run paper:export`, or downloaded live from `/paper`):
1. **`public/paper-artboards.json`** — 14 structured 1440px artboard payloads (7 Obsidian Dark + 7 Alabaster Light) with dimensions, background colors, full `html`, and chunked `childrenHtml` for `create_artboard` + `write_html`.
2. **`public/paper-design-system.html`** — Standalone, zero-stylesheet, inline-styled HTML sticker sheet with `layer-name="..."` labels on every artboard, token, component, and block.
3. **`public/paper-tokens.json`** — 143-token manifest bucketed to Paper's Theme categories (`colors`, `typography`, `radii`, `spacing`, `sizes`, `breakpoints`, `shadows`).

## Claude Code / Cursor + Paper MCP Prompt

With Paper Desktop MCP connected to Claude Code or Cursor:

```text
Populate the open Paper file with the ForgeKit UI design system using Paper MCP:
1. Read public/paper-artboards.json (14 inline-styled 1440px artboards across Obsidian Dark and Alabaster Light covering 143 tokens, 85 components with open overlay surfaces, and 10 Page Blocks).
2. For each artboard entry, call create_artboard with its mcpArtboardName and 1440px flex-column styles, then pass each entry in childrenHtml (already serialized with inline style="..." and layer-name="...") to write_html with targetNodeId set to the created artboard ID and mode="insert-children".
```
