import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ellipsis } from 'lucide-react';
import { useMemo, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { cn } from '../../lib/cn';
import { formatAmount, formatDate } from '../../lib/swiss';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { Panel } from '../panel/Panel';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type SortDirection,
} from './Table';

const meta = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

type Status = 'Paid' | 'Sent' | 'Pending' | 'Overdue' | 'Draft';
type Invoice = { id: string; client: string; date: string; amount: number; status: Status };

const invoices: Invoice[] = [
  { id: 'F-2026-1042', client: 'Banque Cantonale', date: '2026-09-02', amount: 12480, status: 'Paid' },
  { id: 'F-2026-1043', client: 'Helvetia Services', date: '2026-09-05', amount: 3950.5, status: 'Sent' },
  { id: 'F-2026-1044', client: 'Alpina Logistique', date: '2026-09-11', amount: 7210, status: 'Pending' },
  { id: 'F-2026-1045', client: 'Romandie Santé', date: '2026-09-14', amount: 18452.9, status: 'Overdue' },
  { id: 'F-2026-1046', client: 'Léman Immobilier', date: '2026-09-20', amount: 1200, status: 'Draft' },
  { id: 'F-2026-1047', client: 'Jura Énergie', date: '2026-09-27', amount: 5640.25, status: 'Paid' },
];

const amount = (n: number) => formatAmount(n, { currency: null });

/** A hexagonal dot (no circles in hex-ui) and the status in words: color is never the only signal. */
function StatusDot({ status }: { status: Status }) {
  const color: Record<Status, string> = {
    Paid: 'hx:bg-success',
    Sent: 'hx:bg-info',
    Pending: 'hx:bg-warning',
    Overdue: 'hx:bg-error',
    Draft: 'hx:bg-fg-muted',
  };
  return (
    <span className="hx:inline-flex hx:items-center hx:gap-2">
      <span aria-hidden="true" className={cn('hx:w-2.5 hx:shape-hex hx:aspect-hex', color[status])} />
      {status}
    </span>
  );
}

