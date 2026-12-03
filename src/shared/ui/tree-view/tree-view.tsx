import { useMemo, type ReactNode } from "react"
import type { TreeNode } from "@ark-ui/react/collection"
import { TreeView as ArkTreeView, createTreeCollection } from "@ark-ui/react/tree-view"
import { ChevronRight, File, Folder } from "lucide-react"
import { css, cx, sva } from "styled-system/css"
import { createSlotRecipeContext } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const treeViewRecipe = sva({
  slots: [
    "root",
    "label",
    "tree",
    "branch",
    "branchControl",
    "branchIndicator",
    "branchText",
    "branchContent",
    "item",
    "itemText",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "2", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.muted" },
    tree: {
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "2",
      fontFamily: "mono",
      fontSize: "xs",
    },
    branch: { display: "flex", flexDirection: "column" },
    branchControl: {
      display: "flex",
      alignItems: "center",
      gap: "1.5",
      px: "2",
      py: "1",
      borderRadius: "sm",
      color: "fg.strong",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
    },
    branchIndicator: {
      color: "fg.muted",
      display: "inline-flex",
      transition: "transform 150ms ease",
      '&[data-state="open"]': { transform: "rotate(90deg)", color: "accent.hover" },
    },
    branchText: { display: "inline-flex", alignItems: "center", gap: "1.5", fontWeight: "600" },
    branchContent: {
      pl: "4",
      borderLeftWidth: "1px",
      borderLeftStyle: "solid",
      borderLeftColor: "border.default",
      ml: "2.5",
    },
    item: {
      display: "flex",
      alignItems: "center",
      gap: "1.5",
      px: "2",
      py: "1",
      borderRadius: "sm",
      color: "fg.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
      "&[data-selected]": { bg: "accent.subtle", color: "accent.hover" },
    },
    itemText: { display: "inline-flex", alignItems: "center", gap: "1.5", fontWeight: "400" },
  },
})

const iconXs = css({ w: "3.5", h: "3.5", flexShrink: 0 })

const { withRootProvider, withContext } = createSlotRecipeContext(treeViewRecipe)

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>
}

const StyleProvider = withRootProvider(SlotScope)

export type TreeViewRootProps<T extends TreeNode = TreeNode> = NoInlineStyle<
  ArkTreeView.RootProps<T>
>

function Root<T extends TreeNode>({ className, ...props }: TreeViewRootProps<T>) {
  const classes = treeViewRecipe()
  return (
    <StyleProvider>
      <ArkTreeView.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  )
}

const Label = withContext(ArkTreeView.Label, "label")
const Tree = withContext(ArkTreeView.Tree, "tree")
const Branch = withContext(ArkTreeView.Branch, "branch")
const BranchControl = withContext(ArkTreeView.BranchControl, "branchControl")
const BranchIndicator = withContext(ArkTreeView.BranchIndicator, "branchIndicator")
const BranchText = withContext(ArkTreeView.BranchText, "branchText")
const BranchContent = withContext(ArkTreeView.BranchContent, "branchContent")
const Item = withContext(ArkTreeView.Item, "item")
const ItemText = withContext(ArkTreeView.ItemText, "itemText")

export interface TreeViewNode {
  id: string
  name: string
  children?: TreeViewNode[]
}

export interface TreeViewProps {
  /** Hierarchical tree nodes rendered inside the file/outline view. */
  nodes: TreeViewNode[]
  /** Optional heading rendered above the tree. */
  label?: ReactNode
  /** Controlled array of expanded branch node IDs. */
  expandedValue?: string[]
  /** Uncontrolled initial expanded branch node IDs. */
  defaultExpandedValue?: string[]
  /** Controlled array of selected leaf/branch IDs. */
  selectedValue?: string[]
  /** Uncontrolled initial selected node IDs. */
  defaultSelectedValue?: string[]
  /** Called whenever expanded branches change. */
  onExpandedChange?: (expandedValue: string[]) => void
  /** Called whenever selection changes. */
  onSelectionChange?: (selectedValue: string[]) => void
  /** Additional Panda CSS class name. */
  className?: string
}

function renderTreeNode(node: TreeViewNode, indexPath: number[]): ReactNode {
  return (
    <ArkTreeView.NodeProvider key={node.id} node={node} indexPath={indexPath}>
      {node.children && node.children.length > 0 ? (
        <Branch>
          <BranchControl>
            <BranchIndicator>
              <ChevronRight className={iconXs} aria-hidden="true" />
            </BranchIndicator>
            <BranchText>
              <Folder className={iconXs} aria-hidden="true" />
              <span>{node.name}</span>
            </BranchText>
          </BranchControl>
          <BranchContent>
            {node.children.map((child, idx) => renderTreeNode(child, [...indexPath, idx]))}
          </BranchContent>
        </Branch>
      ) : (
        <Item>
          <ItemText>
            <File className={iconXs} aria-hidden="true" />
            <span>{node.name}</span>
          </ItemText>
        </Item>
      )}
    </ArkTreeView.NodeProvider>
  )
}

function TreeViewBase({
  nodes,
  label,
  expandedValue,
  defaultExpandedValue,
  selectedValue,
  defaultSelectedValue,
  onExpandedChange,
  onSelectionChange,
  className,
}: TreeViewProps) {
  const collection = useMemo(
    () =>
      createTreeCollection<TreeViewNode>({
        nodeToValue: (node) => node.id,
        nodeToString: (node) => node.name,
        rootNode: { id: "ROOT", name: "", children: nodes },
      }),
    [nodes],
  )

  return (
    <Root
      collection={collection}
      expandedValue={expandedValue}
      defaultExpandedValue={defaultExpandedValue}
      selectedValue={selectedValue}
      defaultSelectedValue={defaultSelectedValue}
      onExpandedChange={
        onExpandedChange ? (details) => onExpandedChange(details.expandedValue) : undefined
      }
      onSelectionChange={
        onSelectionChange ? (details) => onSelectionChange(details.selectedValue) : undefined
      }
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Tree>{collection.rootNode.children?.map((node, idx) => renderTreeNode(node, [idx]))}</Tree>
    </Root>
  )
}

export { createTreeCollection }

export const TreeView = Object.assign(TreeViewBase, {
  Root,
  Label,
  Tree,
  NodeProvider: ArkTreeView.NodeProvider,
  Branch,
  BranchControl,
  BranchIndicator,
  BranchText,
  BranchContent,
  Item,
  ItemText,
})
