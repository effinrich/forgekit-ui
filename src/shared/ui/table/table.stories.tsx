import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Table } from './table';

const rows = [
  { name: 'Button', engine: 'Panda cva', status: 'Ready' },
  { name: 'Dialog', engine: 'Ark UI + sva', status: 'Ready' },
  { name: 'DatePicker', engine: 'Ark UI + sva', status: 'Ready' },
];

const meta: Meta = {
  title: 'DesignSystem/DataDisplay/Table',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const AuditTable: Story = {
  render: () => (
    <Table.Root>
      <Table.Caption>Sample component recipe inventory</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.Header>Component</Table.Header>
          <Table.Header>Engine</Table.Header>
          <Table.Header>Status</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.Cell>{row.name}</Table.Cell>
            <Table.Cell>{row.engine}</Table.Cell>
            <Table.Cell>{row.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('table')).toBeVisible();
    await expect(canvas.getAllByRole('row')).toHaveLength(4);
  },
};
