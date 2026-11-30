import { css } from 'styled-system/css';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronRight, FileCode2, Folder } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { TreeView, createTreeCollection } from './tree-view';

interface FileNode {
  id: string;
  name: string;
  children?: FileNode[];
}

const fileCollection = createTreeCollection<FileNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'shared-ui',
        name: 'src/shared/ui',
        children: [
          { id: 'button', name: 'button/button.tsx' },
          { id: 'dialog', name: 'dialog/dialog.tsx' },
        ],
      },
      { id: 'panda-config', name: 'panda.config.ts' },
    ],
  },
});

function FileTreeNode({ node, indexPath }: { node: FileNode; indexPath: number[] }) {
  return (
    <TreeView.NodeProvider node={node} indexPath={indexPath}>
      {node.children ? (
        <TreeView.Branch>
          <TreeView.BranchControl>
            <TreeView.BranchIndicator>
              <ChevronRight className={css({ h: '3.5', w: '3.5' })} aria-hidden="true" />
            </TreeView.BranchIndicator>
            <Folder
              className={css({ h: '3.5', w: '3.5', color: 'accent.default' })}
              aria-hidden="true"
            />
            <TreeView.BranchText>{node.name}</TreeView.BranchText>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            {node.children.map((child, index) => (
              <FileTreeNode key={child.id} node={child} indexPath={[...indexPath, index]} />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item>
          <FileCode2
            className={css({ h: '3.5', w: '3.5', color: 'fg.muted' })}
            aria-hidden="true"
          />
          <TreeView.ItemText>{node.name}</TreeView.ItemText>
        </TreeView.Item>
      )}
    </TreeView.NodeProvider>
  );
}

const meta: Meta = {
  title: 'DesignSystem/Navigation/TreeView',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const ExpandDirectoryBranch: Story = {
  render: () => (
    <div className={css({ maxW: 'xs' })}>
      <TreeView.Root collection={fileCollection}>
        <TreeView.Label>Design System Files</TreeView.Label>
        <TreeView.Tree>
          {fileCollection.rootNode.children?.map((node, index) => (
            <FileTreeNode key={node.id} node={node} indexPath={[index]} />
          ))}
        </TreeView.Tree>
      </TreeView.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('src/shared/ui'));
    await expect(await canvas.findByText('button/button.tsx')).toBeVisible();
  },
};
