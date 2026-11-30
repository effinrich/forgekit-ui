import{n as e}from"./rolldown-runtime-sJBDdmOt.js";var t;function n(){return(n=e((()=>{t=`import type { ReactNode } from 'react';
import type { TreeNode } from '@ark-ui/react/collection';
import { TreeView as ArkTreeView, createTreeCollection } from '@ark-ui/react/tree-view';
import { cx, sva } from 'styled-system/css';
import { createSlotRecipeContext } from 'styled-system/jsx';
import type { NoInlineStyle } from '../no-inline-style';

export const treeViewRecipe = sva({
  slots: [
    'root',
    'label',
    'tree',
    'branch',
    'branchControl',
    'branchIndicator',
    'branchText',
    'branchContent',
    'item',
    'itemText',
  ],
  base: {
    root: { display: 'flex', flexDirection: 'column', gap: '2', width: '100%' },
    label: { fontSize: 'xs', fontWeight: '600', color: 'fg.muted' },
    tree: {
      bg: 'bg.panel',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.default',
      borderRadius: 'md',
      p: '2',
      fontFamily: 'mono',
      fontSize: 'xs',
    },
    branch: { display: 'flex', flexDirection: 'column' },
    branchControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5',
      px: '2',
      py: '1',
      borderRadius: 'sm',
      color: 'fg.strong',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
    },
    branchIndicator: {
      color: 'fg.muted',
      display: 'inline-flex',
      transition: 'transform 150ms ease',
      '&[data-state="open"]': { transform: 'rotate(90deg)', color: 'accent.hover' },
    },
    branchText: { fontWeight: '600' },
    branchContent: {
      pl: '4',
      borderLeftWidth: '1px',
      borderLeftStyle: 'solid',
      borderLeftColor: 'border.default',
      ml: '2.5',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5',
      px: '2',
      py: '1',
      borderRadius: 'sm',
      color: 'fg.default',
      cursor: 'pointer',
      _hover: { bg: 'bg.subtle' },
      '&[data-selected]': { bg: 'accent.subtle', color: 'accent.hover' },
    },
    itemText: { fontWeight: '400' },
  },
});

const { withRootProvider, withContext } = createSlotRecipeContext(treeViewRecipe);

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

const StyleProvider = withRootProvider(SlotScope);

export type TreeViewRootProps<T extends TreeNode = TreeNode> = NoInlineStyle<
  ArkTreeView.RootProps<T>
>;

function Root<T extends TreeNode>({ className, ...props }: TreeViewRootProps<T>) {
  const classes = treeViewRecipe();
  return (
    <StyleProvider>
      <ArkTreeView.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  );
}

const Label = withContext(ArkTreeView.Label, 'label');
const Tree = withContext(ArkTreeView.Tree, 'tree');
const Branch = withContext(ArkTreeView.Branch, 'branch');
const BranchControl = withContext(ArkTreeView.BranchControl, 'branchControl');
const BranchIndicator = withContext(ArkTreeView.BranchIndicator, 'branchIndicator');
const BranchText = withContext(ArkTreeView.BranchText, 'branchText');
const BranchContent = withContext(ArkTreeView.BranchContent, 'branchContent');
const Item = withContext(ArkTreeView.Item, 'item');
const ItemText = withContext(ArkTreeView.ItemText, 'itemText');

export { createTreeCollection };

export const TreeView = {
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
};
`})))()}n();export{t as default};