import { parseCssColor } from "./color.ts"
import { SEMANTIC_SLOTS, type BrandSpec, type SemanticSlot } from "./schema.ts"
import { serializeDtcgJson } from "./serializers.ts"

export interface FigmaRgba {
  r: number
  g: number
  b: number
  a: number
}

export interface FigmaVariablesPayload {
  schemaVersion: "1.0.0"
  source: BrandSpec["source"]
  packageName: string
  collections: Array<{
    name: string
    modes: string[]
    variables: Array<{
      name: string
      resolvedType: "COLOR" | "FLOAT" | "STRING"
      description: string
      codeSyntax: { WEB: string }
      valuesByMode: Record<string, FigmaRgba | number | string>
    }>
  }>
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000
}

function toFigmaRgba(colorStr: string): FigmaRgba {
  const parsed = parseCssColor(colorStr) ?? { r: 16, g: 185, b: 129, a: 1 }
  return {
    r: round4(parsed.r / 255),
    g: round4(parsed.g / 255),
    b: round4(parsed.b / 255),
    a: round4(parsed.a)
  }
}

function slotToFigmaName(slot: SemanticSlot): string {
  return slot.replace(".", "/")
}

function slotToCssVar(slot: SemanticSlot): string {
  return `var(--colors-${slot.replace(".", "-")})`
}

function parsePx(raw: string): number {
  const num = Number.parseFloat(raw)
  return Number.isFinite(num) ? num : 6
}

export function buildFigmaVariablesPayload(
  brandSpec: BrandSpec,
  packageName: string
): FigmaVariablesPayload {
  const colorVariables = SEMANTIC_SLOTS.map((slot) => {
    const darkToken = brandSpec.modes.dark[slot]
    const lightToken = brandSpec.modes.light[slot]
    const darkCss = darkToken.cssValue ?? darkToken.resolvedHex
    const lightCss = lightToken.cssValue ?? lightToken.resolvedHex
    const aliasNote = darkToken.sourceVar ? ` (mapped from ${darkToken.sourceVar})` : ""
    return {
      name: slotToFigmaName(slot),
      resolvedType: "COLOR" as const,
      description: `Semantic ${slot} token${aliasNote}`,
      codeSyntax: { WEB: slotToCssVar(slot) },
      valuesByMode: {
        Dark: toFigmaRgba(darkCss),
        Light: toFigmaRgba(lightCss)
      }
    }
  })

  const radiusVariables = (["xs", "sm", "md", "lg"] as const).map((key) => ({
    name: `radius/${key}`,
    resolvedType: "FLOAT" as const,
    description: `Adopted ${key} corner radius`,
    codeSyntax: { WEB: `var(--radii-${key})` },
    valuesByMode: {
      Default: parsePx(brandSpec.radii[key])
    }
  }))

  const fontVariables = (["display", "heading", "sans", "mono"] as const).map((key) => ({
    name: `font/${key}`,
    resolvedType: "STRING" as const,
    description: `Adopted ${key} font family stack`,
    codeSyntax: { WEB: `var(--fonts-${key})` },
    valuesByMode: {
      Default: brandSpec.typography[key]
    }
  }))

  return {
    schemaVersion: "1.0.0",
    source: brandSpec.source,
    packageName,
    collections: [
      {
        name: "Brand Semantic Colors",
        modes: ["Dark", "Light"],
        variables: colorVariables
      },
      {
        name: "Brand Radii",
        modes: ["Default"],
        variables: radiusVariables
      },
      {
        name: "Brand Typography",
        modes: ["Default"],
        variables: fontVariables
      }
    ]
  }
}

interface CodeConnectComponentDef {
  id: string
  exportName: string
  propsSnippet: string
  exampleSnippet: string
}

