import { useState } from "react";
import { Layers, Menu as MenuIcon, TrendingUp, X } from "lucide-react";
import { css } from "styled-system/css";
import { Avatar, Badge, Button, Drawer, Menu, SidebarNav, Stat, Status, Table } from "../../ui";

type ShellSection = "overview" | "deployments" | "audit";

interface DeploymentRow {
  id: string;
  service: string;
  environment: string;
  status: "healthy" | "degraded";
  latency: string;
  section: ShellSection;
}

const DEPLOYMENTS: DeploymentRow[] = [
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
];

const NAV_ITEMS: Array<{ id: ShellSection; label: string; count: string }> = [
  { id: "overview", label: "Overview", count: "4" },
  { id: "deployments", label: "Deployments", count: "2" },
  { id: "audit", label: "Audit Gate", count: "1" },
];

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
});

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
});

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
});

const mainCol = css({
  display: "flex",
  flexDirection: "column",
  flex: "1",
  minW: "0",
});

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
});

const headerLeft = css({ display: "flex", alignItems: "center", gap: "2", minW: "0" });
const headerTitle = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.strong",
  whiteSpace: "nowrap",
});
const mobileTrigger = css({
  display: "inline-flex",
  "@container (min-width: 640px)": {
    display: "none",
  },
});
const contentArea = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "3.5",
  minW: "0",
  "@container (min-width: 480px)": {
    p: "4",
  },
});
const statGrid = css({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "3",
  "@container (min-width: 480px)": {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
});
const tableScrollWrap = css({
  w: "full",
  overflowX: "auto",
  borderRadius: "md",
});
const monoText = css({ fontFamily: "mono", fontSize: "xs", fontVariantNumeric: "tabular-nums" });
const iconSm = css({ h: "3.5", w: "3.5" });
const iconAccent = css({ h: "4", w: "4", color: "accent.hover" });

export function DashboardShell() {
  const [section, setSection] = useState<ShellSection>("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountNote, setAccountNote] = useState("Signed in as Rich Tillman");

  const rows =
    section === "overview" ? DEPLOYMENTS : DEPLOYMENTS.filter((row) => row.section === section);

  const navContent = (
    <SidebarNav.Root aria-label="Workspace sections">
      <SidebarNav.Group>
        <SidebarNav.GroupLabel>Operations</SidebarNav.GroupLabel>
        <SidebarNav.List>
          {NAV_ITEMS.map((item) => (
            <SidebarNav.Item key={item.id}>
              <SidebarNav.Link
                href={`#shell-${item.id}`}
                aria-current={section === item.id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setSection(item.id);
                  setDrawerOpen(false);
                }}
              >
                <span>{item.label}</span>
                <SidebarNav.Badge>{item.count}</SidebarNav.Badge>
              </SidebarNav.Link>
            </SidebarNav.Item>
          ))}
        </SidebarNav.List>
      </SidebarNav.Group>
    </SidebarNav.Root>
  );

  return (
    <div className={frame}>
      <aside className={sideRail}>
        <div className={brandRow}>
          <Layers className={iconAccent} aria-hidden="true" />
          <span>ForgeOps</span>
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
              {NAV_ITEMS.find((n) => n.id === section)?.label ?? "Overview"}
            </span>
          </div>

          <Menu.Root
            onSelect={(details) => {
              if (details.value === "profile") setAccountNote("Viewing profile settings");
              if (details.value === "keys") setAccountNote("Rotated workspace API token");
            }}
          >
            <Menu.Trigger aria-label="Workspace account menu">
              <Avatar.Root size="sm">
                <Avatar.Fallback>RT</Avatar.Fallback>
              </Avatar.Root>
              <span>Rich T.</span>
            </Menu.Trigger>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item value="profile">Profile &amp; Preferences</Menu.Item>
                <Menu.Item value="keys">API Tokens</Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Root>
        </header>

        <div className={contentArea}>
          <div className={statGrid}>
            <Stat.Root>
              <Stat.Label>Uptime (30d)</Stat.Label>
              <Stat.ValueRow>
                <Stat.ValueText>99.98%</Stat.ValueText>
                <Stat.Trend data-trend="up">
                  <TrendingUp className={iconSm} aria-hidden="true" />
                  +0.04%
                </Stat.Trend>
              </Stat.ValueRow>
              <Stat.HelpText>{accountNote}</Stat.HelpText>
            </Stat.Root>
            <Stat.Root>
              <Stat.Label>Static CSS Size</Stat.Label>
              <Stat.ValueRow>
                <Stat.ValueText>71.6</Stat.ValueText>
                <Stat.Unit>KB</Stat.Unit>
              </Stat.ValueRow>
              <Stat.HelpText>0 inline styles verified</Stat.HelpText>
            </Stat.Root>
            <Stat.Root>
              <Stat.Label>Active Services</Stat.Label>
              <Stat.ValueRow>
                <Stat.ValueText>{rows.length}</Stat.ValueText>
                <Stat.Unit>nodes</Stat.Unit>
              </Stat.ValueRow>
              <Stat.HelpText>Filtered by {section}</Stat.HelpText>
            </Stat.Root>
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
              <Drawer.Title>ForgeOps</Drawer.Title>
              <Drawer.CloseTrigger aria-label="Close shell navigation">
                <X className={iconSm} aria-hidden="true" />
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body>{navContent}</Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </div>
  );
}
