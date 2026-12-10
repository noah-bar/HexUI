import { useRender } from '@base-ui/react/use-render';
import {
  createContext,
  use,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import { ExpandIcon } from '../../lib/icons';
import { Tabs, TabsList, TabsPanel } from '../tabs/Tabs';

/** The record of one item (a customer, an invoice): a header, then fields, in sections or tabs. A floating card. */
export function DetailView({ className, render, ...props }: useRender.ComponentProps<'section'>) {
  return useRender({
    defaultTagName: 'section',
    render,
    props: {
      ...props,
      className: mergeClassName(
        [
          'hx:flex hx:min-h-0 hx:flex-col hx:overflow-clip hx:rounded-md hx:bg-surface hx:text-fg hx:shadow-e1',
          // Shadows vanish in Windows high contrast mode: the transparent border then shows as the frame.
          'hx:border hx:border-transparent',
        ].join(' '),
        className,
      ),
    },
  });
}

export function DetailViewHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('hx:flex hx:shrink-0 hx:items-start hx:gap-3 hx:p-3 hx:sm:p-4', className)} {...props} />;
}

export type DetailViewImageProps = Omit<ComponentProps<'div'>, 'onClick'> & {
  src?: string;
  alt?: string;
  onClick?: () => void;
  clickLabel?: string;
  children?: ReactNode;
};

/** A photo or a placeholder icon, 64px; with `onClick`, a button that opens it larger. */
export function DetailViewImage({
  src,
  alt = '',
  onClick,
  clickLabel = 'View image',
  className,
  children,
  ...props
}: DetailViewImageProps) {
  const content = src ? (
    <img src={src} alt={alt} className="hx:size-full hx:object-cover" />
  ) : (
    <span className="hx:flex hx:size-full hx:items-center hx:justify-center hx:text-fg-muted hx:[&_svg]:size-7">
      {children}
    </span>
  );
  const frameClassName = cn(
    'hx:relative hx:size-16 hx:shrink-0 hx:overflow-clip hx:rounded-sm hx:bg-surface-muted',
    'hx:after:pointer-events-none hx:after:absolute hx:after:inset-0 hx:after:rounded-[inherit] hx:after:border hx:after:border-border',
    className,
  );

  if (!onClick) {
    return (
      <div className={frameClassName} {...props}>
        {content}
      </div>
    );
  }
  return (
    <div className={frameClassName} {...props}>
      <button
        type="button"
        onClick={onClick}
        aria-label={clickLabel}
        className="hx:group hx:block hx:size-full hx:cursor-pointer hx:rounded-[inherit] hx:focus-ring"
      >
        {content}
        <span className="hx:absolute hx:inset-0 hx:flex hx:items-center hx:justify-center hx:bg-overlay hx:text-overlay-fg hx:opacity-0 hx:transition-opacity hx:duration-100 hx:group-hover:opacity-100 hx:group-focus-visible:opacity-100">
          <ExpandIcon className="hx:size-5" />
        </span>
      </button>
    </div>
  );
}

export function DetailViewHeading({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('hx:flex hx:min-h-16 hx:min-w-0 hx:flex-1 hx:flex-col hx:justify-center hx:gap-0.5', className)}
      {...props}
    />
  );
}

export function DetailViewTitle({ className, render, ...props }: useRender.ComponentProps<'h2'>) {
  return useRender({
    defaultTagName: 'h2',
    render,
    props: {
      ...props,
      className: cn('hx:m-0 hx:truncate hx:text-h3 hx:text-fg', className),
    },
  });
}

export function DetailViewDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('hx:m-0 hx:truncate hx:text-14 hx:text-fg-muted', className)} {...props} />;
}

export function DetailViewMeta({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('hx:m-0 hx:truncate hx:text-12 hx:text-fg-muted', className)} {...props} />;
}

export function DetailViewActions({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('hx:ms-auto hx:flex hx:shrink-0 hx:items-center hx:gap-1', className)} {...props} />;
}

const contentClassName = 'hx:min-h-0 hx:flex-1 hx:overflow-y-auto hx:p-3 hx:sm:p-4';

