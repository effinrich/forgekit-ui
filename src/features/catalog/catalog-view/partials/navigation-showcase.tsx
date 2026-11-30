import { useState } from "react";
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
} from "../../../../shared/ui";

const tocItems = [
  { value: "tokens", depth: 2, label: "Semantic Tokens" },
  { value: "dual-theme", depth: 3, label: "Obsidian & Light" },
  { value: "recipes", depth: 2, label: "Slot Recipes" },
];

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
          { id: "ui-search-select", name: "search-select/search-select.tsx" },
        ],
      },
    ],
  },
});

const gridStyles = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: "4",
});

const tileStyles = css({
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "4",
});

const tileHeaderStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: "3",
});

const tileTitleStyles = css({
  fontFamily: "display",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
});

const tileMetaStyles = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
});

const stackStyles = css({ display: "flex", flexDirection: "column", gap: "4" });
const actionsRowStyles = css({ display: "flex", alignItems: "center", gap: "2" });
const iconSmStyles = css({ h: "3.5", w: "3.5" });
const iconMdStyles = css({ h: "4", w: "4" });
const folderIconStyles = css({ h: "3.5", w: "3.5", color: "accent.default" });
const fileIconStyles = css({ h: "3.5", w: "3.5", color: "fg.muted" });

const selectedNoteStyles = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.muted" });

