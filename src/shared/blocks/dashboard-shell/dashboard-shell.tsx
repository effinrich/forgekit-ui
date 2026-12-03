import { useState, type ReactNode } from "react"
import { Layers, Menu as MenuIcon, TrendingUp, X } from "lucide-react"
import { css } from "styled-system/css"
import { Avatar, Badge, Button, Drawer, Menu, SidebarNav, Stat, Status, Table } from "forgekit-ui"

export interface DashboardNavItem {
  /** Section identifier used to filter rows and highlight active nav state. */
  id: string
  /** Visible navigation label. */
  label: string
  /** Optional count badge displayed beside the label. */
  count?: string
}

export interface DashboardDeploymentRow {
  /** Unique row identifier. */
  id: string
  /** Service or deployment name. */
  service: string
  /** Deployment target environment. */
  environment: string
  /** Operational health status. */
  status: "healthy" | "degraded"
  /** P95 latency string. */
  latency: string
  /** Navigation section id this row belongs to. */
  section: string
}

export interface DashboardMetric {
  /** Metric label. */
  label: string
  /** Primary formatted value. */
  value: string
  /** Optional unit suffix. */
  unit?: string
  /** Optional positive trend delta text. */
  trend?: string
  /** Supporting footnote text. */
  helpText?: string
}

export interface DashboardUser {
  /** Display name rendered on the account menu trigger. */
  name: string
  /** Fallback avatar initials. */
  initials: string
}

export interface DashboardAccountAction {
  /** Action value passed to `onAccountAction`. */
  value: string
  /** Visible menu item label. */
  label: string
}

export interface DashboardShellProps {
  /** Workspace or product name in the sidebar header. @default "ForgeOps" */
  brandName?: string
  /** Heading for the primary sidebar navigation group. @default "Operations" */
  navGroupLabel?: string
  /** Sidebar navigation sections. */
  navItems?: readonly DashboardNavItem[]
  /** Controlled active section id. */
  activeSection?: string
  /** Initial section id for uncontrolled usage. @default "overview" */
  defaultSection?: string
  /** Callback fired when a navigation section is selected. */
  onSectionChange?: (sectionId: string) => void
  /** Signed-in user info rendered in the top bar menu. */
  user?: DashboardUser
  /** Items rendered inside the top-right account menu. */
  accountActions?: readonly DashboardAccountAction[]
  /** Callback fired when an account menu item is selected. */
  onAccountAction?: (actionValue: string) => void
  /** Optional custom KPI metrics replacing the default overview stats. */
  metrics?: readonly DashboardMetric[]
  /** Deployment rows displayed in the activity table. */
  rows?: readonly DashboardDeploymentRow[]
  /** Optional custom main workspace body overriding the default metrics and table. */
  children?: ReactNode
}

const DEFAULT_DEPLOYMENTS: readonly DashboardDeploymentRow[] = [
  {
    id: "dep-1",
    service: "web-docs-edge",
    environment: "Production",
    status: "healthy",
    latency: "18ms",
    section: "overview",
  },
  {
    id: "dep-2",
    service: "token-compiler",
    environment: "Production",
    status: "healthy",
    latency: "31ms",
    section: "deployments",
  },
  {
    id: "dep-3",
    service: "mcp-registry-sync",
    environment: "Staging",
    status: "degraded",
    latency: "142ms",
    section: "deployments",
  },
  {
    id: "dep-4",
    service: "a11y-chromium-gate",
    environment: "CI Runner",
    status: "healthy",
    latency: "64ms",
    section: "audit",
  },
]

const DEFAULT_NAV_ITEMS: readonly DashboardNavItem[] = [
  { id: "overview", label: "Overview", count: "4" },
  { id: "deployments", label: "Deployments", count: "2" },
  { id: "audit", label: "Audit Gate", count: "1" },
]

