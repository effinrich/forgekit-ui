import { Check } from "lucide-react"
import { css } from "styled-system/css"
import { Button, Card } from "../../../../shared/ui"
import { ADOPT_TIERS } from "../../consts"

const sectionStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  scrollMarginTop: "20"
})

const sectionTitleStyles = css({
  fontFamily: "display",
  fontSize: "xl",
  fontWeight: "600",
  color: "fg.strong",
  letterSpacing: "-0.02em"
})

const sectionDescStyles = css({
  fontSize: "sm",
  color: "fg.muted",
  mt: "1",
  maxWidth: "62ch"
})

const gridStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "repeat(3, minmax(0, 1fr))" },
  gap: "4"
})

const priceRowStyles = css({
  display: "flex",
  alignItems: "baseline",
  gap: "2",
  mb: "2"
})

const priceValueStyles = css({
  fontFamily: "display",
  fontSize: "2xl",
  fontWeight: "700",
  color: "fg.strong",
  fontVariantNumeric: "tabular-nums"
})

const cadenceStyles = css({
  fontSize: "xs",
  color: "fg.muted"
})

const summaryStyles = css({
  fontSize: "xs",
  color: "fg.muted",
  lineHeight: "1.6",
  mb: "4"
})

const listStyles = css({
  listStyle: "none",
  m: "0",
  p: "0",
  display: "flex",
  flexDirection: "column",
  gap: "2",
  fontSize: "xs",
  color: "fg.default"
})

const listItemStyles = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "2",
  lineHeight: "1.5"
})

const checkIconStyles = css({
  w: "3.5",
  h: "3.5",
  color: "accent.hover",
  flexShrink: 0,
  mt: "0.5"
})

interface TierComparisonPanelProps {
  onOpenThemeBuilder: () => void
  onStartCheckout: (tier: "pro-export" | "team-migration") => void
  isStartingCheckout: boolean
}

export function TierComparisonPanel({
  onOpenThemeBuilder,
  onStartCheckout,
  isStartingCheckout
}: TierComparisonPanelProps) {
  return (
    <section id="adopt-tiers" className={sectionStyles} aria-labelledby="adopt-tiers-heading">
      <div>
        <h2 id="adopt-tiers-heading" className={sectionTitleStyles}>
          Free vs. Pro Branded Export & Migration
        </h2>
        <p className={sectionDescStyles}>
          Brand extraction, contrast auditing, and Theme Builder previews are always free. Upgrade
          only when you want a packaged branded kit ZIP or automated repository migration PRs.
        </p>
      </div>

      <div className={gridStyles}>
        {ADOPT_TIERS.map((tier) => (
          <Card
            key={tier.id}
            title={tier.name}
            variant={tier.highlighted ? "elevated" : "outline"}
            footer={
              <Button
                variant={tier.highlighted ? "solid" : "outline"}
                size="sm"
                disabled={tier.id !== "free" && isStartingCheckout}
                onClick={() => {
                  if (tier.id === "free") {
                    onOpenThemeBuilder()
                    return
                  }
                  onStartCheckout(tier.id)
                }}
              >
                {tier.ctaLabel}
              </Button>
            }
          >
            <div className={priceRowStyles}>
              <span className={priceValueStyles}>{tier.priceLabel}</span>
              <span className={cadenceStyles}>{tier.cadence}</span>
            </div>
            <p className={summaryStyles}>{tier.summary}</p>
            <ul className={listStyles}>
              {tier.deliverables.map((item) => (
                <li key={item} className={listItemStyles}>
                  <Check className={checkIconStyles} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}
