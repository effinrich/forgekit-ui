---
name: devrel-draft
description: Draft human-in-the-loop LinkedIn, X/Bluesky, Reddit/HN, and Discord release posts grounded strictly in real ForgeKit UI git commits, registry counts, and Rich's calibrated writing voice. Includes a voice-calibration routine. Never auto-publishes. Use when announcing a ForgeKit UI release, drafting a launch or changelog post, or recalibrating the voice from new writing samples.
---

# ForgeKit UI — DevRel Content Drafting & Voice Calibration Skill

## Mode A: Calibrate Voice (Run whenever new writing samples or published edits are added)

1. **Collect raw samples:** Save 5–10 unedited pieces Rich actually wrote (LinkedIn posts, PR descriptions, RFCs/ADRs, technical Discord/Slack replies, blog posts) into `.agents/skills/devrel-draft/samples/`.
2. **Extract measurable mechanics (never vague adjectives):**
   Analyze all files in `samples/` and update `.agents/skills/devrel-draft/VOICE.md` with:
   - Sentence & paragraph length distribution
   - Formatting & punctuation rules (prose vs. lists, emojis, dashes, colons, contractions)
   - Argument arc (how Rich opens, frames trade-offs, cites proof, and closes)
   - Negative constraints (exact words/structures Rich never uses)
3. **Diff loop (the highest-signal step):**
   Whenever Rich edits a generated draft before publishing, diff `draft -> published`. Record every structural cut, rephrasing, or tone shift in `VOICE.md` and save the published version into `samples/`.

## Mode B: Draft Content (Default Workflow)

1. **Load voice + samples first:** Read `.agents/skills/devrel-draft/VOICE.md` and at least 2–3 files in `.agents/skills/devrel-draft/samples/` before writing anything.
2. **Gather verified repo facts:**
   Run:
   ```bash
   npm run devrel:context
   ```
   Optionally pass `--since <tag-or-sha>` or `--limit <N>`. Verify every version number, component count, block count, and shipped change directly from the output.
3. **Pick one concrete engineering angle:**
   Build the post around a single shipped detail or technical thesis (e.g., typed tokens vs. utility strings for agents, `NoInlineStyle<P>`, `validate_snippet`, a new component/block).
4. **Match the calibrated format & voice:**
   Mirror the prose rhythm and restraint of `samples/*.md`. Run an explicit check against the Hard Bans list in `VOICE.md` before finishing.
5. **Save drafts locally (human-in-the-loop only):**
   Write the draft bundle to `marketing/drafts/YYYY-MM-DD-<slug>.md` with:
   - **LinkedIn Post**
   - **LinkedIn First Comment** (links to `https://ui.forgekit.cloud`, npm, GitHub, `#/community`)
   - **X / Bluesky Draft**
   - **Discord / GitHub Release Notes**
   - **Visual Capture Note** (exact Storybook story or `ui.forgekit.cloud` route to screenshot)
6. **Optional Typefully draft queue (never auto-publish):**
   Only if explicitly requested and `TYPEFULLY_API_KEY` is configured:
   ```bash
   node scripts/devrel-context.mjs --push-typefully marketing/drafts/YYYY-MM-DD-<slug>.md
   ```

## Guardrails
- Never invent user counts, download numbers, star counts, or benchmarks.
- Never include `style={...}` in any JSX snippet shown in posts.
- Never auto-publish or schedule posts without explicit user approval.