const DEFAULT_ACCOUNT_ACTIONS: readonly DashboardAccountAction[] = [
  { value: "profile", label: "Profile & Preferences" },
  { value: "keys", label: "API Tokens" },
]

const frame = css({
  display: "flex",
  minH: "30rem",
  w: "full",
  containerType: "inline-size",
  borderRadius: "lg",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.canvas",
  overflow: "hidden",
})

const sideRail = css({
  display: "none",
  flexDirection: "column",
  w: "13rem",
  flexShrink: 0,
  borderRightWidth: "1px",
  borderRightStyle: "solid",
  borderRightColor: "border.default",
  bg: "bg.panel",
  p: "3.5",
  gap: "4",
  "@container (min-width: 640px)": {
    display: "flex",
  },
})

const brandRow = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  px: "2",
  py: "1",
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "700",
  color: "fg.strong",
})

const mainCol = css({
  display: "flex",
  flexDirection: "column",
  flex: "1",
  minW: "0",
})

const topHeader = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  h: "12",
  px: "4",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.panel",
})

const headerLeft = css({ display: "flex", alignItems: "center", gap: "2", minW: "0" })
const headerTitle = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
  whiteSpace: "nowrap",
})
const mobileTrigger = css({
  display: "inline-flex",
  "@container (min-width: 640px)": {
    display: "none",
  },
})
const contentArea = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "3.5",
  minW: "0",
  "@container (min-width: 480px)": {
    p: "4",
  },
})
const statGrid = css({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "3",
  "@container (min-width: 480px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
})
const tableScrollWrap = css({
  w: "full",
  overflowX: "auto",
  borderRadius: "md",
})
const monoText = css({ fontFamily: "mono", fontSize: "xs", fontVariantNumeric: "tabular-nums" })
const iconSm = css({ h: "3.5", w: "3.5" })
const iconAccent = css({ h: "4", w: "4", color: "accent.hover" })

