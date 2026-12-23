import { createContext, use, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { keyboardScrollClassName, useKeyboardScroll } from '../../hooks/useKeyboardScroll';
import { cn } from '../../lib/cn';
import { Pagination } from '../pagination/Pagination';
import { Skeleton } from '../skeleton/Skeleton';
import {
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  tableClassName,
  type SortDirection,
  type TableHeadProps,
  type TableRowProps,
} from '../table/Table';
import { ColumnResizer, ResizableTable } from './ColumnResizer';

export { resetDataTableColumnWidths } from './ColumnResizer';

export {
  TableCaption as DataTableCaption,
  TableCell as DataTableCell,
  TableEmpty as DataTableEmpty,
  TableFooter as DataTableFooter,
  type TableCellProps as DataTableCellProps,
  type TableEmptyProps as DataTableEmptyProps,
} from '../table/Table';

export type DataTableHeadProps = Omit<TableHeadProps, 'resizer'>;

export type DataTablePage = { total: number; skip: number; limit: number };

export type DataTableDirection = 'asc' | 'desc';

/** The column a table is sorted by and its direction, both `null` when it isn't sorted. */
export type DataTableSorting<Field extends string = string> = {
  sort: Field | null;
  direction: DataTableDirection | null;
};

const unsorted: DataTableSorting = { sort: null, direction: null };

type RowValue = string | number;

type DataTableContextValue = {
  sorting: DataTableSorting;
  onSortingChange?: (sorting: DataTableSorting) => void;
  /** Set with `showCurrent`: the row opened last, and how to change it. */
  current?: { value: RowValue | undefined; open: (value: RowValue) => void };
};

const DataTableContext = createContext<DataTableContextValue>({ sorting: unsorted });

// The row opened last, per table. In memory: it outlives the table while the row's details are shown (the table is
// unmounted, then mounted again on the way back), and is forgotten on reload.
const openedRows = new Map<string, RowValue>();

function useCurrentRow(showCurrent: boolean | string | undefined) {
  const key =
    typeof showCurrent === 'string' ? showCurrent : typeof window === 'undefined' ? '' : window.location.pathname;
  const [value, setValue] = useState(() => openedRows.get(key));
  if (!showCurrent) return undefined;
  return {
    value,
    open: (next: RowValue) => {
      openedRows.set(key, next);
      setValue(next);
    },
  };
}

export type DataTableProps<Field extends string = string> = {
  children: ReactNode;
  /** Current sort: the `field` of a `DataTableSortableHead` and its direction, both `null` when unsorted. */
  sorting?: DataTableSorting<Field>;
  /** Called with the next sort when a sortable head is clicked: ascending, then descending, then unsorted. */
  onSortingChange?: (sorting: DataTableSorting<Field>) => void;
  pagination?: DataTablePage;
  onSkipChange?: (skip: number) => void;
  /** The range left of the pagination. Default: `1–10 of 87`. */
  rangeLabel?: (first: number, last: number, total: number) => ReactNode;
  density?: 'comfortable' | 'compact';
  /**
   * Mark the row opened last, so the user finds it on the way back from its details: pale Flame, and the table
   * scrolls to it.
   * Rows need a `value`. A row counts as opened when it is clicked (if it has an `onClick`) or when a link inside it
   * is followed, including one in its menu. Remembered per page (URL path), or per key when a string is given.
   */
  showCurrent?: boolean | string;
  /**
   * Let the user resize the columns from the right edge of their titles: drag, or double-click to fit. Widths are kept
   * while the table is mounted, and across visits with `storageKey`. Needs a single row of titles, without `colSpan`.
   */
  resizable?: boolean;
  /**
   * With `resizable`: keeps the widths in the browser (localStorage) under this key, one per table (“devices”). They
   * are dropped when the columns change. `resetDataTableColumnWidths(key)` puts the default widths back.
   */
  storageKey?: string;
  /** Accessible name of the resize handles. */
  resizeLabel?: string;
  /** Show a vertical line between the columns. */
  columnBorders?: boolean;
  /** Rows in alternating colors (default). `false` for a table of fields, as in a form. */
  striped?: boolean;
  className?: string;
};

/**
 * A Table for server data: sticky header, sort by column and direction, skip/limit pagination, loading and empty
 * states. Fills its parent's height and scrolls inside: give the parent (a `Panel` with `hx:p-0`) a height.
 */
export function DataTable<Field extends string = string>({
  children,
  sorting = { sort: null, direction: null },
  onSortingChange,
  pagination,
  onSkipChange,
  rangeLabel,
  density = 'comfortable',
  showCurrent,
  resizable = false,
  storageKey,
  resizeLabel = 'Resize column',
  columnBorders = false,
  striped = true,
  className,
}: DataTableProps<Field>) {
  const current = useCurrentRow(showCurrent);
  const scrollRef = useKeyboardScroll<HTMLDivElement>();
  // The heads only know their `field` as a string: the app gives each one a field of its own `Field` type.
  const onChange = onSortingChange as ((sorting: DataTableSorting) => void) | undefined;
  const tableClassNames = cn(
    tableClassName,
    'hx:whitespace-nowrap hx:has-data-empty:h-full',
    !striped && 'hx-table-plain',
    // Shadows, because borders don't stick with the header; the titles' short lines run the full height.
    columnBorders && 'hx:[&_td+td]:shadow-[inset_1px_0_0_var(--hx-border)] hx:[&_th+th]:before:inset-y-0',
  );
  return (
    <DataTableContext value={{ sorting, onSortingChange: onChange, current }}>
      {/* Clips the sticky header inside the rounded corners. */}
      <div
        className={cn('hx:flex hx:size-full hx:min-h-0 hx:flex-col hx:overflow-hidden hx:rounded-[inherit]', className)}
      >
        {/* Relative: the rows' sr-only labels are absolute, and would otherwise make the page scroll past the table. */}
        {/* Its padding sets the rows 8px from the panel's sides and bottom; the header sticks at its top edge. */}
        <div
          ref={scrollRef}
          className={cn(
            'hx:@container hx:relative hx:min-h-0 hx:flex-1 hx:overflow-auto hx:overscroll-contain hx:rounded-t-[inherit] hx:px-2 hx:pb-2',
            keyboardScrollClassName,
          )}
        >
          {resizable ? (
            <ResizableTable label={resizeLabel} density={density} className={tableClassNames} storageKey={storageKey}>
              {children}
            </ResizableTable>
          ) : (
            <table data-density={density} className={tableClassNames}>
              {children}
            </table>
          )}
        </div>
        {pagination && onSkipChange && (
          <DataTablePagination {...pagination} onSkipChange={onSkipChange} rangeLabel={rangeLabel} />
        )}
      </div>
    </DataTableContext>
  );
}

export function DataTableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return (
    <TableHeader
      className={cn(
        // Sticky on the whole thead, not each th, so the header is one surface without seams. Its rule is an inset
        // shadow on the cells (index.css): borders don't stick, and WebKit draws no shadow on a thead.
        'hx:sticky hx:top-0 hx:z-10',
        className,
      )}
      {...props}
    />
  );
}

