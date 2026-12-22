import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ellipsis, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { formatAmount, formatDate } from '../../lib/swiss';
import { Badge, type BadgeProps } from '../badge/Badge';
import { Button } from '../button/Button';
import { Input } from '../input/Input';
import { Panel } from '../panel/Panel';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  DataTableSortableHead,
  type DataTablePage,
  type DataTableSorting,
  resetDataTableColumnWidths,
} from './DataTable';

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Fake paginated API (search, sort and direction, skip, limit).
// ---------------------------------------------------------------------------
type Status = 'Draft' | 'Sent' | 'Accepted' | 'Declined';
type Quote = { id: number; title: string; client: string; date: string; total: number; status: Status };

const clients = [
  'Banque Cantonale',
  'Helvetia Services',
  'Alpina Logistique',
  'Romandie Santé',
  'Léman Immobilier',
  'Jura Énergie',
];
const statuses: Status[] = ['Draft', 'Sent', 'Accepted', 'Declined'];
const subjects = [
  'Website redesign',
  'Annual maintenance',
  'Security audit',
  'Cloud migration',
  'Team training',
  'Mobile app',
  'Accounting platform migration to the cloud with staff onboarding and support',
];

const allQuotes: Quote[] = Array.from({ length: 87 }, (_, i) => ({
  id: 1000 + i,
  title: `${subjects[i % subjects.length]} ${Math.floor(i / subjects.length) + 1}`,
  client: clients[(i * 7) % clients.length],
  date: new Date(Date.UTC(2026, 0, 1 + ((i * 37) % 270))).toISOString().slice(0, 10),
  total: Math.round(((i * 7919) % 48000) + 1200),
  status: statuses[(i * 3) % statuses.length],
}));

type Query = { search: string; sorting: DataTableSorting<keyof Quote>; skip: number; limit: number };

function fetchQuotes({ search, sorting, skip, limit }: Query): Promise<DataTablePage & { results: Quote[] }> {
  let rows = allQuotes.filter((q) => `${q.title} ${q.client}`.toLowerCase().includes(search.toLowerCase()));
  if (sorting.sort) {
    const desc = sorting.direction === 'desc';
    const key = sorting.sort;
    rows = [...rows].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (desc ? -1 : 1));
  }
  return new Promise((resolve) =>
    setTimeout(() => resolve({ results: rows.slice(skip, skip + limit), total: rows.length, skip, limit }), 600),
  );
}

/** Minimal stand-in for a query hook (TanStack Query, SWR…). */
function useQuotes({ search, sorting, skip, limit }: Query) {
  const key = JSON.stringify([search, sorting, skip, limit]);
  // The previous page stays displayed while the next one loads; pending until the result matches the query.
  const [result, setResult] = useState<{ key: string; data: Awaited<ReturnType<typeof fetchQuotes>> }>();
  useEffect(() => {
    let active = true;
    fetchQuotes({ search, sorting, skip, limit }).then((data) => {
      if (active) setResult({ key, data });
    });
    return () => {
      active = false;
    };
  }, [key, search, sorting, skip, limit]);
  return { data: result?.data, isPending: result?.key !== key };
}

const statusVariant: Record<Status, BadgeProps['variant']> = {
  Draft: 'neutral',
  Sent: 'info',
  Accepted: 'success',
  Declined: 'danger',
};

/**
 * Server-side search, sorting and pagination, with loading rows and an empty state. Click a row: it turns pale Flame
 * (`showCurrent`) and stays so on the way back from its details. In an app, `search`, `sort`, `direction` and `skip` usually live in the URL.
 */
