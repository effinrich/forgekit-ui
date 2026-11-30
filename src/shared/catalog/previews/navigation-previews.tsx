import { useState, type ReactNode } from "react";
import { Archive, ChevronDown, ChevronRight, FileCode2, Folder, Trash2, X } from "lucide-react";
import { css } from "styled-system/css";
import {
  Accordion,
  ActionBar,
  Breadcrumb,
  Button,
  Collapsible,
  NavigationMenu,
  Pagination,
  SegmentGroup,
  SidebarNav,
  Steps,
  Tabs,
  Toc,
  TreeView,
  createTreeCollection,
} from "../../ui";

const boxMd = css({ w: "full", maxW: "md" });
const actionsRow = css({ display: "flex", alignItems: "center", gap: "2" });
const noteStyle = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" });
const iconSm = css({ h: "3.5", w: "3.5" });
const iconMd = css({ h: "4", w: "4" });
const folderIcon = css({ h: "3.5", w: "3.5", color: "accent.default" });
const fileIcon = css({ h: "3.5", w: "3.5", color: "fg.muted" });

interface FileNode {
  id: string;
  name: string;
  children?: FileNode[];
}

const treeCollection = createTreeCollection<FileNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: "root",
    name: "root",
    children: [
      {
        id: "preset",
        name: "src/preset",
        children: [
          { id: "preset-index", name: "index.ts" },
          { id: "preset-meta", name: "tokens-metadata.ts" },
        ],
      },
      {
        id: "ui",
        name: "src/shared/ui",
        children: [
          { id: "ui-card", name: "card/card.tsx" },
          { id: "ui-drawer", name: "drawer/drawer.tsx" },
        ],
      },
    ],
  },
});

const tocItems = [
  { value: "preview", depth: 2, label: "Live Preview" },
  { value: "usage", depth: 2, label: "Usage & Source" },
  { value: "anatomy", depth: 3, label: "Anatomy & Parts" },
];

function ActionBarPreview() {
  const [count, setCount] = useState(3);
  if (count === 0) {
    return (
      <div className={actionsRow}>
        <span className={noteStyle}>Selection cleared.</span>
        <Button variant="outline" size="sm" onClick={() => setCount(3)}>
          Select 3 Items
        </Button>
      </div>
    );
  }
  return (
    <ActionBar.Root role="toolbar" aria-label="Bulk selection actions">
      <ActionBar.SelectionBadge>{count} selected</ActionBar.SelectionBadge>
      <ActionBar.Separator />
      <ActionBar.Actions>
        <Button variant="outline" size="sm" onClick={() => setCount(0)}>
          <Archive className={iconSm} aria-hidden="true" />
          <span>Archive</span>
        </Button>
        <Button variant="danger" size="sm" onClick={() => setCount(0)}>
          <Trash2 className={iconSm} aria-hidden="true" />
          <span>Delete</span>
        </Button>
      </ActionBar.Actions>
      <ActionBar.CloseTrigger
        type="button"
        aria-label="Clear selection"
        onClick={() => setCount(0)}
      >
        <X className={iconSm} aria-hidden="true" />
      </ActionBar.CloseTrigger>
    </ActionBar.Root>
  );
}

