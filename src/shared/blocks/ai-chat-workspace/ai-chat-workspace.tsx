import { type KeyboardEvent, useMemo, useRef, useState } from "react"
import {
  Check,
  ChevronDown,
  Copy,
  CornerDownLeft,
  RotateCcw,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp
} from "lucide-react"
import { css } from "styled-system/css"
import {
  Avatar,
  Badge,
  Button,
  Card,
  Clipboard,
  Collapsible,
  HoverCard,
  Select,
  Separator,
  Status,
  Textarea,
  createSelectCollection
} from "forgekit-ui"

export interface CitationSource {
  /** Unique citation identifier. */
  id: string
  /** Inline citation badge label (e.g. "[1]"). */
  label: string
  /** Source document title. */
  title: string
  /** Repository file path or URL. */
  path: string
  /** Short quoted excerpt displayed in the hover card. */
  excerpt: string
}

export interface ChatMessage {
  /** Unique message identifier. */
  id: string
  /** Message speaker role. */
  role: "user" | "assistant"
  /** Display name for the message author. */
  author: string
  /** Fallback avatar initials. */
  initials: string
  /** Main message body text. */
  content: string
  /** Model identifier for assistant turns. */
  model?: string
  /** Output token count for assistant turns. */
  tokens?: number
  /** Formatted latency readout (e.g. "0.8s"). */
  latencySec?: string
  /** Optional expandable reasoning trace steps. */
  reasoning?: readonly string[]
  /** Optional interactive citation sources. */
  citations?: readonly CitationSource[]
  /** User thumbs-up/down feedback state. */
  feedback?: "up" | "down" | null
}

export interface AiModelOption {
  /** Display label for the model selector. */
  label: string
  /** Model identifier value. */
  value: string
}

export interface AiChatWorkspaceProps {
  /** Top bar heading. @default "AI Design System Copilot" */
  title?: string
  /** Selectable model options rendered in the header dropdown. */
  models?: readonly AiModelOption[]
  /** Initial selected model value. @default "gemini-2.5-pro" */
  defaultModel?: string
  /** Initial conversation turns. */
  initialMessages?: readonly ChatMessage[]
  /** Quick-insert starter prompt chips above the composer. */
  starterPrompts?: readonly string[]
  /** Composer textarea placeholder text. */
  placeholder?: string
  /** Author name assigned to submitted user turns. @default "Rich" */
  userAuthor?: string
  /** Avatar initials assigned to submitted user turns. @default "RT" */
  userInitials?: string
  /** Optional async/sync handler returning an assistant ChatMessage for submitted prompts. */
  onSendMessage?: (
    prompt: string,
    model: string
  ) => Promise<ChatMessage | void> | ChatMessage | void
  /** Callback fired when thumbs-up or thumbs-down feedback toggles on a message. */
  onFeedback?: (messageId: string, feedback: "up" | "down" | null) => void
  /** Callback fired when the Reset button is clicked. */
  onReset?: () => void
}

const DEFAULT_MODELS: readonly AiModelOption[] = [
  { label: "Gemini 2.5 Pro", value: "gemini-2.5-pro" },
  { label: "Claude Sonnet 4", value: "claude-sonnet-4" },
  { label: "GPT-4.1", value: "gpt-4.1" }
]

const DEFAULT_STARTER_PROMPTS: readonly string[] = [
  "Audit Dialog anatomy for zero-inline-style compliance",
  "Map semantic tokens for an Alabaster Light alert card",
  "Generate an accessible SearchSelect filter bar"
]

const DEFAULT_MESSAGES: readonly ChatMessage[] = [
  {
    id: "msg-1",
    role: "user",
    author: "Rich",
    initials: "RT",
    content:
      "Build a compact release status card in ForgeKit UI using semantic tokens and compound anatomy without any inline styles."
  },
  {
    id: "msg-2",
    role: "assistant",
    author: "ForgeKit Copilot",
    initials: "FK",
    model: "gemini-2.5-pro",
    tokens: 148,
    latencySec: "0.8s",
    reasoning: [
      "Queried forgekit://registry for Card, Status, Separator, and Button slot contracts.",
      "Verified Separator requires compound <Separator.Root><Separator.Line /></Separator.Root>.",
      "Ran validate_snippet: 0 inline styles, 0 hardcoded hex values, 100% semantic tokens."
    ],
    content:
      'Use Card.Root with variant="outline", pair Status.Root (tone="emerald") with an explicit text label, and separate header metadata using Separator.Root and Separator.Line. All surfaces resolve automatically across Obsidian Dark and Alabaster Light via bg.panel and border.default.',
    citations: [
      {
        id: "1",
        label: "[1]",
        title: "Card Slot Recipe",
        path: "src/shared/ui/card/card.tsx",
        excerpt:
          "Slots: Root, Header, Title, Description, Body, Footer · variants: outline | elevated | subtle."
      },
      {
        id: "2",
        label: "[2]",
        title: "Semantic Token Contract",
        path: "src/preset/tokens-metadata.ts",
        excerpt:
          "Use bg.panel, fg.strong, border.default, and accent.default instead of raw hex literals."
      }
    ],
    feedback: null
  }
]

