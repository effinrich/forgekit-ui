import { useState } from "react"
import { Check, CheckCircle2 } from "lucide-react"
import { css } from "styled-system/css"
import { Alert, Badge, Button, Card, SegmentGroup, Separator } from "forgekit-ui"

export type BillingPeriod = "monthly" | "annual"

export interface PricingTier {
  /** Unique tier identifier. */
  id: string
  /** Plan tier name. */
  name: string
  /** Optional highlight badge text (e.g. "Popular"). */
  badge?: string
  /** Monthly price per seat. */
  monthlyPrice: number
  /** Annual-billed monthly price per seat. */
  annualPrice: number
  /** Short plan description. */
  description: string
  /** Feature bullet list. */
  features: readonly string[]
  /** Highlights the card with elevated styling and solid CTA. @default false */
  recommended?: boolean
}

export interface PricingSectionProps {
  /** Section heading. @default "Predictable Design System Plans" */
  title?: string
  /** Supporting subtitle under the heading. @default "Switch billing cadence to compare annual savings." */
  description?: string
  /** Plan tier definitions displayed in the pricing grid. */
  tiers?: readonly PricingTier[]
  /** Initial billing cadence selection. @default "annual" */
  defaultBilling?: BillingPeriod
  /** Currency symbol prefix rendered before prices. @default "$" */
  currencySymbol?: string
  /** Price suffix unit label. @default "/ seat / mo" */
  unitLabel?: string
  /** Callback fired when a plan CTA button is clicked. */
  onSelectPlan?: (tier: PricingTier, period: BillingPeriod, price: number) => void
}

const DEFAULT_TIERS: readonly PricingTier[] = [
  {
    id: "oss",
    name: "Open Source",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "All 85 Ark UI + Panda CSS components, Theme Builder, and local MCP server.",
    features: [
      "85 zero-inline-style components",
      "Obsidian & Alabaster dual themes",
      "SKILL.md, llms.txt & stdio MCP",
    ],
  },
  {
    id: "team",
    name: "Team Sync",
    badge: "Popular",
    monthlyPrice: 29,
    annualPrice: 24,
    description: "Shared token registries, Figma DTCG sync, and multi-repo preset publishing.",
    features: [
      "Everything in Open Source",
      "Automated WCAG contrast CI gate",
      "Private npm preset distribution",
    ],
    recommended: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 99,
    annualPrice: 79,
    description:
      "Dedicated governance, SSO, custom token audits, and priority architecture support.",
    features: [
      "Everything in Team Sync",
      "SAML SSO & audit log exports",
      "Custom native token pipelines",
    ],
  },
]

const stack = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
  w: "full",
  containerType: "inline-size",
})
const headerRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
})
const heading = css({
  fontFamily: "display",
  fontSize: "lg",
  fontWeight: "700",
  color: "fg.strong",
  margin: "0",
})
const sub = css({ fontSize: "xs", color: "fg.muted", margin: "0" })
const tierGrid = css({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "4",
  "@container (min-width: 500px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  "@container (min-width: 720px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
})
const titleRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
})
const priceRow = css({
  display: "flex",
  alignItems: "baseline",
  gap: "1",
  fontFamily: "mono",
  fontVariantNumeric: "tabular-nums",
})
const priceNumber = css({ fontSize: "2xl", fontWeight: "700", color: "fg.strong" })
const priceUnit = css({ fontSize: "xs", color: "fg.muted" })
const featureList = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  listStyle: "none",
  margin: "0",
  padding: "0",
})
const featureItem = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  fontSize: "xs",
  color: "fg.default",
})
const bodyStack = css({ display: "flex", flexDirection: "column", gap: "3" })
const iconAccent = css({ h: "3.5", w: "3.5", color: "accent.hover", flexShrink: 0 })
const iconMd = css({ h: "4", w: "4" })

export function PricingSection({
  title = "Predictable Design System Plans",
  description = "Switch billing cadence to compare annual savings.",
  tiers = DEFAULT_TIERS,
  defaultBilling = "annual",
  currencySymbol = "$",
  unitLabel = "/ seat / mo",
  onSelectPlan,
}: PricingSectionProps = {}) {
  const [period, setPeriod] = useState<BillingPeriod>(defaultBilling)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  return (
    <div className={stack}>
      <div className={headerRow}>
        <div>
          <h3 className={heading}>{title}</h3>
          <p className={sub}>{description}</p>
        </div>

        <SegmentGroup.Root
          value={period}
          onValueChange={(details) => {
            if (details.value === "monthly" || details.value === "annual") {
              setPeriod(details.value)
            }
          }}
        >
          <SegmentGroup.Item value="monthly">
            <SegmentGroup.ItemText>Monthly</SegmentGroup.ItemText>
            <SegmentGroup.ItemControl />
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
          <SegmentGroup.Item value="annual">
            <SegmentGroup.ItemText>Annual (Save 20%)</SegmentGroup.ItemText>
            <SegmentGroup.ItemControl />
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        </SegmentGroup.Root>
      </div>

      <div className={tierGrid}>
        {tiers.map((tier) => {
          const price = period === "annual" ? tier.annualPrice : tier.monthlyPrice
          return (
            <Card.Root key={tier.id} variant={tier.recommended ? "elevated" : "outline"}>
              <Card.Header>
                <div className={titleRow}>
                  <Card.Title>{tier.name}</Card.Title>
                  {tier.badge && <Badge tone="emerald">{tier.badge}</Badge>}
                </div>
                <Card.Description>{tier.description}</Card.Description>
              </Card.Header>
              <Card.Body>
                <div className={bodyStack}>
                  <div className={priceRow}>
                    <span className={priceNumber}>
                      {currencySymbol}
                      {price}
                    </span>
                    <span className={priceUnit}>{unitLabel}</span>
                  </div>
                  <Separator.Root>
                    <Separator.Line />
                  </Separator.Root>
                  <ul className={featureList}>
                    {tier.features.map((feat) => (
                      <li key={feat} className={featureItem}>
                        <Check className={iconAccent} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card.Body>
              <Card.Footer>
                <Button
                  variant={tier.recommended ? "solid" : "outline"}
                  size="sm"
                  onClick={() => {
                    onSelectPlan?.(tier, period, price)
                    setSelectedPlan(`${tier.name} (${currencySymbol}${price}/mo · ${period})`)
                  }}
                >
                  Select {tier.name}
                </Button>
              </Card.Footer>
            </Card.Root>
          )
        })}
      </div>

      {selectedPlan && (
        <Alert.Root tone="success">
          <Alert.Icon>
            <CheckCircle2 className={iconMd} aria-hidden="true" />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Title>Plan selected</Alert.Title>
            <Alert.Description>{selectedPlan} configured for checkout.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}
    </div>
  )
}