export const ServerSide: Story = {
  args: { children: null },
  render: function ServerSideStory() {
    const [search, setSearch] = useState('');
    const [sorting, setSorting] = useState<DataTableSorting<keyof Quote>>({ sort: 'date', direction: 'desc' });
    const [skip, setSkip] = useState(0);
    const debouncedSearch = useDebouncedValue(search, 300);
    const { data, isPending } = useQuotes({ search: debouncedSearch, sorting, skip, limit: 10 });
    const quotes = data?.results ?? [];

    return (
      <div className="hx:flex hx:h-[640px] hx:max-w-5xl hx:flex-col hx:gap-3">
        <Panel className="hx:p-3">
          <Input
            type="search"
            startIcon={<Search />}
            placeholder="Search for a quote or a client…"
            aria-label="Search quotes"
            className="hx:max-w-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSkip(0);
            }}
          />
        </Panel>
        <Panel className="hx:min-h-0 hx:flex-1 hx:p-0">
          <DataTable
            sorting={sorting}
            onSortingChange={(next) => {
              setSorting(next);
              setSkip(0);
            }}
            pagination={data}
            onSkipChange={setSkip}
            rangeLabel={(first, last, total) => (
              <>
                <span className="hx:type-data">
                  {first}–{last}
                </span>{' '}
                of <span className="hx:type-data">{total}</span> quotes
              </>
            )}
            showCurrent="quotes-story"
          >
            <DataTableHeader>
              <DataTableRow>
                <DataTableSortableHead field="title">Title</DataTableSortableHead>
                <DataTableSortableHead field="client">Client</DataTableSortableHead>
                <DataTableSortableHead field="date">Date</DataTableSortableHead>
                <DataTableSortableHead field="total" align="right">
                  Total incl. VAT (CHF)
                </DataTableSortableHead>
                <DataTableSortableHead field="status">Status</DataTableSortableHead>
                <DataTableHead className="hx:w-12">
                  <span className="hx:sr-only">Actions</span>
                </DataTableHead>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody
              colSpan={6}
              isPending={isPending}
              isEmpty={quotes.length === 0}
              emptyText={`No quote matches “${debouncedSearch}”.`}
            >
              {quotes.map((q) => (
                <DataTableRow key={q.id} value={q.id} onClick={() => {}}>
                  <DataTableCell className="hx:max-w-80 hx:truncate">{q.title}</DataTableCell>
                  <DataTableCell className="hx:font-medium">{q.client}</DataTableCell>
                  <DataTableCell className="hx:type-data">{formatDate(q.date)}</DataTableCell>
                  <DataTableCell align="right" className="hx:type-data">
                    {formatAmount(q.total, { currency: null })}
                  </DataTableCell>
                  <DataTableCell>
                    <Badge variant={statusVariant[q.status]}>{q.status}</Badge>
                  </DataTableCell>
                  <DataTableCell className="hx:px-2 hx:py-1">
                    <Button variant="ghost" size="sm" iconOnly startIcon={<Ellipsis />}>
                      Actions for {q.title}
                    </Button>
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
        </Panel>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText('1–10')).toBeInTheDocument(), { timeout: 3000 });
    const totalHeader = canvas.getByRole('columnheader', { name: /total/i });
    await userEvent.click(within(totalHeader).getByRole('button'));
    await expect(totalHeader).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await waitFor(() => expect(canvas.getByText('11–20')).toBeInTheDocument(), { timeout: 3000 });
  },
};

/** Placeholder rows while the first page loads. */
export const Loading: Story = {
  args: { children: null },
  render: () => (
    <Panel className="hx:h-80 hx:max-w-3xl hx:p-0">
      <DataTable>
        <DataTableHeader>
          <DataTableRow>
            <DataTableHead>Title</DataTableHead>
            <DataTableHead>Client</DataTableHead>
            <DataTableHead align="right">Total incl. VAT (CHF)</DataTableHead>
          </DataTableRow>
        </DataTableHeader>
        <DataTableBody colSpan={3} isPending />
      </DataTable>
    </Panel>
  ),
};

export const Empty: Story = {
  args: { children: null },
  render: () => (
    <Panel className="hx:h-64 hx:max-w-3xl hx:p-0">
      <DataTable>
        <DataTableHeader>
          <DataTableRow>
            <DataTableHead>Title</DataTableHead>
            <DataTableHead>Client</DataTableHead>
            <DataTableHead align="right">Total incl. VAT (CHF)</DataTableHead>
          </DataTableRow>
        </DataTableHeader>
        <DataTableBody colSpan={3} isEmpty emptyText="No quote yet. Create the first one from a client." />
      </DataTable>
    </Panel>
  ),
};

/**
 * `storageKey`: the widths come back on the next visit (resize a column, then reload the story). They are dropped when
 * the columns change. `resetDataTableColumnWidths(key)` puts the default widths back, for a “Reset the columns”
 * command.
 */
