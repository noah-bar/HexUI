import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { SortIcon } from '../../lib/icons';

export type TableProps = ComponentProps<'table'> & {
  /** `compact` for dense back-office screens. */
  density?: 'comfortable' | 'compact';
};

/**
 * No surface of its own: put it in a `Panel` with `hx:p-0`. Wide tables scroll horizontally. Set amounts, dates and
 * references in `hx:type-data` (IBM Plex Mono) and right-align amounts.
 */
export function Table({ density = 'comfortable', className, ...props }: TableProps) {
  return (
    <div className="hx:w-full hx:overflow-x-auto">
      <table data-density={density} className={cn(tableClassName, className)} {...props} />
    </div>
  );
}

/** @internal Shared with DataTable. */
export const tableClassName =
  'hx:group/table hx:w-full hx:caption-bottom hx:border-collapse hx:text-start hx:text-14 hx:text-fg hx:tabular-nums';

/** White with muted titles in light; a band one step above the surface in dark; over a quiet rule. */
export function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return <thead className={cn('hx:bg-table-head hx:text-table-head-fg', className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody className={cn(className)} {...props} />;
}

/** Totals: a stronger line above, semibold, no background (like the header). */
export function TableFooter({ className, ...props }: ComponentProps<'tfoot'>) {
  return <tfoot className={cn('hx:border-t hx:border-border-strong hx:font-semibold', className)} {...props} />;
}

export type TableRowProps = ComponentProps<'tr'> & {
  selected?: boolean;
  /** The row the user opened last, such as the one whose details were just shown: a Flame bar on its left edge. */
  current?: boolean;
};

export function TableRow({ selected, current, className, ...props }: TableRowProps) {
  return (
    <tr
      aria-selected={selected || undefined}
      data-selected={selected || undefined}
      aria-current={current || undefined}
      data-current={current || undefined}
      className={cn(
        'hx:border-t hx:border-border hx:transition-colors hx:duration-100',
        props.onClick && 'hx:cursor-pointer',
        'hx:[tbody>&]:hover:bg-surface-hover',
        'hx:data-selected:bg-surface-selected hx:[tbody>&]:data-selected:hover:bg-primary-soft-hover',
        // Under the header, its own rule (the band's color in light, the border color in dark); the first body row drops its own.
        'hx:[thead>&]:border-t-0 hx:[thead>&]:border-b hx:[thead>&]:border-table-head-rule hx:[tbody>&]:first:border-t-0',
        // A row can't draw a border on one side in a collapsed table: the first cell draws the bar, inside.
        'hx:data-current:[&>td:first-child]:shadow-[inset_3px_0_0_var(--hx-accent)]',
        className,
      )}
      {...props}
    />
  );
}

type Align = 'left' | 'center' | 'right';

const alignClassNames: Record<Align, string> = {
  left: 'hx:text-start',
  center: 'hx:text-center',
  right: 'hx:text-end',
};

const cellPadding =
  'hx:px-4 hx:py-3 hx:group-data-[density=compact]/table:px-3 hx:group-data-[density=compact]/table:py-1.5';

export type SortDirection = 'ascending' | 'descending' | 'none';

export type TableHeadProps = ComponentProps<'th'> & {
  align?: Align;
  /** Makes the column sortable. */
  sortDirection?: SortDirection;
  onSort?: () => void;
  /** @internal DataTable's resize handle, outside the sort button. */
  resizer?: ReactNode;
};

/** Column title: 12px uppercase, semibold, in the header's color. */
export function TableHead({
  align = 'left',
  sortDirection,
  onSort,
  resizer,
  className,
  children,
  ...props
}: TableHeadProps) {
  const sortable = sortDirection !== undefined;
  return (
    <th
      scope="col"
      aria-sort={sortable ? sortDirection : undefined}
      className={cn(
        cellPadding,
        'hx:h-10 hx:py-2.5 hx:type-label hx:font-semibold hx:whitespace-nowrap hx:group-data-[density=compact]/table:h-8',
        alignClassNames[align],
        resizer && 'hx:relative',
        className,
      )}
      {...props}
    >
      {sortable ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            'hx:-mx-1.5 hx:inline-flex hx:items-center hx:gap-1 hx:align-middle hx:rounded-xs hx:px-1.5 hx:py-0.5 hx:uppercase',
            'hx:cursor-pointer hx:hover:bg-table-head-hover hx:focus-ring',
            align === 'right' && 'hx:flex-row-reverse',
          )}
        >
          {children}
          <SortIcon
            direction={sortDirection}
            className={cn('hx:size-3.5', sortDirection !== 'none' && 'hx:text-accent')}
          />
        </button>
      ) : (
        children
      )}
      {resizer}
    </th>
  );
}

export type TableCellProps = ComponentProps<'td'> & {
  align?: Align;
};

export function TableCell({ align = 'left', className, ...props }: TableCellProps) {
  return <td className={cn(cellPadding, 'hx:align-middle', alignClassNames[align], className)} {...props} />;
}

export function TableCaption({ className, ...props }: ComponentProps<'caption'>) {
  return <caption className={cn('hx:px-4 hx:py-3 hx:text-start hx:text-12 hx:text-fg-muted', className)} {...props} />;
}

export type TableEmptyProps = {
  colSpan: number;
  children: ReactNode;
};

export function TableEmpty({ colSpan, children }: TableEmptyProps) {
  return (
    <tr className="hx:border-t hx:border-border hx:[tbody>&]:first:border-t-0">
      <td colSpan={colSpan} className="hx:px-4 hx:py-12 hx:text-center hx:text-14 hx:text-fg-muted">
        {children}
      </td>
    </tr>
  );
}
