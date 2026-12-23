import { useEffect, useRef, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { keyboardScrollClassName, useKeyboardScroll } from '../../hooks/useKeyboardScroll';
import { cn } from '../../lib/cn';
import { SortIcon } from '../../lib/icons';

export type TableProps = ComponentProps<'table'> & {
  /** `compact` for dense back-office screens. */
  density?: 'comfortable' | 'compact';
  /** Rows in alternating colors (default). `false` in a form, where the fields already mark each row. */
  striped?: boolean;
};

/**
 * Rows in alternating colors, with rounded ends, under secondary titles (see `.hx-table` in index.css). No surface of its
 * own: put it in a `Panel` with `hx:p-0`; it keeps 8px from the panel's sides and bottom. Wide tables scroll horizontally. Set amounts, dates and
 * references in `hx:type-data` (IBM Plex Mono) and right-align amounts.
 */
export function Table({ density = 'comfortable', striped = true, className, ...props }: TableProps) {
  const scrollRef = useKeyboardScroll<HTMLDivElement>();
  return (
    <div ref={scrollRef} className={cn('hx:w-full hx:overflow-x-auto hx:px-2 hx:pb-2', keyboardScrollClassName)}>
      <table
        data-density={density}
        className={cn(tableClassName, !striped && 'hx-table-plain', className)}
        {...props}
      />
    </div>
  );
}

/** @internal Shared with DataTable. */
export const tableClassName =
  'hx-table hx:group/table hx:w-full hx:caption-bottom hx:text-start hx:text-14 hx:text-fg hx:tabular-nums';

/** Titles in the secondary text color on the surface, over a quiet rule. */
export function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return <thead className={cn('hx:text-table-head-fg', className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody className={cn(className)} {...props} />;
}

/** Totals: a stronger line above, semibold, no background (like the header). */
export function TableFooter({ className, ...props }: ComponentProps<'tfoot'>) {
  return <tfoot className={cn('hx:font-semibold', className)} {...props} />;
}

export type TableRowProps = ComponentProps<'tr'> & {
  /** All Flame, its text white, as in hex-desk. */
  selected?: boolean;
  /**
   * The row the user opened last, such as the one whose details were just shown: pale Flame, and the page scrolls to
   * it when it appears out of sight.
   */
  current?: boolean;
};

/**
 * A row with an `onClick` opens as a whole: the pointer shows it, and the keyboard reaches it with Tab and opens it
 * with Enter.
 */
export function TableRow({ selected, current, className, onKeyDown, ref, ...props }: TableRowProps) {
  const clickable = props.onClick !== undefined;
  const rowRef = useRef<HTMLTableRowElement | null>(null);

  // Only when it appears with `current`: the way back to a list, not a click on a row in sight.
  useEffect(() => {
    if (current) rowRef.current?.scrollIntoView?.({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setRef(node: HTMLTableRowElement | null) {
    rowRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    onKeyDown?.(event);
    // Only the row's own key press: Enter on a button or a link inside it does what that control does.
    if (clickable && event.key === 'Enter' && event.target === event.currentTarget && !event.defaultPrevented) {
      event.preventDefault();
      event.currentTarget.click();
    }
  }

  return (
    <tr
      ref={setRef}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={handleKeyDown}
      aria-selected={selected || undefined}
      data-selected={selected || undefined}
      aria-current={current || undefined}
      data-current={current || undefined}
      data-clickable={clickable || undefined}
      // Stripes, hover, focus, selection and the current row: see `.hx-table` in index.css.
      className={className}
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

const cellPadding = 'hx:px-3 hx:py-3 hx:group-data-[density=compact]/table:py-2';

export type SortDirection = 'ascending' | 'descending' | 'none';

export type TableHeadProps = ComponentProps<'th'> & {
  align?: Align;
  /** Makes the column sortable. */
  sortDirection?: SortDirection;
  onSort?: () => void;
  /** @internal DataTable's resize handle, outside the sort button. */
  resizer?: ReactNode;
};

/**
 * Column title: 13px, medium, in the header's color; the sorted column's in the text color, semibold. The sort arrows
 * always show: both gray, then the sorting one in Flame.
 */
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
        'hx:h-10 hx:py-2 hx:text-13 hx:font-medium hx:whitespace-nowrap hx:group-data-[density=compact]/table:h-9',
        alignClassNames[align],
        sortable && sortDirection !== 'none' && 'hx:font-semibold hx:text-fg',
        className,
      )}
      {...props}
    >
      {sortable ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            'hx:group/sort hx:-mx-1.5 hx:inline-flex hx:items-center hx:gap-1 hx:align-middle hx:rounded-xs hx:px-1.5 hx:py-0.5',
            'hx:hover:bg-table-head-hover hx:hover:text-fg hx:focus-ring',
            align === 'right' && 'hx:flex-row-reverse',
          )}
        >
          {children}
          <SortIcon
            direction={sortDirection}
            // Always shown, so the user sees the column sorts: both arrows gray until it does, then the active one Flame.
            className={cn(
              'hx:size-3.5',
              sortDirection === 'none' ? 'hx:opacity-60 hx:group-hover/sort:opacity-100' : 'hx:text-accent',
            )}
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
  return (
    <caption className={cn('hx:px-4 hx:py-3 hx:text-start hx:text-12 hx:text-fg-secondary', className)} {...props} />
  );
}

export type TableEmptyProps = {
  colSpan: number;
  children: ReactNode;
};

export function TableEmpty({ colSpan, children }: TableEmptyProps) {
  return (
    <tr data-empty>
      <td colSpan={colSpan} className="hx:px-4 hx:py-12 hx:text-center hx:text-14 hx:text-fg-secondary">
        {children}
      </td>
    </tr>
  );
}
