import { ArrowUpRight, Github, MessageCircle } from "lucide-react"
import { css } from "styled-system/css"
import { Button, Card, Code, Status } from "../../../../shared/ui"
import { GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "../../consts"

interface DiscordCommunityCardProps {
  discordInviteUrl: string | null
}

const cardGrid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "4",
})

const headerRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
  flexWrap: "wrap",
})

const titleInline = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
})

const bodyCopy = css({
  margin: "0",
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.6",
})

const footerActions = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "2",
})

const iconAccent = css({ h: "4", w: "4", color: "accent.hover", flexShrink: 0 })
const iconSm = css({ h: "3.5", w: "3.5", flexShrink: 0 })

export function DiscordCommunityCard({ discordInviteUrl }: DiscordCommunityCardProps) {
  return (
    <div className={cardGrid}>
      <Card.Root variant="outline">
        <Card.Header>
          <div className={headerRow}>
            <div className={titleInline}>
              <MessageCircle className={iconAccent} aria-hidden="true" />
              <Card.Title>ForgeKit Discord</Card.Title>
            </div>
            {discordInviteUrl ? (
              <Status.Root tone="emerald">
                <Status.Dot>
                  <Status.Pulse />
                </Status.Dot>
                <Status.Label>Open</Status.Label>
              </Status.Root>
            ) : (
              <Status.Root tone="amber">
                <Status.Dot />
                <Status.Label>Opening Soon</Status.Label>
              </Status.Root>
            )}
          </div>
          <Card.Description>
            Real-time help for Ark UI v5, Panda CSS v2 recipes, Figma sync, and MCP workflows.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          {discordInviteUrl ? (
            <p className={bodyCopy}>
              Join channels for component proposals, custom semantic theme showcases, AI agent
              skills, and release previews.
            </p>
          ) : (
            <p className={bodyCopy}>
              The ForgeKit UI Discord server is being finalized. Maintainers can activate the live
              invite button at any time by setting <Code>VITE_DISCORD_INVITE_URL</Code> in the
              deployment environment.
            </p>
          )}
        </Card.Body>
        <Card.Footer>
          <div className={footerActions}>
            {discordInviteUrl ? (
              <Button asChild variant="solid" size="sm">
                <a href={discordInviteUrl} target="_blank" rel="noopener noreferrer">
                  <span>Join Discord Server</span>
                  <ArrowUpRight className={iconSm} aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm">
                <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer">
                  <span>Follow Launch on GitHub</span>
                  <ArrowUpRight className={iconSm} aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        </Card.Footer>
      </Card.Root>

      <Card.Root variant="outline">
        <Card.Header>
          <div className={headerRow}>
            <div className={titleInline}>
              <Github className={iconAccent} aria-hidden="true" />
              <Card.Title>GitHub Repository</Card.Title>
            </div>
            <Status.Root tone="emerald">
              <Status.Dot />
              <Status.Label>MIT Open Source</Status.Label>
            </Status.Root>
          </div>
          <Card.Description>
            Every suggestion on this board syncs directly with open issues in{" "}
            <Code>effinrich/forgekit-ui</Code>.
          </Card.Description>
        </Card.Header>
        <Card.Body>
          <p className={bodyCopy}>
            React with 👍 on any open issue to push it up the roadmap, open structured Component or
            Page Block proposals, or submit PRs with Chromium Storybook tests.
          </p>
        </Card.Body>
        <Card.Footer>
          <div className={footerActions}>
            <Button asChild variant="outline" size="sm">
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                <span>View on GitHub</span>
                <ArrowUpRight className={iconSm} aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href={`${GITHUB_ISSUES_URL}/new/choose`} target="_blank" rel="noopener noreferrer">
                <span>Issue Templates</span>
                <ArrowUpRight className={iconSm} aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Card.Footer>
      </Card.Root>
    </div>
  )
}
