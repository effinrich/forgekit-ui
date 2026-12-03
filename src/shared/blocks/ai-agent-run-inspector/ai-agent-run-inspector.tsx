import { useState } from "react"
import { Check, ChevronDown, ChevronRight, Copy, Play, Terminal } from "lucide-react"
import { css } from "styled-system/css"
import {
  Badge,
  Button,
  Card,
  Clipboard,
  Collapsible,
  JsonTreeView,
  Progress,
  Separator,
  Status,
  Tabs,
} from "forgekit-ui"

export type AgentStepStatus = "completed" | "flagged"

export interface AgentTraceStep {
  /** Unique step identifier. */
  id: string
  /** Zero-padded display index (e.g. "01"). */
  order: string
  /** Invoked MCP or function tool name. */
  toolName: string
  /** Originating MCP server or service name. */
  server: string
  /** Execution status for filtering and tone styling. */
  status: AgentStepStatus
  /** Step latency in milliseconds. */
  durationMs: number
  /** Context tokens consumed by this step. */
  tokensUsed: number
  /** Human-readable step summary. */
  summary: string
  /** Structured input arguments inspected in JsonTreeView. */
  input: Record<string, unknown>
  /** Structured tool response inspected in JsonTreeView. */
  output: Record<string, unknown>
}

export interface AiAgentRunInspectorProps {
  /** Inspector header heading. @default "Agent Run Inspector" */
  title?: string
  /** Base run identifier prefix. @default "run_9f4c2a" */
  runId?: string
  /** Model identifier shown in run metadata. @default "claude-sonnet-4" */
  model?: string
  /** Context window token budget limit used for the progress meter. @default 32000 */
  contextBudgetLimit?: number
  /** Ordered agent execution steps to inspect. */
  initialSteps?: readonly AgentTraceStep[]
  /** Callback fired when the Replay button is clicked. */
  onReplay?: (revision: number) => void
}

const DEFAULT_STEPS: readonly AgentTraceStep[] = [
  {
    id: "step-1",
    order: "01",
    toolName: "list_components",
    server: "forgekit-ui",
    status: "completed",
    durationMs: 38,
    tokensUsed: 1840,
    summary: "Resolved overlay primitives for the billing confirmation flow.",
    input: {
      category: "overlays",
      recipeType: "sva",
    },
    output: {
      total: 15,
      selected: ["alert-dialog", "dialog", "toast"],
    },
  },
  {
    id: "step-2",
    order: "02",
    toolName: "get_component",
    server: "forgekit-ui",
    status: "completed",
    durationMs: 64,
    tokensUsed: 3420,
    summary: "Loaded AlertDialog and Separator compound slot recipes + variant unions.",
    input: {
      id: "alert-dialog",
      includeVariants: true,
    },
    output: {
      recipeType: "sva",
      parts: [
        "Root",
        "Trigger",
        "Backdrop",
        "Positioner",
        "Content",
        "Title",
        "Description",
        "Footer",
      ],
      zeroInlineStyles: true,
    },
  },
  {
    id: "step-3",
    order: "03",
    toolName: "validate_snippet",
    server: "forgekit-ui",
    status: "flagged",
    durationMs: 29,
    tokensUsed: 4120,
    summary: "Caught bare <Separator /> anatomy and inline style prop in draft 1.",
    input: {
      targetFile: "DeleteWorkspaceModal.tsx",
      strictTokens: true,
    },
    output: {
      valid: false,
      errorCount: 2,
      issues: [
        'Forbid inline style={{ marginTop: 12 }} — use Panda css({ mt: "3" }).',
        "Separator is compound: use <Separator.Root><Separator.Line /></Separator.Root>.",
      ],
    },
  },
  {
    id: "step-4",
    order: "04",
    toolName: "validate_snippet",
    server: "forgekit-ui",
    status: "completed",
    durationMs: 24,
    tokensUsed: 3100,
    summary: "Verified patched TSX snippet passes all semantic token and anatomy checks.",
    input: {
      targetFile: "DeleteWorkspaceModal.tsx",
      strictTokens: true,
      revision: 2,
    },
    output: {
      valid: true,
      errorCount: 0,
      warningCount: 0,
      verifiedImports: ["AlertDialog", "Button", "Separator"],
    },
  },
]

const shellRoot = css({
  containerType: "inline-size",
  width: "100%",
})

const inspectorCard = css({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  overflow: "hidden",
})

const headerBar = css({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "3",
  flexWrap: "wrap",
  px: "4",
  py: "3.5",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.panel",
})