const shellRoot = css({
  containerType: "inline-size",
  width: "100%"
})

const workspaceCard = css({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  overflow: "hidden"
})

const topBar = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  flexWrap: "wrap",
  px: "4",
  py: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.panel"
})

const topBarTitleGroup = css({
  display: "flex",
  flexDirection: "column",
  gap: "0.5",
  minW: "0"
})

const topBarHeading = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0"
})

const topBarMeta = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const topBarControls = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  flexWrap: "wrap",
  "@container (max-width: 540px)": {
    width: "100%",
    justifyContent: "space-between"
  }
})

const modelSelectWrap = css({
  w: "44",
  "@container (max-width: 540px)": {
    flex: "1",
    minW: "36"
  }
})

const threadScroll = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "4",
  bg: "bg.canvas",
  maxH: "26rem",
  overflowY: "auto"
})

const messageRow = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "3",
  minW: "0"
})

const messageColumn = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  flex: "1",
  minW: "0"
})

const messageHeader = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  flexWrap: "wrap"
})

const authorName = css({
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong"
})

const metaMono = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums"
})

const userBubble = css({
  px: "3.5",
  py: "2.5",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.subtle",
  fontSize: "sm",
  color: "fg.strong",
  lineHeight: "1.6"
})

const assistantBody = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  px: "3.5",
  py: "3",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel"
})

const assistantText = css({
  fontSize: "sm",
  color: "fg.default",
  lineHeight: "1.65",
  margin: "0"
})

const reasoningList = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5",
  margin: "0",
  pl: "4",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  lineHeight: "1.55"
})

const reasoningTitle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2"
})

const citationsRow = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "2"
})

const citationsLabel = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.subtle",
  textTransform: "uppercase",
  letterSpacing: "0.06em"
})

const citationTrigger = css({
  fontFamily: "mono",
  fontSize: "2xs",
  px: "1.5",
  py: "0.5",
  borderRadius: "xs",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.subtle",
  color: "accent.hover",
  textDecoration: "none"
})

const citationCardStack = css({
  display: "flex",
  flexDirection: "column",
  gap: "1.5"
})

const citationTitle = css({
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
  margin: "0"
})

const citationPath = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "accent.hover",
  wordBreak: "break-all"
})

const citationExcerpt = css({
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.5",
  margin: "0"
})

const messageActions = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  flexWrap: "wrap",
  pt: "1"
})

const actionButtons = css({
  display: "flex",
  alignItems: "center",
  gap: "1.5"
})

const compactCopyTrigger = css({
  h: "7",
  px: "2",
  fontSize: "2xs"
})

const composerFooter = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  p: "4",
  borderTopWidth: "1px",
  borderTopStyle: "solid",
  borderTopColor: "border.default",
  bg: "bg.panel"
})

const startersRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "1.5"
})

const composerControls = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  flexWrap: "wrap"
})

const composerTextarea = css({
  minH: "16"
})

const iconXs = css({ h: "3.5", w: "3.5", flexShrink: 0 })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover", flexShrink: 0 })
const activeFeedback = css({ color: "accent.hover", borderColor: "accent.default" })