export const RememberedWidths: Story = {
  args: { children: null },
  render: () => (
    <div className="hx:flex hx:max-w-3xl hx:flex-col hx:items-start hx:gap-3">
      <Button variant="ghost" size="sm" onClick={() => resetDataTableColumnWidths('story-quotes')}>
        Reset the columns
      </Button>
      <Panel className="hx:h-80 hx:w-full hx:p-0">
        <DataTable resizable storageKey="story-quotes" columnBorders>
          <DataTableHeader>
            <DataTableRow>
              <DataTableHead>Title</DataTableHead>
              <DataTableHead>Client</DataTableHead>
              <DataTableHead align="right">Total incl. VAT (CHF)</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody colSpan={3}>
            {allQuotes.slice(0, 10).map((q) => (
              <DataTableRow key={q.id}>
                <DataTableCell className="hx:max-w-80 hx:truncate">{q.title}</DataTableCell>
                <DataTableCell>{q.client}</DataTableCell>
                <DataTableCell align="right" className="hx:type-data">
                  {formatAmount(q.total, { currency: null })}
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTable>
      </Panel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Reset the columns' }));
    await expect(window.localStorage.getItem('story-quotes-columns')).toBeNull();
    const [title] = canvas.getAllByRole('columnheader');
    const handle = within(title).getByRole('button', { name: 'Resize column' });
    handle.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(window.localStorage.getItem('story-quotes-columns')).not.toBeNull());
    const stored = JSON.parse(window.localStorage.getItem('story-quotes-columns')!);
    await expect(stored.columns).toBe('Title|Client|Total incl. VAT (CHF)');
    await expect(stored.widths).toHaveLength(3);
    await userEvent.click(canvas.getByRole('button', { name: 'Reset the columns' }));
    await expect(window.localStorage.getItem('story-quotes-columns')).toBeNull();
    await waitFor(() => expect(canvasElement.querySelector('colgroup')).toBeNull());
  },
};

/**
 * Drag the right edge of a title, or double-click it to fit the content. With the keyboard, focus it and press the left
 * and right arrows, or Enter to fit. Long values are truncated.
 * `columnBorders` shows where the columns meet.
 */
export const Resizable: Story = {
  args: { children: null },
  render: () => (
    <Panel className="hx:h-80 hx:max-w-3xl hx:p-0">
      <DataTable resizable columnBorders>
        <DataTableHeader>
          <DataTableRow>
            <DataTableSortableHead field="title">Title</DataTableSortableHead>
            <DataTableHead>Client</DataTableHead>
            <DataTableHead align="right">Total incl. VAT (CHF)</DataTableHead>
          </DataTableRow>
        </DataTableHeader>
        <DataTableBody colSpan={3}>
          {allQuotes.slice(0, 10).map((q) => (
            <DataTableRow key={q.id}>
              <DataTableCell className="hx:max-w-80 hx:truncate">{q.title}</DataTableCell>
              <DataTableCell>{q.client}</DataTableCell>
              <DataTableCell align="right" className="hx:type-data">
                {formatAmount(q.total, { currency: null })}
              </DataTableCell>
            </DataTableRow>
          ))}
        </DataTableBody>
      </DataTable>
    </Panel>
  ),
  play: async ({ canvasElement }) => {
    const [title, client] = within(canvasElement).getAllByRole('columnheader');
    const handle = within(title).getByRole('button', { name: 'Resize column' });

    const titleWidth = title.offsetWidth;
    const clientWidth = client.offsetWidth;
    const { right, top } = handle.getBoundingClientRect();
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: handle, coords: { clientX: right, clientY: top } },
      { target: handle, coords: { clientX: right + 200, clientY: top } },
      { keys: '[/MouseLeft]', target: handle },
    ]);
    await expect(title.offsetWidth).toBeGreaterThan(titleWidth + 180);
    await expect(Math.abs(client.offsetWidth - clientWidth)).toBeLessThan(5);
    await expect(title).toHaveAttribute('aria-sort', 'none');

    const draggedWidth = title.offsetWidth;
    handle.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(title.offsetWidth).toBeLessThan(draggedWidth);
  },
};