const headerTitleCol = css({
  display: "flex",
  flexDirection: "column",
  gap: "1",
  minW: "0",
})

const titleRow = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  flexWrap: "wrap",
})

const runTitle = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0",
})

const monoMeta = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums",
})

const headerActions = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  flexWrap: "wrap",
})

const budgetSection = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  px: "4",
  py: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.canvas",
})

const budgetTopRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  flexWrap: "wrap",
})

const bodySection = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  p: "4",
  bg: "bg.canvas",
})

const tabsContentClean = css({
  p: "0",
  bg: "transparent",
  borderWidth: "0",
})

const stepList = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
})

const triggerLeft = css({
  display: "flex",
  alignItems: "center",
  gap: "2.5",
  minW: "0",
  flexWrap: "wrap",
})

const triggerRight = css({
  display: "flex",
  alignItems: "center",
  gap: "2.5",
  flexShrink: 0,
  "@container (max-width: 520px)": {
    gap: "1.5",
  },
})

const stepOrder = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.subtle",
  fontVariantNumeric: "tabular-nums",
})

const toolNameCode = css({
  fontFamily: "mono",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
})

const stepDetailStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "3",
  pt: "1",
})

const stepSummary = css({
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.55",
  margin: "0",
})

const payloadGrid = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "3",
  "@container (max-width: 560px)": {
    gridTemplateColumns: "1fr",
  },
})

const payloadPanel = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
  minW: "0",
})

const payloadLabel = css({
  fontFamily: "mono",
  fontSize: "2xs",
  fontWeight: "600",
  color: "fg.muted",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
})

const compactCopyTrigger = css({
  h: "8",
  px: "2.5",
  fontSize: "xs",
})