export function DetailViewContent({ className, ...props }: ComponentProps<'div'>) {
  // The rule separates it from a DetailViewHeader; first in the card, it would double the card's edge.
  return <div className={cn(contentClassName, 'hx:not-first:border-t hx:border-border', className)} {...props} />;
}

export function DetailViewTabs({ className, ...props }: ComponentProps<typeof Tabs>) {
  return <Tabs className={mergeClassName('hx:flex hx:min-h-0 hx:flex-1 hx:flex-col hx:gap-0', className)} {...props} />;
}

export function DetailViewTabsList({ className, ...props }: ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      className={mergeClassName(
        'hx:flex hx:w-full hx:shrink-0 hx:overflow-x-auto hx:border-y hx:border-border hx:px-1 hx:sm:px-2',
        className,
      )}
      {...props}
    />
  );
}

export function DetailViewTabsPanel({ className, ...props }: ComponentProps<typeof TabsPanel>) {
  return <TabsPanel className={mergeClassName(contentClassName, className)} {...props} />;
}

export type DetailSectionProps = Omit<ComponentProps<'section'>, 'title'> & {
  title?: ReactNode;
  /** The title's heading level: 3 below a `DetailViewTitle` (h2), 2 in a `DetailView` without a header, below the page's h1. */
  level?: 2 | 3;
};

/** A group of fields under a title in the label style; a rule separates it from the previous one. */
export function DetailSection({ title, level = 3, className, children, ...props }: DetailSectionProps) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <section
      className={cn(
        'hx:flex hx:flex-col hx:gap-3 hx:not-first:mt-4 hx:not-first:border-t hx:not-first:border-border hx:not-first:pt-4',
        className,
      )}
      {...props}
    >
      {title && <Heading className="hx:m-0 hx:type-label hx:text-fg-muted">{title}</Heading>}
      {children}
    </section>
  );
}

const columnClassNames = {
  1: '',
  2: 'hx:@sm:grid-cols-2',
  3: 'hx:@sm:grid-cols-2 hx:@2xl:grid-cols-3',
  4: 'hx:@sm:grid-cols-2 hx:@2xl:grid-cols-3 hx:@4xl:grid-cols-4',
};

export type DetailListProps = ComponentProps<'dl'> & {
  /** The number of columns; with `fit`, the most it may take. */
  columns?: 1 | 2 | 3 | 4;
  /**
   * Fits the columns to the details instead of the container's width alone: as many as the widest detail allows on a
   * single line, up to `columns`. A detail wider than half the list takes a whole row. Details keep their order.
   */
  fit?: boolean;
  /** Puts each label and its value on one line, the value after the label, for every item of the list. */
  inline?: boolean;
};

const DetailInlineContext = createContext(false);

/** Label / value pairs in columns that follow the width of the container, or of the details with `fit`. */
export function DetailList({ columns = 4, fit = false, inline = false, className, style, ...props }: DetailListProps) {
  const ref = useRef<HTMLDListElement>(null);
  const fitColumns = useFitColumns(ref, fit, columns);
  return (
    <DetailInlineContext value={inline}>
      <div className="hx:@container">
        <dl
          ref={ref}
          className={cn(
            'hx:m-0 hx:grid hx:grid-cols-1 hx:gap-x-6 hx:[&>[data-fit=full]]:col-span-full',
            inline ? 'hx:gap-y-2' : 'hx:gap-y-3',
            columnClassNames[columns],
            className,
          )}
          style={fitColumns ? { gridTemplateColumns: `repeat(${fitColumns}, minmax(0, 1fr))`, ...style } : style}
          {...props}
        />
      </div>
    </DetailInlineContext>
  );
}

/**
 * The number of columns of a `fit` list, measured from its details; `undefined` until measured, so the container's
 * columns apply meanwhile. Details that need a whole row get `data-fit="full"`.
 */
