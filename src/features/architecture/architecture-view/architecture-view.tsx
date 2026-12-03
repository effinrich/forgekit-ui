import { useMemo, useState } from "react"
import { Check, Copy } from "lucide-react"
import { css } from "styled-system/css"
import { COMPONENT_REGISTRY } from "../../../shared/catalog/component-registry"
import { Badge, Button, Card, Code, Heading, Input, Text } from "../../../shared/ui"

const PRESET_SNIPPET = `import { defineConfig } from '@pandacss/dev';
import presetBase from '@pandacss/preset-base';
import { createForgekitPreset } from 'forgekit-ui/preset';

export default defineConfig({
  presets: [
    presetBase,
    createForgekitPreset({ neutral: 'obsidian', accent: 'emerald' }),
  ],
  preflight: true,
  jsxFramework: 'react',
  include: ['./src/**/*.{ts,tsx}'],
  outdir: 'styled-system',
});`

const rootStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
})

const headerStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  pb: "5",
})

const splitLayout = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "280px minmax(0, 1fr)" },
  gap: "5",
  alignItems: "start",
})

const listPanel = css({
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  overflow: "hidden",
})

const listSearchWrap = css({
  p: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
})

const listScroll = css({
  maxH: "360px",
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
})

const listItemBase = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  w: "full",
  px: "3.5",
  py: "2.5",
  fontSize: "xs",
  textAlign: "left",
  cursor: "pointer",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  transition: "background-color 140ms ease, color 140ms ease",
  _last: { borderBottomWidth: "0" },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "-2px",
  },
})

const listItemActive = css({
  bg: "bg.subtle",
  color: "accent.hover",
  fontWeight: "600",
})

const listItemIdle = css({
  bg: "transparent",
  color: "fg.default",
  _hover: { bg: "bg.subtle" },
})

const codeBlock = css({
  display: "block",
  whiteSpace: "pre-wrap",
  overflowX: "auto",
  p: "4",
  borderRadius: "sm",
  bg: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.default",
  lineHeight: "1.6",
})

const partsRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "1.5",
  mt: "2",
})

const headerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
})

const iconSm = css({ h: "3.5", w: "3.5" })
const recipeBadge = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" })
const detailStack = css({ display: "flex", flexDirection: "column", gap: "4" })

export function ArchitectureView() {
  const [filter, setFilter] = useState("")
  const [selectedId, setSelectedId] = useState(COMPONENT_REGISTRY[0].id)
  const [copiedTarget, setCopiedTarget] = useState<"snippet" | "preset" | null>(null)

  const visibleItems = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return COMPONENT_REGISTRY
    return COMPONENT_REGISTRY.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.engine.toLowerCase().includes(q) ||
        item.recipeType.toLowerCase().includes(q),
    )
  }, [filter])

  const activeItem =
    COMPONENT_REGISTRY.find((item) => item.id === selectedId) ?? COMPONENT_REGISTRY[0]

  const handleCopy = async (text: string, target: "snippet" | "preset") => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard API may be restricted in headless contexts
    }
    setCopiedTarget(target)
  }

  return (
    <div className={rootStyles}>
      <header className={headerStyles}>
        <Heading size="xl">Preset &amp; Recipe Architecture</Heading>
        <Text size="sm" tone="muted">
          Inspect any of the 85 component recipes, exported compound parts, and the reusable
          obsidianPreset configuration.
        </Text>
      </header>

      <div className={splitLayout}>
        <aside className={listPanel} aria-label="Component recipe selector">
          <div className={listSearchWrap}>
            <Input
              size="sm"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Search recipes..."
              aria-label="Search component recipes"
            />
          </div>
          <div className={listScroll}>
            {visibleItems.map((item) => {
              const isSelected = item.id === activeItem.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => {
                    setSelectedId(item.id)
                    setCopiedTarget(null)
                  }}
                  className={`${listItemBase} ${isSelected ? listItemActive : listItemIdle}`}
                >
                  <span>{item.name}</span>
                  <span className={recipeBadge}>{item.recipeType}</span>
                </button>
              )
            })}
          </div>
        </aside>

        <div className={detailStack}>
          <Card.Root>
            <Card.Header>
              <div className={headerRow}>
                <div>
                  <Card.Title>{activeItem.name}</Card.Title>
                  <Card.Description>{activeItem.summary}</Card.Description>
                </div>
                <Badge tone="emerald">{activeItem.engine}</Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className={detailStack}>
                <div>
                  <Text size="xs" tone="muted">
                    Exported parts ({activeItem.parts.length})
                  </Text>
                  <div className={partsRow}>
                    {activeItem.parts.map((part) => (
                      <Code key={part}>{part}</Code>
                    ))}
                  </div>
                </div>
                <div>
                  <div className={headerRow}>
                    <Text size="xs" tone="muted">
                      Usage example (zero inline styles)
                    </Text>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy(activeItem.usage, "snippet")}
                    >
                      {copiedTarget === "snippet" ? (
                        <>
                          <Check className={iconSm} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className={iconSm} aria-hidden="true" />
                          Copy TSX
                        </>
                      )}
                    </Button>
                  </div>
                  <pre className={codeBlock}>{activeItem.usage}</pre>
                </div>
              </div>
            </Card.Body>
          </Card.Root>

          <Card.Root>
            <Card.Header>
              <div className={headerRow}>
                <div>
                  <Card.Title>Composable Panda CSS v2 Preset</Card.Title>
                  <Card.Description>
                    Import obsidianPreset into any host repository&apos;s panda.config.ts
                  </Card.Description>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(PRESET_SNIPPET, "preset")}
                >
                  {copiedTarget === "preset" ? (
                    <>
                      <Check className={iconSm} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className={iconSm} aria-hidden="true" />
                      Copy Config
                    </>
                  )}
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <pre className={codeBlock}>{PRESET_SNIPPET}</pre>
            </Card.Body>
          </Card.Root>
        </div>
      </div>
    </div>
  )
}