export const Default: Story = {
  render: (args) => (
    <Panel className="hx:max-w-3xl hx:p-0">
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Date</TableHead>
            <TableHead align="right">Amount (CHF)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 4).map((inv) => (
            <TableRow key={inv.id}>
              <TableCell className="hx:type-data">{inv.id}</TableCell>
              <TableCell className="hx:font-medium">{inv.client}</TableCell>
              <TableCell className="hx:type-data">{formatDate(inv.date)}</TableCell>
              <TableCell align="right" className="hx:type-data">
                {amount(inv.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  ),
};

type SortKey = 'client' | 'date' | 'amount';

/** Sorting, row selection, statuses, row actions and a total: a typical business list. */
export const Complete: Story = {
  render: function CompleteStory(args) {
    const [sort, setSort] = useState<{ key: SortKey; dir: SortDirection }>({ key: 'date', dir: 'descending' });
    const [selected, setSelected] = useState<string[]>([]);

    const rows = useMemo(() => {
      const sorted = [...invoices].sort((a, b) => (a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0));
      return sort.dir === 'descending' ? sorted.reverse() : sorted;
    }, [sort]);

    const dirFor = (key: SortKey): SortDirection => (sort.key === key ? sort.dir : 'none');
    const toggleSort = (key: SortKey) =>
      setSort((s) => ({ key, dir: s.key === key && s.dir === 'ascending' ? 'descending' : 'ascending' }));

    const all = selected.length === rows.length;
    const total = rows.reduce((sum, r) => sum + r.amount, 0);

    return (
      <Panel className="hx:max-w-4xl hx:p-0">
        <Table {...args}>
          <TableHeader>
            <TableRow>
              <TableHead className="hx:w-10 hx:pe-0">
                <Checkbox
                  aria-label="Select all"
                  checked={all}
                  indeterminate={selected.length > 0 && !all}
                  onCheckedChange={(checked) => setSelected(checked ? rows.map((r) => r.id) : [])}
                />
              </TableHead>
              <TableHead>No.</TableHead>
              <TableHead sortDirection={dirFor('client')} onSort={() => toggleSort('client')}>
                Client
              </TableHead>
              <TableHead sortDirection={dirFor('date')} onSort={() => toggleSort('date')}>
                Date
              </TableHead>
              <TableHead align="right" sortDirection={dirFor('amount')} onSort={() => toggleSort('amount')}>
                Amount (CHF)
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hx:w-12">
                <span className="hx:sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((inv) => {
              const isSelected = selected.includes(inv.id);
              return (
                <TableRow key={inv.id} selected={isSelected}>
                  <TableCell className="hx:pe-0">
                    <Checkbox
                      aria-label={`Select ${inv.id}`}
                      checked={isSelected}
                      onCheckedChange={(checked) =>
                        setSelected((s) => (checked ? [...s, inv.id] : s.filter((id) => id !== inv.id)))
                      }
                    />
                  </TableCell>
                  <TableCell className="hx:type-data">{inv.id}</TableCell>
                  <TableCell className="hx:font-medium">{inv.client}</TableCell>
                  <TableCell className="hx:type-data">{formatDate(inv.date)}</TableCell>
                  <TableCell align="right" className="hx:type-data">
                    {amount(inv.amount)}
                  </TableCell>
                  <TableCell>
                    <StatusDot status={inv.status} />
                  </TableCell>
                  <TableCell className="hx:px-2 hx:py-1">
                    <Button variant="ghost" size="sm" iconOnly startIcon={<Ellipsis />}>
                      Actions for {inv.id}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4}>
                {selected.length > 0 ? `${selected.length} invoice(s) selected` : `${rows.length} invoices`}
              </TableCell>
              <TableCell align="right" className="hx:type-data">
                {amount(total)}
              </TableCell>
              <TableCell colSpan={2} />
            </TableRow>
          </TableFooter>
        </Table>
      </Panel>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const amountHeader = canvas.getByRole('columnheader', { name: /amount/i });
    await userEvent.click(within(amountHeader).getByRole('button'));
    await expect(amountHeader).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Select all' }));
    await expect(canvas.getByText('6 invoice(s) selected')).toBeInTheDocument();
  },
};

/** `current`: the row whose details were opened last stays pale Flame. */
export const CurrentRow: Story = {
  render: (args) => (
    <Panel className="hx:max-w-3xl hx:p-0">
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Client</TableHead>
            <TableHead align="right">Amount (CHF)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 4).map((inv, i) => (
            <TableRow key={inv.id} current={i === 1}>
              <TableCell className="hx:type-data">{inv.id}</TableCell>
              <TableCell className="hx:font-medium">{inv.client}</TableCell>
              <TableCell align="right" className="hx:type-data">
                {amount(inv.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  ),
};

/** `density="compact"` for dense back-office screens. */
export const Compact: Story = {
  args: { density: 'compact' },
  render: Default.render,
};

/** `striped={false}`: plain rows, for a table of fields in a form, where the fields already mark each row. */
export const Unstriped: Story = {
  args: { striped: false },
  render: Default.render,
};

export const Empty: Story = {
  render: (args) => (
    <Panel className="hx:max-w-3xl hx:p-0">
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Client</TableHead>
            <TableHead align="right">Amount (CHF)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableEmpty colSpan={3}>No invoice matches your filters.</TableEmpty>
        </TableBody>
      </Table>
    </Panel>
  ),
};

/** Wide tables scroll horizontally inside the Panel; the caption describes the data. */
export const WideWithCaption: Story = {
  render: (args) => (
    <Panel className="hx:max-w-xl hx:p-0">
      <Table {...args}>
        <TableCaption>Monthly revenue per client, in CHF.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Client</TableHead>
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'].map((m) => (
              <TableHead key={m} align="right">
                {m}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 4).map((inv, r) => (
            <TableRow key={inv.id}>
              <TableCell className="hx:font-medium hx:whitespace-nowrap">{inv.client}</TableCell>
              {Array.from({ length: 9 }, (_, i) => (
                <TableCell key={i} align="right" className="hx:type-data">
                  {formatAmount((r + 2) * 1137 + i * 412, { currency: null, decimals: 0 })}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  ),
};

/** Tab reaches a wide table to scroll it with the arrows, unless its content already takes the focus. */
export const KeyboardScroll: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      {WideWithCaption.render?.(args, {} as never)}
      <Panel className="hx:max-w-40 hx:p-0">
        <Table {...args}>
          <TableBody>
            <TableRow onClick={() => {}}>
              <TableCell className="hx:whitespace-nowrap">A row that opens takes the focus itself</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Panel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [wide, clickable] = within(canvasElement).getAllByRole('table');
    await userEvent.tab();
    await expect(wide.parentElement).toHaveFocus();
    await userEvent.tab();
    await expect(within(clickable).getByRole('row')).toHaveFocus();
    await expect(clickable.parentElement).not.toHaveAttribute('tabindex');
  },
};
