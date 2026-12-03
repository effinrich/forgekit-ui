# Rich Tillman / ForgeKit UI — Voice Profile (v1, Calibrated from Sample #1)

Always read `.agents/skills/devrel-draft/samples/*.md` alongside this file before drafting. Real verbatim samples override abstract guidelines whenever they conflict.

## Observed Mechanics (From Sample #1)
- **Format:** Short, tight prose paragraphs (2–4 sentences each). Do **not** default to bullet-point lists or arrow lists (`→`).
- **Opening:** Plain factual statement of what shipped, or a single crisp architectural observation — no dramatic one-line clickbait hooks.
- **Core argument pattern:** State the technical mechanism → show the concrete failure mode it prevents → acknowledge the trade-off fairly (*"Tailwind is great for people writing it by hand, but..."*) → end the paragraph on a clean one-sentence synthesis (*"Typed tokens turn that into an error the agent can fix itself."*).
- **Evidence & numbers:** State exact, verifiable facts inline without exclamation points (*"85 components, 10 open-code page blocks, two themes, MIT"*, *"327 npm downloads since 30 Nov"*).
- **Punctuation & visual restraint:**
  - Zero emojis.
  - Zero em-dashes (`—`) unless strictly needed; prefer commas, periods, and colons.
  - Zero exclamation marks.
  - Compact `Label: URL` blocks when listing links.
- **Closing:** Understated and direct (*"If you try it, I'd like the feedback. It's beta, so there may be rough spots."*). Never beg for likes, shares, or "drop a comment below".

## Hard Bans (Never Use)
- Launch clichés: *"thrilled"*, *"humbled"*, *"excited to announce"*, *"game-changer"*, *"revolutionary"*, *"unlock"*, *"elevate"*, *"seamless"*, *"delve"*, *"supercharge"*, *"next-gen"*, *"empower"*, *"blazing fast"*.
- LinkedIn bro-etry (1-sentence stacked lines with blank lines between every sentence).
- Arrow-bullet feature dumps (`→ ...`) unless the user specifically asks for a list.
- Engagement-bait endings (*"What do you think? Drop it in the comments 👇"*).
- Fabricated metrics, user counts, or unverified claims.

## Channel Notes
- **LinkedIn:** Prose paragraphs matching the mechanics above (140–240 words). Prefer putting links in the first comment for max reach, OR a compact `Docs / Repo / Portfolio` block if the post also serves as a hiring/profile anchor.
- **X / Bluesky:** 2–3 tight posts using the same plain prose cadence (no "🧵 1/7" thread theater).
- **Reddit (`r/reactjs`) / Show HN:** Same direct tone; add one short section on trade-offs/limitations.
- **Discord / Release Notes:** Grouped by **Added**, **Changed**, **Fixed**, **Install/Upgrade**.

## Calibration Status
- **Samples on file:** 1 (`samples/2026-12-02-launch-post.md`).
- **Target for high-fidelity voice lock:** 5–10 real samples (past LinkedIn posts, PR descriptions, RFCs/ADRs, or technical Slack/Discord explanations) + 2–3 edit-diff cycles (`draft -> published`).