function useFitColumns(ref: RefObject<HTMLElement | null>, enabled: boolean, maxColumns: number) {
  const [columns, setColumns] = useState<number>();

  useLayoutEffect(() => {
    const list = ref.current;
    if (!enabled || !list) {
      setColumns(undefined);
      return;
    }

    const fit = () => {
      const available = list.clientWidth;
      if (!available) return;

      const cells = [...list.children].filter((cell): cell is HTMLElement => cell instanceof HTMLElement);
      cells.forEach((cell) => delete cell.dataset.fit);

      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const measured = cells.map((cell) => ({ cell, span: authoredSpan(cell), width: naturalWidth(cell) }));
      const columnWidth = Math.max(
        0,
        ...measured.filter(({ span, width }) => span === 1 && width <= available / 2).map(({ width }) => width),
      );
      const next = Math.max(1, Math.min(maxColumns, Math.floor((available + gap) / (columnWidth + gap))));

      measured.forEach(({ cell, span, width }) => {
        if (span > next || (span === 1 && width > available / 2)) cell.dataset.fit = 'full';
      });
      setColumns(next);
    };

    fit();
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(fit);
    resize?.observe(list);
    // Values loaded later change the details, not the list's width.
    const mutation = new MutationObserver(fit);
    mutation.observe(list, { childList: true, subtree: true, characterData: true });
    let active = true;
    void document.fonts?.ready.then(() => active && fit());
    return () => {
      active = false;
      resize?.disconnect();
      mutation.disconnect();
    };
  }, [ref, enabled, maxColumns]);

  return enabled ? columns : undefined;
}

/** The span a detail asks for itself (`span="full"`, `col-span-2`…): 1 when none, 0 for a whole row, which always fits. */
function authoredSpan(cell: HTMLElement) {
  const { gridColumnStart, gridColumnEnd } = getComputedStyle(cell);
  if (gridColumnStart === 'auto' && gridColumnEnd === 'auto') return 1;
  const span = /span (\d+)/.exec(`${gridColumnStart} ${gridColumnEnd}`);
  return span ? Number(span[1]) : 0;
}

/** The width a detail takes without wrapping, whatever the width of its cell; line breaks in a value are kept. */
function naturalWidth(cell: HTMLElement) {
  const { width } = cell.style;
  cell.style.width = 'max-content';
  const natural = cell.getBoundingClientRect().width;
  cell.style.width = width;
  return Math.ceil(natural);
}

export type DetailItemProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: ReactNode;
  value?: ReactNode;
  unit?: ReactNode;
  span?: 'full';
  /** The value after the label on the same line; follows the `DetailList`'s `inline` when not set. */
  inline?: boolean;
};

/**
 * A small muted label (12 / 400) above the value (14 / 500): size, weight and color all set the value first, in light
 * and dark. With `inline`, the value follows the label: a text wraps under the label, other content (a link, a
 * badge) keeps its own column. An empty value shows a dash. Data values take `hx:type-data`.
 */
export function DetailItem({ label, value, unit, span, inline, className, ...props }: DetailItemProps) {
  const listInline = use(DetailInlineContext);
  const empty = value === null || value === undefined || value === '';
  const layout = !(inline ?? listInline)
    ? 'stacked'
    : empty || typeof value === 'string' || typeof value === 'number'
      ? 'flow'
      : 'row';
  return (
    <div
      className={cn(
        'hx:min-w-0',
        layout === 'stacked' && 'hx:flex hx:flex-col hx:gap-0.5',
        layout === 'flow' && 'hx:break-words',
        layout === 'row' && 'hx:flex hx:items-baseline hx:gap-2',
        span === 'full' && 'hx:col-span-full',
        className,
      )}
      data-inline={layout === 'stacked' ? undefined : layout}
      {...props}
    >
      <dt
        className={cn(
          'hx:text-12 hx:text-fg-muted',
          layout === 'flow' && 'hx:inline hx:me-2',
          layout === 'row' && 'hx:shrink-0',
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          'hx:m-0 hx:text-14 hx:font-medium hx:break-words hx:whitespace-pre-line hx:text-fg',
          layout === 'flow' && 'hx:inline',
          layout === 'row' && 'hx:min-w-0',
        )}
      >
        {empty ? (
          <span className="hx:text-fg-muted">—</span>
        ) : (
          <>
            {value}
            {unit && <> {unit}</>}
          </>
        )}
      </dd>
    </div>
  );
}
