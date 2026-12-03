import { useMemo, useState } from "react"
import { Check, CheckCircle2, ChevronsUpDown, X } from "lucide-react"
import { createListCollection } from "@ark-ui/react/select"
import { css } from "styled-system/css"
import { Badge, Card, Field, Select, Steps, TagsInput } from "forgekit-ui"

export interface OnboardingRegionOption {
  /** Human-readable region label. */
  label: string
  /** Region code value. */
  value: string
}

export interface OnboardingResult {
  /** Configured workspace name. */
  workspaceName: string
  /** Selected region code. */
  region: string
  /** Invited teammate email addresses. */
  invites: string[]
}

export interface OnboardingWizardProps {
  /** Card header title. @default "Create Team Workspace" */
  title?: string
  /** Supporting subtitle below the title. @default "Three-step onboarding wizard backed by Ark UI Steps, Select, and TagsInput." */
  description?: string
  /** Initial workspace name value. @default "ForgeKit Design Ops" */
  defaultWorkspaceName?: string
  /** Selectable deployment region options. */
  regions?: readonly OnboardingRegionOption[]
  /** Initial selected region value. @default "us-east-1" */
  defaultRegion?: string
  /** Initial teammate invite email chips. */
  defaultInvites?: readonly string[]
  /** Initial zero-based step index. @default 0 */
  initialStep?: number
  /** Callback fired when the active step index changes. */
  onStepChange?: (step: number) => void
  /** Callback fired when the final step completes. */
  onComplete?: (result: OnboardingResult) => void
}

const DEFAULT_REGIONS: readonly OnboardingRegionOption[] = [
  { label: "US East (Virginia)", value: "us-east-1" },
  { label: "EU Central (Frankfurt)", value: "eu-central-1" },
  { label: "AP Northeast (Tokyo)", value: "ap-northeast-1" },
]

const DEFAULT_INVITES: readonly string[] = ["maya@forgekit.dev", "alex@forgekit.dev"]

const WIZARD_STEPS = [
  { title: "Workspace", description: "Identity & region" },
  { title: "Team Invites", description: "Collaborators" },
  { title: "Review", description: "Confirm & launch" },
]

const wrap = css({ w: "full", maxW: "2xl", mx: "auto" })
const stack = css({ display: "flex", flexDirection: "column", gap: "3.5" })
const summaryRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  py: "2",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.subtle",
  fontSize: "xs",
})
const summaryKey = css({ color: "fg.muted" })
const summaryVal = css({ fontFamily: "mono", fontWeight: "600", color: "fg.strong" })
const footerNav = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  pt: "2",
})
const completeRow = css({ display: "flex", alignItems: "center", gap: "2", fontWeight: "600" })
const iconXs = css({ h: "3", w: "3" })
const iconSm = css({ h: "3.5", w: "3.5" })
const iconMd = css({ h: "4", w: "4" })

