import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleCheck, Clock, TriangleAlert } from 'lucide-react';
import { formatAmount } from '../../lib/swiss';
import { Panel } from '../panel/Panel';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/Table';
import { Badge, type BadgeProps } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Draft', variant: 'neutral' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'brand', 'info', 'success', 'warning', 'danger', 'purple'],
    },
    dot: { control: 'boolean' },
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.bare ? (
        <Story />
      ) : (
        <Panel className="hx:w-fit hx:p-5">
          <Story />
        </Panel>
      ),
  ],
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-2">
      <Badge variant="neutral">Draft</Badge>
      <Badge variant="info">Sent</Badge>
      <Badge variant="brand">Accepted</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Overdue</Badge>
      <Badge variant="purple">In review</Badge>
    </div>
  ),
};

/** `dot`: a hexagon, never a circle. */
export const WithDot: Story = {
  render: () => (
    <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-2">
      <Badge variant="success" dot>
        Online
      </Badge>
      <Badge variant="warning" dot>
        Maintenance
      </Badge>
      <Badge variant="danger" dot>
        Offline
      </Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-2">
      <Badge variant="success">
        <CircleCheck /> Approved
      </Badge>
      <Badge variant="warning">
        <Clock /> To review
      </Badge>
      <Badge variant="danger">
        <TriangleAlert /> Blocked
      </Badge>
    </div>
  ),
};

const invoices: { id: string; client: string; amount: number; status: string; variant: BadgeProps['variant'] }[] = [
  { id: 'F-2026-1042', client: 'Banque Cantonale', amount: 12480, status: 'Paid', variant: 'success' },
  { id: 'F-2026-1043', client: 'Helvetia Services', amount: 3950.5, status: 'Sent', variant: 'info' },
  { id: 'F-2026-1044', client: 'Alpina Logistique', amount: 7210, status: 'Pending', variant: 'warning' },
  { id: 'F-2026-1045', client: 'Romandie Santé', amount: 18452.9, status: 'Overdue', variant: 'danger' },
  { id: 'F-2026-1046', client: 'Léman Immobilier', amount: 1200, status: 'Draft', variant: 'neutral' },
];

/** In a table, where badges are used most. */
export const InATable: Story = {
  parameters: { bare: true },
  render: () => (
    <Panel className="hx:max-w-2xl hx:p-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Client</TableHead>
            <TableHead align="right">Amount (CHF)</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv.id}>
              <TableCell className="hx:type-data">{inv.id}</TableCell>
              <TableCell className="hx:font-medium">{inv.client}</TableCell>
              <TableCell align="right" className="hx:type-data">
                {formatAmount(inv.amount, { currency: null })}
              </TableCell>
              <TableCell>
                <Badge variant={inv.variant}>{inv.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  ),
};