const CORE_CODE_CONNECT_COMPONENTS: readonly CodeConnectComponentDef[] = [
  {
    id: "button",
    exportName: "Button",
    propsSnippet: `    variant: figma.enum("Variant", {
      Solid: "solid",
      Outline: "outline",
      Ghost: "ghost",
      Danger: "danger",
    }),
    size: figma.enum("Size", {
      Sm: "sm",
      Md: "md",
      Lg: "lg",
    }),
    label: figma.string("Label"),`,
    exampleSnippet: `<Button variant={props.variant} size={props.size}>{props.label}</Button>`
  },
  {
    id: "badge",
    exportName: "Badge",
    propsSnippet: `    variant: figma.enum("Variant", {
      Subtle: "subtle",
      Solid: "solid",
      Outline: "outline",
    }),
    label: figma.string("Label"),`,
    exampleSnippet: `<Badge variant={props.variant}>{props.label}</Badge>`
  },
  {
    id: "card",
    exportName: "Card",
    propsSnippet: `    title: figma.string("Title"),
    body: figma.children("Body"),`,
    exampleSnippet: `<Card.Root>
        <Card.Header>
          <Card.Title>{props.title}</Card.Title>
        </Card.Header>
        <Card.Body>{props.body}</Card.Body>
      </Card.Root>`
  },
  {
    id: "input",
    exportName: "Input",
    propsSnippet: `    placeholder: figma.string("Placeholder"),
    disabled: figma.boolean("Disabled"),`,
    exampleSnippet: `<Input placeholder={props.placeholder} disabled={props.disabled} />`
  },
  {
    id: "dialog",
    exportName: "Dialog",
    propsSnippet: `    title: figma.string("Title"),
    description: figma.string("Description"),`,
    exampleSnippet: `<Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>{props.title}</Dialog.Title>
            <Dialog.Description>{props.description}</Dialog.Description>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>`
  },
  {
    id: "switch",
    exportName: "Switch",
    propsSnippet: `    label: figma.string("Label"),
    checked: figma.boolean("Checked"),`,
    exampleSnippet: `<Switch.Root defaultChecked={props.checked}>
        <Switch.Control><Switch.Thumb /></Switch.Control>
        <Switch.Label>{props.label}</Switch.Label>
        <Switch.HiddenInput />
      </Switch.Root>`
  },
  {
    id: "tabs",
    exportName: "Tabs",
    propsSnippet: `    defaultValue: figma.string("Default Tab"),`,
    exampleSnippet: `<Tabs.Root defaultValue={props.defaultValue}>
        <Tabs.List>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview">Overview content</Tabs.Content>
        <Tabs.Content value="settings">Settings content</Tabs.Content>
      </Tabs.Root>`
  },
  {
    id: "alert",
    exportName: "Alert",
    propsSnippet: `    tone: figma.enum("Tone", {
      Info: "info",
      Success: "success",
      Warning: "warning",
      Danger: "danger",
    }),
    title: figma.string("Title"),`,
    exampleSnippet: `<Alert.Root tone={props.tone}>
        <Alert.Title>{props.title}</Alert.Title>
      </Alert.Root>`
  }
]

function buildCodeConnectStub(def: CodeConnectComponentDef, packageName: string): string {
  return `import figma from "@figma/code-connect"
import { ${def.exportName} } from ${JSON.stringify(packageName)}

// Replace FIGMA_NODE_URL with the published Figma component URL after importing via story.to.design.
figma.connect(${def.exportName}, "https://www.figma.com/design/REPLACE_FILE_KEY?node-id=REPLACE_NODE_ID", {
  props: {
${def.propsSnippet}
  },
  example: (props) => (
    ${def.exampleSnippet}
  ),
})
`
}

export function buildFigmaDeliverableFiles(
  brandSpec: BrandSpec,
  packageName: string
): Map<string, string> {
  const files = new Map<string, string>()

  const dtcgJson = serializeDtcgJson(brandSpec, packageName)
  const variablesPayload = buildFigmaVariablesPayload(brandSpec, packageName)

  files.set("design/figma/tokens.dtcg.json", dtcgJson)
  files.set("design/figma/figma-variables.json", `${JSON.stringify(variablesPayload, null, 2)}\n`)

  files.set(
    "design/figma/figma.config.json",
    `${JSON.stringify(
      {
        codeConnect: {
          parser: "react",
          include: ["design/figma/code-connect/**/*.figma.tsx"],
          importPaths: {
            "src/*": packageName
          }
        }
      },
      null,
      2
    )}\n`
  )

  files.set(
    "design/figma/figma-drift.config.json",
    `${JSON.stringify(
      {
        schemaVersion: "1.0.0",
        packageName,
        dtcgTokensPath: "./tokens.dtcg.json",
        figmaVariablesPath: "./figma-variables.json",
        modes: ["Dark", "Light"],
        failOnDrift: true
      },
      null,
      2
    )}\n`
  )

  for (const def of CORE_CODE_CONNECT_COMPONENTS) {
    files.set(
      `design/figma/code-connect/${def.id}.figma.tsx`,
      buildCodeConnectStub(def, packageName)
    )
  }

  files.set(
    "design/figma/README.md",
    `# Figma Design System Deliverable (${packageName})

Because \`.fig\` is a proprietary Figma binary format, this bundle ships three real, importable Figma assets generated directly from your extracted \`BrandSpec\`:

1. **Variables & Tokens (\`figma-variables.json\` + \`tokens.dtcg.json\`):**
   - Import \`tokens.dtcg.json\` via Tokens Studio for Figma or sync \`figma-variables.json\` directly through \`forgekit-figma-mcp\` / Figma Variables REST API (contains Dark and Light modes, Radii, and Typography collections).
2. **Components via Storybook (\`story.to.design\`):**
   - Run \`npm run build-storybook\` in this workspace and point the **story.to.design** Figma plugin at \`storybook-static\` (or your hosted Storybook URL) to import all 85 branded components with Dark and Light variants in one pass.
3. **Code Connect & Drift Detection:**
   - Replace the placeholder Figma node URLs in \`design/figma/code-connect/*.figma.tsx\` and run \`npx figma connect publish\`.
   - Use \`design/figma/figma-drift.config.json\` with \`@effinrich/figma-drift\` in CI to catch token divergence.
`
  )

  return files
}
