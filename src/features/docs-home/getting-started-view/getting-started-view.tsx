import { ArrowRight, Check, Copy } from "lucide-react"
import { css } from "styled-system/css"
import type { DocsRoute } from "../../../shared/types/design-system"
import { Button, Clipboard, Code } from "../../../shared/ui"

interface GettingStartedViewProps {
  onNavigate: (route: DocsRoute) => void
}

const stack = css({ display: "flex", flexDirection: "column", gap: "8" })
const headerBlock = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  pb: "6",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default"
})
const titleStyle = css({
  fontFamily: "display",
  fontSize: "2xl",
  fontWeight: "700",
  letterSpacing: "-0.02em",
  color: "fg.strong"
})
const leadStyle = css({ fontSize: "sm", color: "fg.muted", lineHeight: "1.6", maxW: "2xl" })
const stepSection = css({ display: "flex", flexDirection: "column", gap: "3" })
const stepTitle = css({
  fontFamily: "display",
  fontSize: "md",
  fontWeight: "600",
  color: "fg.strong"
})
const prose = css({ fontSize: "sm", color: "fg.default", lineHeight: "1.6" })
const codeBlock = css({
  p: "4",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.default",
  overflowX: "auto",
  lineHeight: "1.65"
})
const footerRow = css({ display: "flex", flexWrap: "wrap", gap: "3", pt: "2" })
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover" })

const PANDA_CONFIG_SNIPPET = `import { defineConfig } from '@pandacss/dev';
import { forgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  preflight: true,
  presets: ['@pandacss/preset-base', forgekitPreset],
  include: ['./src/**/*.{ts,tsx}'],
  jsxFramework: 'react',
  outdir: 'styled-system',
});`

const THEME_INIT_SNIPPET = `// Toggle between Obsidian Dark and Alabaster High-Contrast Light
const root = document.documentElement;
root.dataset.theme = mode; // 'obsidian' | 'light'
root.classList.toggle('dark', mode === 'obsidian');
root.classList.toggle('light', mode === 'light');`

export function GettingStartedView({ onNavigate }: GettingStartedViewProps) {
  return (
    <div className={stack}>
      <header className={headerBlock}>
        <h1 className={titleStyle}>Getting Started</h1>
        <p className={leadStyle}>
          Install one package, import the prebuilt stylesheet (or extend the Panda CSS v2 preset),
          and use any of the 85 zero-inline-style components and 10 Page Blocks.
        </p>
      </header>

      <section id="install" className={stepSection}>
        <h2 className={stepTitle}>01. Install ForgeKit UI</h2>
        <p className={prose}>
          Install <Code>forgekit-ui</Code> — <Code>@ark-ui/react</Code> and{" "}
          <Code>lucide-react</Code> are included as direct dependencies, and{" "}
          <Code>@pandacss/dev</Code> is optional if you extend <Code>forgekitPreset</Code>. No
          Tailwind CSS or CSS-in-JS runtime is loaded.
        </p>
        <Clipboard.Root value="npm install forgekit-ui">
          <Clipboard.Control>
            <Clipboard.Input readOnly />
            <Clipboard.Trigger aria-label="Copy npm install command">
              <Clipboard.Indicator
                copied={
                  <>
                    <Check className={iconAccent} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                }
              >
                <Copy className={iconSm} aria-hidden="true" />
                <span>Copy</span>
              </Clipboard.Indicator>
            </Clipboard.Trigger>
          </Clipboard.Control>
        </Clipboard.Root>
        <p className={prose}>
          Using <Code>pnpm</Code>? Importing from <Code>forgekit-ui</Code> or{" "}
          <Code>forgekit-ui/blocks</Code> works with just <Code>pnpm add forgekit-ui</Code>. If you
          copy raw block source via <Code>npx forgekit-ui add</Code>, strict hoisting requires{" "}
          <Code>lucide-react</Code> (and <Code>@ark-ui/react</Code> for blocks calling{" "}
          <Code>createListCollection</Code>) in your app&apos;s <Code>package.json</Code>.
        </p>
      </section>

      <section id="preset" className={stepSection}>
        <h2 className={stepTitle}>02. Wire the ForgeKit Panda Preset</h2>
        <p className={prose}>
          Register the preset in <Code>panda.config.ts</Code>, then run{" "}
          <Code>npm run panda:codegen &amp;&amp; npm run panda:css</Code>. You can also export a
          customized preset directly from the Theme Builder.
        </p>
        <pre className={codeBlock}>
          <code>{PANDA_CONFIG_SNIPPET}</code>
        </pre>
      </section>

      <section id="theming" className={stepSection}>
        <h2 className={stepTitle}>03. Enable Dual-Theme Switching</h2>
        <p className={prose}>
          Semantic tokens resolve automatically through CSS custom properties when toggling{" "}
          <Code>data-theme</Code> on the document root.
        </p>
        <pre className={codeBlock}>
          <code>{THEME_INIT_SNIPPET}</code>
        </pre>
      </section>

      <section id="adopt-brand" className={stepSection}>
        <h2 className={stepTitle}>04. Adopt an Existing Brand (URL or Repo)</h2>
        <p className={prose}>
          Already have a live product or existing design system? Extract computed colors, CSS
          variable names, radii, and typography from a URL or repo, repair WCAG 2.1 AA contrast,
          synthesize missing custom components, and package a branded ForgeKit ZIP (with Figma
          Variables and Paper artboards) in one command.
        </p>
        <Clipboard.Root value="npx forgekit-ui adopt --url https://your-product.com --package @acme/ui --format zip --design figma,paper">
          <Clipboard.Control>
            <Clipboard.Input readOnly />
            <Clipboard.Trigger aria-label="Copy adopt CLI command">
              <Clipboard.Indicator
                copied={
                  <>
                    <Check className={iconAccent} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                }
              >
                <Copy className={iconSm} aria-hidden="true" />
                <span>Copy</span>
              </Clipboard.Indicator>
            </Clipboard.Trigger>
          </Clipboard.Control>
        </Clipboard.Root>
      </section>

      <div className={footerRow}>
        <Button
          variant="solid"
          size="sm"
          onClick={() => onNavigate({ kind: "adopt" })}
        >
          <span>Open Adopt Your Brand</span>
          <ArrowRight className={iconSm} aria-hidden="true" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onNavigate({ kind: "component", componentId: "button" })}
        >
          Explore Button Component
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "themes" })}>
          Customize in Theme Builder
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate({ kind: "ai-mcp" })}>
          Set up AI Skills &amp; MCP
        </Button>
      </div>
    </div>
  )
}