export function OnboardingWizard({
  title = "Create Team Workspace",
  description = "Three-step onboarding wizard backed by Ark UI Steps, Select, and TagsInput.",
  defaultWorkspaceName = "ForgeKit Design Ops",
  regions = DEFAULT_REGIONS,
  defaultRegion = "us-east-1",
  defaultInvites = DEFAULT_INVITES,
  initialStep = 0,
  onStepChange,
  onComplete,
}: OnboardingWizardProps = {}) {
  const [workspaceName, setWorkspaceName] = useState(defaultWorkspaceName)
  const [region, setRegion] = useState<string[]>([defaultRegion])
  const [invites, setInvites] = useState<string[]>([...defaultInvites])

  const regionCollection = useMemo(() => createListCollection({ items: [...regions] }), [regions])

  const regionLabel =
    regions.find((item) => item.value === region[0])?.label ?? regions[0]?.label ?? defaultRegion

  return (
    <div className={wrap}>
      <Card.Root variant="outline">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Body>
          <Steps.Root
            count={WIZARD_STEPS.length}
            defaultStep={initialStep}
            onStepChange={onStepChange ? (details) => onStepChange(details.step) : undefined}
            onStepComplete={
              onComplete
                ? () =>
                    onComplete({
                      workspaceName,
                      region: region[0] ?? defaultRegion,
                      invites,
                    })
                : undefined
            }
          >
            <Steps.List>
              {WIZARD_STEPS.map((step, index) => (
                <Steps.Item key={step.title} index={index}>
                  <Steps.Trigger>
                    <Steps.Indicator>{index + 1}</Steps.Indicator>
                    <span>{step.title}</span>
                  </Steps.Trigger>
                  {index < WIZARD_STEPS.length - 1 && <Steps.Separator />}
                </Steps.Item>
              ))}
            </Steps.List>

            <Steps.Content index={0}>
              <div className={stack}>
                <Field.Root>
                  <Field.Label>Workspace Name</Field.Label>
                  <Field.Input
                    value={workspaceName}
                    onChange={(event) => setWorkspaceName(event.target.value)}
                    placeholder="Acme Design System"
                  />
                  <Field.HelperText>
                    Visible in shared presets, MCP metadata, and team invites.
                  </Field.HelperText>
                </Field.Root>

                <Select.Root
                  collection={regionCollection}
                  value={region}
                  onValueChange={(details) => {
                    if (details.value.length > 0) setRegion(details.value)
                  }}
                >
                  <Select.Label>Primary Deployment Region</Select.Label>
                  <Select.Control>
                    <Select.Trigger>
                      <Select.ValueText placeholder="Select region" />
                      <Select.Indicator>
                        <ChevronsUpDown className={iconSm} aria-hidden="true" />
                      </Select.Indicator>
                    </Select.Trigger>
                  </Select.Control>
                  <Select.Positioner>
                    <Select.Content>
                      {regionCollection.items.map((item) => (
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
            </Steps.Content>

            <Steps.Content index={1}>
              <div className={stack}>
                <TagsInput.Root
                  value={invites}
                  onValueChange={(details) => setInvites(details.value)}
                >
                  <TagsInput.Label>Invite Teammates (Press Enter)</TagsInput.Label>
                  <TagsInput.Control>
                    <TagsInput.Context>
                      {(api) =>
                        api.value.map((value, index) => (
                          <TagsInput.Item key={value} index={index} value={value}>
                            <TagsInput.ItemPreview>
                              <TagsInput.ItemText>{value}</TagsInput.ItemText>
                              <TagsInput.ItemDeleteTrigger aria-label={`Remove ${value}`}>
                                <X className={iconXs} aria-hidden="true" />
                              </TagsInput.ItemDeleteTrigger>
                            </TagsInput.ItemPreview>
                            <TagsInput.ItemInput />
                          </TagsInput.Item>
                        ))
                      }
                    </TagsInput.Context>
                    <TagsInput.Input placeholder="teammate@company.com" />
                  </TagsInput.Control>
                  <TagsInput.HiddenInput />
                </TagsInput.Root>
              </div>
            </Steps.Content>

            <Steps.Content index={2}>
              <div className={stack}>
                <div className={summaryRow}>
                  <span className={summaryKey}>Workspace</span>
                  <span className={summaryVal}>{workspaceName || "Untitled Workspace"}</span>
                </div>
                <div className={summaryRow}>
                  <span className={summaryKey}>Region</span>
                  <span className={summaryVal}>{regionLabel}</span>
                </div>
                <div className={summaryRow}>
                  <span className={summaryKey}>Pending Invites</span>
                  <Badge tone="emerald">{invites.length} teammates</Badge>
                </div>
              </div>
            </Steps.Content>

            <Steps.CompletedContent>
              <div className={completeRow}>
                <CheckCircle2 className={iconMd} aria-hidden="true" />
                <span>
                  Workspace &ldquo;{workspaceName}&rdquo; provisioned in {regionLabel} with{" "}
                  {invites.length} invite(s).
                </span>
              </div>
            </Steps.CompletedContent>

            <div className={footerNav}>
              <Steps.PrevTrigger>Back</Steps.PrevTrigger>
              <Steps.NextTrigger>Continue</Steps.NextTrigger>
            </div>
          </Steps.Root>
        </Card.Body>
      </Card.Root>
    </div>
  )
}