export function DataTableHead(props: DataTableHeadProps) {
  return <TableHead {...props} resizer={<ColumnResizer />} />;
}

export type DataTableRowProps = TableRowProps & {
  /** Identifies the row for `showCurrent` on the table, such as the record's id. */
  value?: RowValue;
};

export function DataTableRow({ value, current, onClickCapture, ...props }: DataTableRowProps) {
  const table = use(DataTableContext).current;
  const tracked = table !== undefined && value !== undefined;

  function handleClickCapture(event: MouseEvent<HTMLTableRowElement>) {
    onClickCapture?.(event);
    if (!tracked) return;
    // Capture, so a cell that stops the click (a menu) still lets the row see a link being followed. React events
    // also arrive from popups portaled out of the row, such as its menu.
    const target = event.target as Element;
    const followsLink = target.closest('a[href]') !== null;
    const opensRow =
      props.onClick !== undefined && !target.closest('button, a, input, select, textarea, label, [role=menuitem]');
    if (followsLink || opensRow) table.open(value);
  }

  return (
    <TableRow current={current ?? (tracked && table.value === value)} onClickCapture={handleClickCapture} {...props} />
  );
}

/** Cycles the sort on `field`: ascending → descending → unsorted; another field starts ascending. */
export function nextSorting<Field extends string>(
  { sort, direction }: DataTableSorting<Field>,
  field: Field,
): DataTableSorting<Field> {
  if (sort !== field) return { sort: field, direction: 'asc' };
  if (direction !== 'desc') return { sort: field, direction: 'desc' };
  return { sort: null, direction: null };
}