function buildAssistantReply(prompt: string, model: string, replyId: string): ChatMessage {
  const lower = prompt.toLowerCase()
  const isTokenQuery =
    lower.includes("token") || lower.includes("alabaster") || lower.includes("light")
  const isSearchQuery =
    lower.includes("search") || lower.includes("filter") || lower.includes("select")

  if (isTokenQuery) {
    return {
      id: replyId,
      role: "assistant",
      author: "ForgeKit Copilot",
      initials: "FK",
      model,
      tokens: 132,
      latencySec: "0.6s",
      reasoning: [
        "Loaded semantic color tokens via get_tokens MCP tool.",
        "Verified WCAG AA contrast for Alabaster Light (bg.panel #FFFFFF vs fg.strong #090C10).",
        "Validated snippet with validate_snippet: 0 errors."
      ],
      content:
        'Bind alert surfaces to bg.panel with border.default and semantic status.amber.fg / status.crimson.fg accents. Because ForgeKit swaps CSS custom properties under data-theme="light", zero dark-mode overrides are required.',
      citations: [
        {
          id: "1",
          label: "[1]",
          title: "Alabaster Light Semantic Tokens",
          path: "src/preset/tokens-metadata.ts",
          excerpt:
            "bg.panel resolves to #11161D in Obsidian Dark and #FFFFFF in Alabaster High-Contrast Light."
        }
      ],
      feedback: null
    }
  }

  if (isSearchQuery) {
    return {
      id: replyId,
      role: "assistant",
      author: "ForgeKit Copilot",
      initials: "FK",
      model,
      tokens: 164,
      latencySec: "0.7s",
      reasoning: [
        'Fetched SearchSelect anatomy via get_component("search-select").',
        "Confirmed createListCollection keyboard navigation and clear trigger slots.",
        "Verified zero inline styles and valid forgekit-ui imports."
      ],
      content:
        "Compose SearchSelect.Root with a createListCollection source, wrap SearchSelect.Input and SearchSelect.Trigger inside SearchSelect.Control, and render options inside SearchSelect.Positioner > SearchSelect.Content for full ARIA combobox semantics.",
      citations: [
        {
          id: "1",
          label: "[1]",
          title: "SearchSelect Recipe",
          path: "src/shared/ui/search-select/search-select.tsx",
          excerpt: "Combines Ark UI Combobox state machine with Panda CSS sva slot tokens."
        }
      ],
      feedback: null
    }
  }

  return {
    id: replyId,
    role: "assistant",
    author: "ForgeKit Copilot",
    initials: "FK",
    model,
    tokens: 156,
    latencySec: "0.7s",
    reasoning: [
      `Checked registry.json anatomy and variant unions for "${prompt.slice(0, 48)}".`,
      "Confirmed Dialog.Root -> Backdrop -> Positioner -> Content -> CloseTrigger hierarchy.",
      "Ran validate_snippet: passed with 0 errors and 0 warnings."
    ],
    content:
      "Checked against ForgeKit registry.json: compose Dialog.Root with Dialog.Trigger, Dialog.Backdrop, Dialog.Positioner, and Dialog.Content, and move all layout rules into Panda css() declarations so NoInlineStyle<P> and Oxlint stay green.",
    citations: [
      {
        id: "1",
        label: "[1]",
        title: "Dialog Anatomy Contract",
        path: "src/shared/ui/dialog/dialog.tsx",
        excerpt: "Slots: backdrop, positioner, content, title, description, closeTrigger."
      },
      {
        id: "2",
        label: "[2]",
        title: "Zero-Inline-Style Rule",
        path: "src/shared/ui/no-inline-style.ts",
        excerpt: "Strips style from every exported component prop type at compile time."
      }
    ],
    feedback: null
  }
}