export function NavigationShowcase() {
  const [selectedCount, setSelectedCount] = useState(3);
  const [activeNav, setActiveNav] = useState("components");

  return (
    <div className={gridStyles}>
      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Accordion Variants</h3>
          <span className={tileMetaStyles}>outline · subtle · flush</span>
        </div>
        <div className={stackStyles}>
          <Accordion.Root variant="outline" defaultValue={["preset"]} collapsible>
            <Accordion.Item value="preset">
              <Accordion.ItemTrigger>
                <span>Composable Panda Preset</span>
                <Accordion.ItemIndicator>
                  <ChevronDown className={iconMdStyles} aria-hidden="true" />
                </Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
              <Accordion.ItemContent>
                Exported via definePreset() so host apps inherit tokens, conditions, and keyframes.
              </Accordion.ItemContent>
            </Accordion.Item>
            <Accordion.Item value="styles">
              <Accordion.ItemTrigger>
                <span>Zero Inline Style Contract</span>
                <Accordion.ItemIndicator>
                  <ChevronDown className={iconMdStyles} aria-hidden="true" />
                </Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
              <Accordion.ItemContent>
                Enforced simultaneously via NoInlineStyle&lt;P&gt; and Oxlint
                react/forbid-dom-props.
              </Accordion.ItemContent>
            </Accordion.Item>
          </Accordion.Root>

          <Accordion.Root variant="subtle" size="sm" collapsible>
            <Accordion.Item value="subtle">
              <Accordion.ItemTrigger>
                <span>Subtle Separated Variant</span>
                <Accordion.ItemIndicator>
                  <ChevronDown className={iconMdStyles} aria-hidden="true" />
                </Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
              <Accordion.ItemContent>
                Subtle surface contrast for FAQ and specification panels.
              </Accordion.ItemContent>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Collapsible &amp; NavigationMenu</h3>
          <span className={tileMetaStyles}>Ark UI v5</span>
        </div>
        <div className={stackStyles}>
          <Collapsible.Root>
            <Collapsible.Trigger>
              <span>Animated Single Disclosure</span>
              <Collapsible.Indicator>
                <ChevronDown className={iconMdStyles} aria-hidden="true" />
              </Collapsible.Indicator>
            </Collapsible.Trigger>
            <Collapsible.Content>
              Smooth height expansion backed by Ark UI Collapsible CSS variables.
            </Collapsible.Content>
          </Collapsible.Root>

          <NavigationMenu.Root>
            <NavigationMenu.List>
              <NavigationMenu.Item value="kit">
                <NavigationMenu.Trigger>
                  <span>UI Kit</span>
                  <ChevronDown className={iconSmStyles} aria-hidden="true" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <NavigationMenu.Link href="#forms">Form Controls (26)</NavigationMenu.Link>
                  <NavigationMenu.Link href="#overlays">Overlays (15)</NavigationMenu.Link>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
              <NavigationMenu.Item value="preset">
                <NavigationMenu.Link href="#preset">Preset</NavigationMenu.Link>
              </NavigationMenu.Item>
            </NavigationMenu.List>
          </NavigationMenu.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Tabs</h3>
          <span className={tileMetaStyles}>Ark Tabs</span>
        </div>
        <Tabs.Root defaultValue="tokens">
          <Tabs.List>
            <Tabs.Trigger value="tokens">Tokens</Tabs.Trigger>
            <Tabs.Trigger value="recipes">Recipes</Tabs.Trigger>
            <Tabs.Trigger value="a11y">A11y</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="tokens">
            Dual-theme Obsidian and Alabaster semantic CSS variables.
          </Tabs.Content>
          <Tabs.Content value="recipes">
            Typed cva and sva slot recipes with zero inline style attributes.
          </Tabs.Content>
          <Tabs.Content value="a11y">
            Full Zag.js roving tabindex and ARIA attribute state machines.
          </Tabs.Content>
        </Tabs.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>SegmentGroup &amp; Pagination</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <div className={stackStyles}>
          <SegmentGroup.Root defaultValue="all">
            {["all", "cva", "sva"].map((value) => (
              <SegmentGroup.Item key={value} value={value}>
                <SegmentGroup.ItemText>{value.toUpperCase()}</SegmentGroup.ItemText>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.Root>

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
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Steps</h3>
          <span className={tileMetaStyles}>Ark Steps</span>
        </div>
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
          <Steps.Content index={0}>Import obsidianPreset into panda.config.ts.</Steps.Content>
          <Steps.Content index={1}>
            Compose Ark UI state machines with Panda sva slots.
          </Steps.Content>
          <Steps.Content index={2}>
            Run Oxlint, tsc, and Playwright Chromium story tests.
          </Steps.Content>
          <div className={actionsRowStyles}>
            <Steps.PrevTrigger>Back</Steps.PrevTrigger>
            <Steps.NextTrigger>Next</Steps.NextTrigger>
          </div>
        </Steps.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>TreeView</h3>
          <span className={tileMetaStyles}>Ark TreeView</span>
        </div>
        <TreeView.Root collection={treeCollection} defaultExpandedValue={["preset", "ui"]}>
          <TreeView.Tree>
            {treeCollection.rootNode.children?.map((branch, branchIdx) => (
              <TreeView.NodeProvider key={branch.id} node={branch} indexPath={[branchIdx]}>
                <TreeView.Branch>
                  <TreeView.BranchControl>
                    <TreeView.BranchIndicator>
                      <ChevronRight className={iconSmStyles} aria-hidden="true" />
                    </TreeView.BranchIndicator>
                    <Folder className={folderIconStyles} aria-hidden="true" />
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
                          <FileCode2 className={fileIconStyles} aria-hidden="true" />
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Breadcrumb &amp; Toc</h3>
          <span className={tileMetaStyles}>sva + Ark Toc</span>
        </div>
        <div className={stackStyles}>
          <Breadcrumb.Root aria-label="Studio trail">
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#studio">Studio</Breadcrumb.Link>
                <Breadcrumb.Separator aria-hidden="true">
                  <ChevronRight className={iconSmStyles} />
                </Breadcrumb.Separator>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#navigation">Navigation</Breadcrumb.Link>
                <Breadcrumb.Separator aria-hidden="true">
                  <ChevronRight className={iconSmStyles} />
                </Breadcrumb.Separator>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.CurrentPage aria-current="page">Breadcrumb</Breadcrumb.CurrentPage>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>

          <Toc.Root items={tocItems}>
            <Toc.Nav aria-label="On this page outline">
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>ActionBar</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <div className={stackStyles}>
          {selectedCount > 0 ? (
            <ActionBar.Root role="toolbar" aria-label="Bulk selection actions">
              <ActionBar.SelectionBadge>{selectedCount} selected</ActionBar.SelectionBadge>
              <ActionBar.Separator />
              <ActionBar.Actions>
                <Button variant="outline" size="sm" onClick={() => setSelectedCount(0)}>
                  <Archive className={iconSmStyles} aria-hidden="true" />
                  <span>Archive</span>
                </Button>
                <Button variant="danger" size="sm" onClick={() => setSelectedCount(0)}>
                  <Trash2 className={iconSmStyles} aria-hidden="true" />
                  <span>Delete</span>
                </Button>
              </ActionBar.Actions>
              <ActionBar.CloseTrigger
                type="button"
                aria-label="Clear bulk selection"
                onClick={() => setSelectedCount(0)}
              >
                <X className={iconSmStyles} aria-hidden="true" />
              </ActionBar.CloseTrigger>
            </ActionBar.Root>
          ) : (
            <div className={actionsRowStyles}>
              <span className={selectedNoteStyles}>Selection cleared.</span>
              <Button variant="outline" size="sm" onClick={() => setSelectedCount(3)}>
                Select 3 Items
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>SidebarNav</h3>
          <span className={tileMetaStyles}>sva</span>
        </div>
        <SidebarNav.Root aria-label="Workspace navigation preview">
          <SidebarNav.Group>
            <SidebarNav.GroupLabel>Design System</SidebarNav.GroupLabel>
            <SidebarNav.List>
              {[
                { id: "components", label: "Components", count: "84" },
                { id: "tokens", label: "Semantic Tokens", count: "34" },
                { id: "stories", label: "Browser Stories", count: "88" },
              ].map((entry) => (
                <SidebarNav.Item key={entry.id}>
                  <SidebarNav.Link
                    href={`#${entry.id}`}
                    aria-current={activeNav === entry.id ? "page" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      setActiveNav(entry.id);
                    }}
                  >
                    <span>{entry.label}</span>
                    <SidebarNav.Badge>{entry.count}</SidebarNav.Badge>
                  </SidebarNav.Link>
                </SidebarNav.Item>
              ))}
            </SidebarNav.List>
          </SidebarNav.Group>
        </SidebarNav.Root>
      </section>
    </div>
  );
}