export type DataTableSortableHeadProps = Omit<DataTableHeadProps, 'sortDirection' | 'onSort'> & {
  field: string;
};

export function DataTableSortableHead({ field, ...props }: DataTableSortableHeadProps) {
  const { sorting, onSortingChange } = use(DataTableContext);
  const direction: SortDirection =
    sorting.sort !== field ? 'none' : sorting.direction === 'desc' ? 'descending' : 'ascending';
  return (
    <DataTableHead {...props} sortDirection={direction} onSort={() => onSortingChange?.(nextSorting(sorting, field))} />
  );
}

export type DataTableBodyProps = Omit<ComponentProps<'tbody'>, 'children'> & {
  colSpan: number;
  isPending?: boolean;
  isEmpty?: boolean;
  emptyText?: ReactNode;
  pendingRows?: number;
  children?: ReactNode;
};

export function DataTableBody({
  colSpan,
  isPending,
  isEmpty,
  emptyText = 'No results.',
  pendingRows = 5,
  children,
  ...props
}: DataTableBodyProps) {
  let content = children;
  if (isPending) {
    content = Array.from({ length: pendingRows }, (_, i) => (
      <TableRow key={i} aria-hidden="true">
        {Array.from({ length: colSpan }, (_, j) => (
          <TableCell key={j}>
            <Skeleton className="hx:w-full hx:max-w-40" />
          </TableCell>
        ))}
      </TableRow>
    ));
  } else if (isEmpty) {
    content = (
      <tr data-empty className="hx:h-full">
        <td colSpan={colSpan} className="hx:h-24 hx:p-0 hx:text-center hx:text-14 hx:text-fg-secondary">
          {/* As wide as the visible area and stuck to it: centered even when the table scrolls sideways. */}
          <div className="hx:sticky hx:left-0 hx:w-[100cqw] hx:px-4 hx:whitespace-normal hx:in-data-measuring:w-0">
            {emptyText}
          </div>
        </td>
      </tr>
    );
  }
  return (
    <tbody aria-busy={isPending || undefined} {...props}>
      {content}
    </tbody>
  );
}

type DataTablePaginationProps = DataTablePage & {
  onSkipChange: (skip: number) => void;
  rangeLabel?: (first: number, last: number, total: number) => ReactNode;
};

const defaultRangeLabel = (first: number, last: number, total: number) => (
  <>
    <span className="hx:type-data">
      {first}–{last}
    </span>{' '}
    of <span className="hx:type-data">{total}</span>
  </>
);

function DataTablePagination({
  total,
  skip,
  limit,
  onSkipChange,
  rangeLabel = defaultRangeLabel,
}: DataTablePaginationProps) {
  if (total === 0 || limit <= 0) return null;
  const first = skip + 1;
  const last = Math.min(skip + limit, total);
  return (
    <div className="hx:flex hx:shrink-0 hx:items-center hx:justify-between hx:gap-4 hx:border-t hx:border-border hx:px-4 hx:py-2">
      <span className="hx:text-13 hx:text-fg-secondary">{rangeLabel(first, last, total)}</span>
      <Pagination
        page={Math.floor(skip / limit) + 1}
        totalPages={Math.ceil(total / limit)}
        onPageChange={(page) => onSkipChange((page - 1) * limit)}
      />
    </div>
  );
}