const iconXs = css({ h: "3.5", w: "3.5", flexShrink: 0 })
const iconTree = css({ h: "3", w: "3" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover", flexShrink: 0 })

export function AiAgentRunInspector({
  title = "Agent Run Inspector",
  runId = "run_9f4c2a",
  model = "claude-sonnet-4",
  contextBudgetLimit = 32_000,
  initialSteps = DEFAULT_STEPS,
  onReplay,
}: AiAgentRunInspectorProps = {}) {
  const [filter, setFilter] = useState<"all" | AgentStepStatus>("all")
  const [runRevision, setRunRevision] = useState(1)
  const [steps, setSteps] = useState<AgentTraceStep[]>(() => [...initialSteps])

  const totalTokens = steps.reduce((sum, step) => sum + step.tokensUsed, 0)
  const totalDurationMs = steps.reduce((sum, step) => sum + step.durationMs, 0)
  const flaggedCount = steps.filter((step) => step.status === "flagged").length
  const completedCount = steps.filter((step) => step.status === "completed").length
  const budgetPct = Math.min(100, Math.round((totalTokens / Math.max(1, contextBudgetLimit)) * 100))

  const visibleSteps = filter === "all" ? steps : steps.filter((step) => step.status === filter)

  const tracePayload = JSON.stringify(
    {
      runId: `${runId}_r${runRevision}`,
      model,
      totalDurationMs,
      totalTokens,
      steps,
    },
    null,
    2,
  )

  function handleVerifyReplay() {
    const nextRevision = runRevision + 1
    setRunRevision(nextRevision)
    onReplay?.(nextRevision)
    setSteps((prev) =>
      prev.map((step) =>
        step.id === "step-3"
          ? {
              ...step,
              status: step.status === "flagged" ? "completed" : "flagged",
              summary:
                step.status === "flagged"
                  ? "Replayed after auto-fix: 0 inline styles, 0 anatomy errors."
                  : "Caught bare <Separator /> anatomy and inline style prop in draft 1.",
              output:
                step.status === "flagged"
                  ? { valid: true, errorCount: 0, replayedRevision: nextRevision }
                  : (initialSteps[2]?.output ?? step.output),
            }
          : step,
      ),
    )
  }

  return (
    <div className={shellRoot}>
      <Card.Root variant="outline" className={inspectorCard}>
        <div className={headerBar}>
          <div className={headerTitleCol}>
            <div className={titleRow}>
              <Terminal className={iconAccent} aria-hidden="true" />
              <h3 className={runTitle}>{title}</h3>
              <Badge tone="neutral">
                {runId}_r{runRevision}
              </Badge>
              <Status.Root tone={flaggedCount > 0 ? "amber" : "emerald"} size="sm">
                <Status.Dot />
                <Status.Label>
                  {flaggedCount > 0 ? `${flaggedCount} auto-repaired` : "All checks clean"}
                </Status.Label>
              </Status.Root>
            </div>
            <span className={monoMeta}>
              {model} · {steps.length} MCP tool calls · {totalDurationMs}ms total ·{" "}
              {totalTokens.toLocaleString()} tokens
            </span>
          </div>

          <div className={headerActions}>
            <Clipboard.Root value={tracePayload}>
              <Clipboard.Trigger className={compactCopyTrigger} aria-label="Copy agent trace JSON">
                <Clipboard.Indicator
                  copied={
                    <>
                      <Check className={iconAccent} aria-hidden="true" />
                      <span>Trace Copied</span>
                    </>
                  }
                >
                  <Copy className={iconXs} aria-hidden="true" />
                  <span>Copy JSON</span>
                </Clipboard.Indicator>
              </Clipboard.Trigger>
            </Clipboard.Root>

            <Button variant="solid" size="sm" onClick={handleVerifyReplay}>
              <Play className={iconXs} aria-hidden="true" />
              <span>{flaggedCount > 0 ? "Replay Verified Run" : "Simulate Drift"}</span>
            </Button>
          </div>
        </div>

        <div className={budgetSection}>
          <Progress.Root
            value={budgetPct}
            tone={budgetPct > 80 ? "warning" : "accent"}
            aria-label="Context token budget utilization"
          >
            <div className={budgetTopRow}>
              <Progress.Label>Context Token Budget</Progress.Label>
              <span className={monoMeta}>
                {totalTokens.toLocaleString()} / {contextBudgetLimit.toLocaleString()} tokens (
                {budgetPct}%)
              </span>
            </div>
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </div>

        <div className={bodySection}>
          <Tabs.Root
            value={filter}
            onValueChange={(details) => {
              const next = details.value
              if (next === "all" || next === "completed" || next === "flagged") {
                setFilter(next)
              }
            }}
          >
            <Tabs.List aria-label="Filter agent steps by status">
              <Tabs.Trigger value="all">All Steps ({steps.length})</Tabs.Trigger>
              <Tabs.Trigger value="completed">Passed ({completedCount})</Tabs.Trigger>
              <Tabs.Trigger value="flagged">Flagged ({flaggedCount})</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value={filter} className={tabsContentClean}>
              <div className={stepList}>
                {visibleSteps.map((step) => (
                  <Collapsible.Root
                    key={step.id}
                    defaultOpen={step.id === "step-3" || step.id === "step-1"}
                  >
                    <Collapsible.Trigger>
                      <span className={triggerLeft}>
                        <span className={stepOrder}>{step.order}</span>
                        <span className={toolNameCode}>{step.toolName}</span>
                        <Badge tone="neutral">{step.server}</Badge>
                      </span>

                      <span className={triggerRight}>
                        <span className={monoMeta}>
                          {step.durationMs}ms · {step.tokensUsed.toLocaleString()} tok
                        </span>
                        <Status.Root
                          tone={step.status === "flagged" ? "amber" : "emerald"}
                          size="sm"
                        >
                          <Status.Dot />
                          <Status.Label>
                            {step.status === "flagged" ? "Flagged" : "Passed"}
                          </Status.Label>
                        </Status.Root>
                        <Collapsible.Indicator>
                          <ChevronDown className={iconXs} aria-hidden="true" />
                        </Collapsible.Indicator>
                      </span>
                    </Collapsible.Trigger>

                    <Collapsible.Content>
                      <div className={stepDetailStack}>
                        <p className={stepSummary}>{step.summary}</p>
                        <Separator.Root>
                          <Separator.Line />
                        </Separator.Root>
                        <div className={payloadGrid}>
                          <div className={payloadPanel}>
                            <span className={payloadLabel}>Tool Input</span>
                            <JsonTreeView.Root data={step.input} defaultExpandedDepth={2}>
                              <JsonTreeView.Tree
                                arrow={<ChevronRight className={iconTree} aria-hidden="true" />}
                              />
                            </JsonTreeView.Root>
                          </div>
                          <div className={payloadPanel}>
                            <span className={payloadLabel}>Tool Output</span>
                            <JsonTreeView.Root data={step.output} defaultExpandedDepth={2}>
                              <JsonTreeView.Tree
                                arrow={<ChevronRight className={iconTree} aria-hidden="true" />}
                              />
                            </JsonTreeView.Root>
                          </div>
                        </div>
                      </div>
                    </Collapsible.Content>
                  </Collapsible.Root>
                ))}
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </Card.Root>
    </div>
  )
}