export function AiChatWorkspace({
  title = "AI Design System Copilot",
  models = DEFAULT_MODELS,
  defaultModel = "gemini-2.5-pro",
  initialMessages = DEFAULT_MESSAGES,
  starterPrompts = DEFAULT_STARTER_PROMPTS,
  placeholder = "Ask about component anatomy, semantic tokens, or zero-inline-style recipes...",
  userAuthor = "Rich",
  userInitials = "RT",
  onSendMessage,
  onFeedback,
  onReset
}: AiChatWorkspaceProps = {}) {
  const [selectedModel, setSelectedModel] = useState<string[]>([defaultModel])
  const [messages, setMessages] = useState<ChatMessage[]>(() => [...initialMessages])
  const [draft, setDraft] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const turnCounterRef = useRef(initialMessages.length)
  const usedMessageIdsRef = useRef(new Set(initialMessages.map((message) => message.id)))

  const modelCollection = useMemo(() => createSelectCollection({ items: [...models] }), [models])

  const activeModel = selectedModel[0] ?? defaultModel
  const totalTokens = messages.reduce((sum, item) => sum + (item.tokens ?? 0), 0)

  function cancelPendingTimer() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  function allocateMessageId(prefix: "turn-user" | "turn-msg") {
    let id: string
    do {
      turnCounterRef.current += 1
      id = `${prefix}-${turnCounterRef.current}`
    } while (usedMessageIdsRef.current.has(id))
    usedMessageIdsRef.current.add(id)
    return id
  }

  function submitPrompt(rawText: string) {
    const trimmed = rawText.trim()
    if (!trimmed || isGenerating) return

    const userTurn: ChatMessage = {
      id: allocateMessageId("turn-user"),
      role: "user",
      author: userAuthor,
      initials: userInitials,
      content: trimmed
    }

    setMessages((prev) => [...prev, userTurn])
    setDraft("")
    setIsGenerating(true)

    if (onSendMessage) {
      void Promise.resolve(onSendMessage(trimmed, activeModel))
        .then((reply) => {
          if (reply) {
            usedMessageIdsRef.current.add(reply.id)
            setMessages((prev) => [...prev, reply])
          }
        })
        .finally(() => {
          setIsGenerating(false)
        })
      return
    }

    cancelPendingTimer()
    timerRef.current = setTimeout(() => {
      const reply = buildAssistantReply(trimmed, activeModel, allocateMessageId("turn-msg"))
      setMessages((prev) => [...prev, reply])
      setIsGenerating(false)
      timerRef.current = null
    }, 320)
  }

  function handleStop() {
    cancelPendingTimer()
    setIsGenerating(false)
  }

  function handleReset() {
    cancelPendingTimer()
    setIsGenerating(false)
    initialMessages.forEach((message) => usedMessageIdsRef.current.add(message.id))
    setMessages([...initialMessages])
    setDraft("")
    onReset?.()
  }

  function handleFeedback(messageId: string, next: "up" | "down") {
    let resolved: "up" | "down" | null = next
    setMessages((prev) =>
      prev.map((item) => {
        if (item.id !== messageId) return item
        resolved = item.feedback === next ? null : next
        return { ...item, feedback: resolved }
      })
    )
    onFeedback?.(messageId, resolved)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      submitPrompt(draft)
    }
  }

  return (
    <div className={shellRoot}>
      <Card.Root variant="outline" className={workspaceCard}>
        <div className={topBar}>
          <div className={topBarTitleGroup}>
            <h3 className={topBarHeading}>{title}</h3>
            <span className={topBarMeta}>
              {messages.length} turns · {totalTokens} output tokens · MCP grounded
            </span>
          </div>

          <div className={topBarControls}>
            <div className={modelSelectWrap}>
              <Select.Root
                collection={modelCollection}
                size="sm"
                value={selectedModel}
                onValueChange={(details) => setSelectedModel(details.value)}
              >
                <Select.Control>
                  <Select.Trigger aria-label="Select AI model">
                    <Select.ValueText placeholder="Choose model" />
                    <Select.Indicator>
                      <ChevronDown className={iconXs} aria-hidden="true" />
                    </Select.Indicator>
                  </Select.Trigger>
                </Select.Control>
                <Select.Positioner>
                  <Select.Content>
                    {models.map((item) => (
                      <Select.Item key={item.value} item={item}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                        <Select.ItemIndicator>
                          <Check className={iconXs} aria-hidden="true" />
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Positioner>
                <Select.HiddenSelect />
              </Select.Root>
            </div>

            <Button variant="ghost" size="sm" onClick={handleReset} aria-label="Reset conversation">
              <RotateCcw className={iconXs} aria-hidden="true" />
              <span>Reset</span>
            </Button>
          </div>
        </div>

        <div className={threadScroll} role="log" aria-label="AI conversation thread">
          {messages.map((message) => (
            <div key={message.id} className={messageRow}>
              <Avatar.Root size="sm">
                <Avatar.Fallback>{message.initials}</Avatar.Fallback>
              </Avatar.Root>

              <div className={messageColumn}>
                <div className={messageHeader}>
                  <span className={authorName}>{message.author}</span>
                  {message.model && (
                    <span className={metaMono}>
                      {message.model} · {message.tokens} tokens · {message.latencySec}
                    </span>
                  )}
                </div>

                {message.role === "user" ? (
                  <div className={userBubble}>{message.content}</div>
                ) : (
                  <div className={assistantBody}>
                    {message.reasoning && message.reasoning.length > 0 && (
                      <Collapsible.Root>
                        <Collapsible.Trigger>
                          <span className={reasoningTitle}>
                            <Sparkles className={iconAccent} aria-hidden="true" />
                            <span>
                              Reasoning trace ({message.reasoning.length} checks ·{" "}
                              {message.latencySec})
                            </span>
                          </span>
                          <Collapsible.Indicator>
                            <ChevronDown className={iconXs} aria-hidden="true" />
                          </Collapsible.Indicator>
                        </Collapsible.Trigger>
                        <Collapsible.Content>
                          <ol className={reasoningList}>
                            {message.reasoning.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </Collapsible.Content>
                      </Collapsible.Root>
                    )}

                    <p className={assistantText}>{message.content}</p>

                    {message.citations && message.citations.length > 0 && (
                      <div className={citationsRow}>
                        <span className={citationsLabel}>Sources</span>
                        {message.citations.map((citation) => (
                          <HoverCard.Root key={citation.id} openDelay={120} closeDelay={100}>
                            <HoverCard.Trigger asChild>
                              <button type="button" className={citationTrigger}>
                                {citation.label} {citation.title}
                              </button>
                            </HoverCard.Trigger>
                            <HoverCard.Positioner>
                              <HoverCard.Content>
                                <div className={citationCardStack}>
                                  <p className={citationTitle}>{citation.title}</p>
                                  <span className={citationPath}>{citation.path}</span>
                                  <p className={citationExcerpt}>{citation.excerpt}</p>
                                </div>
                              </HoverCard.Content>
                            </HoverCard.Positioner>
                          </HoverCard.Root>
                        ))}
                      </div>
                    )}

                    <Separator.Root>
                      <Separator.Line />
                    </Separator.Root>

                    <div className={messageActions}>
                      <div className={actionButtons}>
                        <Clipboard.Root value={message.content}>
                          <Clipboard.Trigger
                            className={compactCopyTrigger}
                            aria-label="Copy assistant response"
                          >
                            <Clipboard.Indicator
                              copied={
                                <>
                                  <Check className={iconAccent} aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              }
                            >
                              <Copy className={iconXs} aria-hidden="true" />
                              <span>Copy</span>
                            </Clipboard.Indicator>
                          </Clipboard.Trigger>
                        </Clipboard.Root>

                        <Button
                          variant="outline"
                          size="sm"
                          aria-label="Mark response helpful"
                          aria-pressed={message.feedback === "up"}
                          className={message.feedback === "up" ? activeFeedback : undefined}
                          onClick={() => handleFeedback(message.id, "up")}
                        >
                          <ThumbsUp className={iconXs} aria-hidden="true" />
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          aria-label="Mark response unhelpful"
                          aria-pressed={message.feedback === "down"}
                          className={message.feedback === "down" ? activeFeedback : undefined}
                          onClick={() => handleFeedback(message.id, "down")}
                        >
                          <ThumbsDown className={iconXs} aria-hidden="true" />
                        </Button>
                      </div>

                      <Badge tone="emerald">validate_snippet: pass</Badge>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isGenerating && (
            <div className={messageRow}>
              <Avatar.Root size="sm">
                <Avatar.Fallback>FK</Avatar.Fallback>
              </Avatar.Root>
              <div className={assistantBody}>
                <Status.Root tone="emerald" size="sm">
                  <Status.Dot>
                    <Status.Pulse />
                  </Status.Dot>
                  <Status.Label>
                    Querying forgekit://registry &amp; validating recipe...
                  </Status.Label>
                </Status.Root>
              </div>
            </div>
          )}
        </div>

        <div className={composerFooter}>
          {starterPrompts.length > 0 && (
            <div className={startersRow} aria-label="Prompt starters">
              {starterPrompts.map((prompt) => (
                <Button
                  key={prompt}
                  variant="outline"
                  size="sm"
                  disabled={isGenerating}
                  onClick={() => submitPrompt(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          )}

          <Textarea
            size="sm"
            resizeMode="none"
            className={composerTextarea}
            aria-label="Ask ForgeKit Copilot"
            placeholder={placeholder}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
          />

          <div className={composerControls}>
            <span className={metaMono}>Enter to send · Shift+Enter for newline</span>
            {isGenerating ? (
              <Button variant="outline" size="sm" onClick={handleStop}>
                <Square className={iconXs} aria-hidden="true" />
                <span>Stop</span>
              </Button>
            ) : (
              <Button
                variant="solid"
                size="sm"
                disabled={draft.trim().length === 0}
                onClick={() => submitPrompt(draft)}
              >
                <CornerDownLeft className={iconXs} aria-hidden="true" />
                <span>Send Prompt</span>
              </Button>
            )}
          </div>
        </div>
      </Card.Root>
    </div>
  )
}