export function DashboardShell({
  brandName = "ForgeOps",
  navGroupLabel = "Operations",
  navItems = DEFAULT_NAV_ITEMS,
  activeSection,
  defaultSection = "overview",
  onSectionChange,
  user = { name: "Rich T.", initials: "RT" },
  accountActions = DEFAULT_ACCOUNT_ACTIONS,
  onAccountAction,
  metrics,
  rows: allRows = DEFAULT_DEPLOYMENTS,
  children,
}: DashboardShellProps = {}) {
  const [internalSection, setInternalSection] = useState(defaultSection)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [accountNote, setAccountNote] = useState(`Signed in as ${user.name}`)

  const section = activeSection ?? internalSection
  const rows = section === "overview" ? allRows : allRows.filter((row) => row.section === section)

  const resolvedMetrics: readonly DashboardMetric[] = metrics ?? [
    {
      label: "Uptime (30d)",
      value: "99.98%",
      trend: "+0.04%",
      helpText: accountNote,
    },
    {
      label: "Static CSS Size",
      value: "71.6",
      unit: "KB",
      helpText: "0 inline styles verified",
    },
    {
      label: "Active Services",
      value: String(rows.length),
      unit: "nodes",
      helpText: `Filtered by ${section}`,
    },
  ]

  const selectSection = (nextId: string) => {
    setInternalSection(nextId)
    onSectionChange?.(nextId)
    setDrawerOpen(false)
  }

  const navContent = (
    <SidebarNav.Root aria-label="Workspace sections">
      <SidebarNav.Group>
        <SidebarNav.GroupLabel>{navGroupLabel}</SidebarNav.GroupLabel>
        <SidebarNav.List>
          {navItems.map((item) => (
            <SidebarNav.Item key={item.id}>
              <SidebarNav.Link
                href={`#shell-${item.id}`}
                aria-current={section === item.id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  selectSection(item.id)
                }}
              >
                <span>{item.label}</span>
                {item.count ? <SidebarNav.Badge>{item.count}</SidebarNav.Badge> : null}
              </SidebarNav.Link>
            </SidebarNav.Item>
          ))}
        </SidebarNav.List>
      </SidebarNav.Group>
    </SidebarNav.Root>
  )

  return (
    <div className={frame}>
      <aside className={sideRail}>
        <div className={brandRow}>
          <Layers className={iconAccent} aria-hidden="true" />
          <span>{brandName}</span>
        </div>
        {navContent}
      </aside>

      <div className={mainCol}>
        <header className={topHeader}>
          <div className={headerLeft}>
            <div className={mobileTrigger}>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Open shell navigation"
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon className={iconSm} aria-hidden="true" />
              </Button>
            </div>
            <span className={headerTitle}>
              {navItems.find((n) => n.id === section)?.label ?? "Overview"}
            </span>
          </div>

          <Menu.Root
            onSelect={(details) => {
              onAccountAction?.(details.value)
              if (details.value === "profile") setAccountNote("Viewing profile settings")
              if (details.value === "keys") setAccountNote("Rotated workspace API token")
            }}
          >
            <Menu.Trigger aria-label="Workspace account menu">
              <Avatar.Root size="sm">
                <Avatar.Fallback>{user.initials}</Avatar.Fallback>
              </Avatar.Root>
              <span>{user.name}</span>
            </Menu.Trigger>
            <Menu.Positioner>
              <Menu.Content>
                {accountActions.map((action) => (
                  <Menu.Item key={action.value} value={action.value}>
                    {action.label}
                  </Menu.Item>
                ))}
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Root>
        </header>

        <div className={contentArea}>
          {children ?? (
            <>
              <div className={statGrid}>
                {resolvedMetrics.map((metric) => (
                  <Stat.Root key={metric.label}>
                    <Stat.Label>{metric.label}</Stat.Label>
                    <Stat.ValueRow>
                      <Stat.ValueText>{metric.value}</Stat.ValueText>
                      {metric.unit ? <Stat.Unit>{metric.unit}</Stat.Unit> : null}
                      {metric.trend ? (
                        <Stat.Trend data-trend="up">
                          <TrendingUp className={iconSm} aria-hidden="true" />
                          {metric.trend}
                        </Stat.Trend>
                      ) : null}
                    </Stat.ValueRow>
                    {metric.helpText ? <Stat.HelpText>{metric.helpText}</Stat.HelpText> : null}
                  </Stat.Root>
                ))}
              </div>

              <div className={tableScrollWrap}>
                <Table.Root>
                  <Table.Head>
                    <Table.Row>
                      <Table.Header>Service</Table.Header>
                      <Table.Header>Environment</Table.Header>
                      <Table.Header>Status</Table.Header>
                      <Table.Header>P95 Latency</Table.Header>
                    </Table.Row>
                  </Table.Head>
                  <Table.Body>
                    {rows.map((row) => (
                      <Table.Row key={row.id}>
                        <Table.Cell>
                          <span className={monoText}>{row.service}</span>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge tone="neutral">{row.environment}</Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <Status.Root tone={row.status === "healthy" ? "emerald" : "amber"}>
                            <Status.Dot />
                            <Status.Label>
                              {row.status === "healthy" ? "Healthy" : "Degraded"}
                            </Status.Label>
                          </Status.Root>
                        </Table.Cell>
                        <Table.Cell>
                          <span className={monoText}>{row.latency}</span>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </div>
            </>
          )}
        </div>
      </div>

      <Drawer.Root
        placement="left"
        size="sm"
        open={drawerOpen}
        onOpenChange={(details) => setDrawerOpen(details.open)}
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content aria-label="Shell mobile menu">
            <Drawer.Header>
              <Drawer.Title>{brandName}</Drawer.Title>
              <Drawer.CloseTrigger aria-label="Close shell navigation">
                <X className={iconSm} aria-hidden="true" />
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body>{navContent}</Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </div>
  )
}