function SidebarNavPreview() {
  const [active, setActive] = useState("components");
  return (
    <div className={boxMd}>
      <SidebarNav.Root aria-label="ForgeKit sidebar preview">
        <SidebarNav.Group>
          <SidebarNav.GroupLabel>Documentation</SidebarNav.GroupLabel>
          <SidebarNav.List>
            {[
              { id: "components", label: "Components", count: "84" },
              { id: "themes", label: "Theme Builder", count: "4" },
              { id: "ai", label: "AI & MCP Hub", count: "3" },
            ].map((item) => (
              <SidebarNav.Item key={item.id}>
                <SidebarNav.Link
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(item.id);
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
    </div>
  );
}

export const NAVIGATION_PREVIEWS: Record<string, () => ReactNode> = {
  accordion: () => (
    <div className={boxMd}>
      <Accordion.Root variant="outline" defaultValue={["preset"]} collapsible>
        <Accordion.Item value="preset">
          <Accordion.ItemTrigger>
            <span>Composable Panda Preset</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={iconMd} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Exported via definePreset() so host apps inherit semantic tokens and keyframes.
          </Accordion.ItemContent>
        </Accordion.Item>
        <Accordion.Item value="styles">
          <Accordion.ItemTrigger>
            <span>Zero Inline Style Contract</span>
            <Accordion.ItemIndicator>
              <ChevronDown className={iconMd} aria-hidden="true" />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            Enforced via NoInlineStyle&lt;P&gt; and Oxlint react/forbid-dom-props.
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  ),
  collapsible: () => (
    <div className={boxMd}>
      <Collapsible.Root>
        <Collapsible.Trigger>
          <span>Animated Single Disclosure</span>
          <Collapsible.Indicator>
            <ChevronDown className={iconMd} aria-hidden="true" />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content>
          Smooth height expansion backed by Ark UI Collapsible CSS variables.
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  ),
  tabs: () => (
    <div className={boxMd}>
      <Tabs.Root defaultValue="tokens">
        <Tabs.List>
          <Tabs.Trigger value="tokens">Tokens</Tabs.Trigger>
          <Tabs.Trigger value="recipes">Recipes</Tabs.Trigger>
          <Tabs.Trigger value="a11y">A11y</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="tokens">
          Dual-theme Obsidian Dark and Alabaster Light semantic CSS variables.
        </Tabs.Content>
        <Tabs.Content value="recipes">
          Typed cva and sva slot recipes with zero inline style attributes.
        </Tabs.Content>
        <Tabs.Content value="a11y">
          Full Zag.js roving tabindex and WAI-ARIA state machines.
        </Tabs.Content>
      </Tabs.Root>
    </div>
  ),
  "segment-group": () => (
    <SegmentGroup.Root defaultValue="all">
      {["all", "cva", "sva"].map((value) => (
        <SegmentGroup.Item key={value} value={value}>
          <SegmentGroup.ItemText>{value.toUpperCase()}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
    </SegmentGroup.Root>
  ),
  pagination: () => (
    <Pagination.Root count={60} pageSize={10} siblingCount={1}>
      <Pagination.PrevTrigger>Prev</Pagination.PrevTrigger>
      <Pagination.Context>
        {(api) =>
          api.pages.map((page, index) =>
            page.type === "page" ? (
              <Pagination.Item key={page.value} type="page" value={page.value}>
                {page.value}
              </Pagination.Item>
            ) : (
              <Pagination.Ellipsis key={`e-${index}`} index={index}>
                &#8230;
              </Pagination.Ellipsis>
            ),
          )
        }
      </Pagination.Context>
      <Pagination.NextTrigger>Next</Pagination.NextTrigger>
    </Pagination.Root>
  ),
  steps: () => (
    <div className={boxMd}>
      <Steps.Root count={3} defaultStep={0}>
        <Steps.List>
          {["Preset", "Recipes", "Verify"].map((label, index) => (
            <Steps.Item key={label} index={index}>
              <Steps.Trigger>
                <Steps.Indicator>{index + 1}</Steps.Indicator>
                <span>{label}</span>
              </Steps.Trigger>
              {index < 2 && <Steps.Separator />}
            </Steps.Item>
          ))}
        </Steps.List>
        <Steps.Content index={0}>Import forgekitPreset into panda.config.ts.</Steps.Content>
        <Steps.Content index={1}>Compose Ark UI state machines with Panda sva slots.</Steps.Content>
        <Steps.Content index={2}>Run Oxlint, tsc, and Playwright Chromium tests.</Steps.Content>
        <div className={actionsRow}>
          <Steps.PrevTrigger>Back</Steps.PrevTrigger>
          <Steps.NextTrigger>Next</Steps.NextTrigger>
        </div>
      </Steps.Root>
    </div>
  ),
  "navigation-menu": () => (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="kit">
          <NavigationMenu.Trigger>
            <span>UI Kit</span>
            <ChevronDown className={iconSm} aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#/docs/components/category/forms">
              Form Controls (26)
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#/docs/components/category/overlays">
              Overlays (15)
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="themes">
          <NavigationMenu.Link href="#/themes">Theme Builder</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  ),
  "tree-view": () => (
    <div className={boxMd}>
      <TreeView.Root collection={treeCollection} defaultExpandedValue={["preset", "ui"]}>
        <TreeView.Tree>
          {treeCollection.rootNode.children?.map((branch, branchIdx) => (
            <TreeView.NodeProvider key={branch.id} node={branch} indexPath={[branchIdx]}>
              <TreeView.Branch>
                <TreeView.BranchControl>
                  <TreeView.BranchIndicator>
                    <ChevronRight className={iconSm} aria-hidden="true" />
                  </TreeView.BranchIndicator>
                  <Folder className={folderIcon} aria-hidden="true" />
                  <TreeView.BranchText>{branch.name}</TreeView.BranchText>
                </TreeView.BranchControl>
                <TreeView.BranchContent>
                  {branch.children?.map((leaf, leafIdx) => (
                    <TreeView.NodeProvider
                      key={leaf.id}
                      node={leaf}
                      indexPath={[branchIdx, leafIdx]}
                    >
                      <TreeView.Item>
                        <FileCode2 className={fileIcon} aria-hidden="true" />
                        <TreeView.ItemText>{leaf.name}</TreeView.ItemText>
                      </TreeView.Item>
                    </TreeView.NodeProvider>
                  ))}
                </TreeView.BranchContent>
              </TreeView.Branch>
            </TreeView.NodeProvider>
          ))}
        </TreeView.Tree>
      </TreeView.Root>
    </div>
  ),
  breadcrumb: () => (
    <Breadcrumb.Root aria-label="ForgeKit trail">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#/docs">Docs</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={iconSm} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#/docs/components">Components</Breadcrumb.Link>
          <Breadcrumb.Separator aria-hidden="true">
            <ChevronRight className={iconSm} />
          </Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.CurrentPage aria-current="page">Breadcrumb</Breadcrumb.CurrentPage>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
  toc: () => (
    <div className={boxMd}>
      <Toc.Root items={tocItems}>
        <Toc.Nav aria-label="On this page preview">
          <Toc.Title>On This Page</Toc.Title>
          <Toc.List>
            {tocItems.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </Toc.Root>
    </div>
  ),
  "action-bar": () => <ActionBarPreview />,
  "sidebar-nav": () => <SidebarNavPreview />,
};
