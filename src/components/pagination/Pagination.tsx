import { cn } from '../../lib/cn';
import { ChevronLeftIcon, ChevronRightIcon } from '../../lib/icons';
import { Button } from '../button/Button';

export type PaginationProps = {
  /** 1-based. */
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Maximum number of items, ellipses included (5 or more). Default 7: in the middle, `1 … 4 5 6 … 13`. */
  maxVisible?: number;
  previousLabel?: string;
  nextLabel?: string;
  /** Read by screen readers on each page button; must contain the number shown. */
  pageLabel?: (page: number) => string;
  className?: string;
};

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/**
 * The pages to show, at most `maxVisible` items with the ellipses: always the first and the last page, the current
 * one with its neighbours, an ellipsis in each gap. An ellipsis that would hide a single page shows that page instead.
 */
export function getVisiblePages(current: number, totalPages: number, maxVisible = 7): (number | 'ellipsis')[] {
  const max = Math.max(5, Math.trunc(maxVisible));
  if (totalPages <= max) return range(1, totalPages);
  const page = Math.min(Math.max(1, current), totalPages);
  let pages: (number | 'ellipsis')[];
  if (page <= max - 3) {
    pages = [...range(1, max - 2), 'ellipsis', totalPages];
  } else if (page >= totalPages - (max - 4)) {
    pages = [1, 'ellipsis', ...range(totalPages - max + 3, totalPages)];
  } else {
    const start = page - Math.floor((max - 5) / 2);
    pages = [1, 'ellipsis', ...range(start, start + max - 5), 'ellipsis', totalPages];
  }
  return pages.map((p, i) => {
    const before = pages[i - 1];
    const after = pages[i + 1];
    return p === 'ellipsis' && typeof before === 'number' && typeof after === 'number' && after - before === 2
      ? before + 1
      : p;
  });
}

// A disabled arrow stays transparent: a grey square at the end of the row would read as a button to press.
const arrowClassName = 'hx:data-disabled:not-aria-busy:bg-transparent';

/**
 * 32px buttons: the current page in Flame, the others ghost; numbers in IBM Plex Mono. On mobile the numbers give way to
 * `page / totalPages` between the arrows, so the row fits a phone. Renders nothing without pages.
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  maxVisible = 7,
  previousLabel = 'Previous page',
  nextLabel = 'Next page',
  pageLabel = (p) => `Page ${p}`,
  className,
}: PaginationProps) {
  if (totalPages < 1) return null;

  return (
    <nav aria-label="Pagination" className={cn('hx:flex hx:items-center hx:justify-center hx:gap-1', className)}>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        startIcon={<ChevronLeftIcon />}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={arrowClassName}
      >
        {previousLabel}
      </Button>
      {getVisiblePages(page, totalPages, maxVisible).map((p, i) =>
        p === 'ellipsis' ? (
          <span
            key={`ellipsis-${i}`}
            aria-hidden="true"
            className="hx:w-6 hx:text-center hx:type-data hx:text-13 hx:text-fg-secondary hx:max-sm:hidden"
          >
            …
          </span>
        ) : (
          <Button
            key={p}
            variant={p === page ? 'primary' : 'ghost'}
            size="sm"
            className="hx:min-w-8 hx:px-2 hx:type-data hx:font-normal hx:aria-[current=page]:font-semibold hx:max-sm:hidden"
            aria-label={pageLabel(p)}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPageChange(p)}
          >
            {p}
          </Button>
        ),
      )}
      <span className="hx:px-2 hx:type-data hx:text-13 hx:whitespace-nowrap hx:text-fg-secondary hx:sm:hidden">
        <span className="hx:font-semibold hx:text-fg">{page}</span> / {totalPages}
      </span>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        startIcon={<ChevronRightIcon />}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={arrowClassName}
      >
        {nextLabel}
      </Button>
    </nav>
  );
}
