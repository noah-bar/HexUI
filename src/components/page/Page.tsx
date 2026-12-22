import { Children, createContext, useContext, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

const PageContext = createContext(false);

/** True inside a `Page`: a sticky `PageHeader` there covers the page's padding and the gap below it as well. */
export function useInPage() {
  return useContext(PageContext);
}

export type PageProps = ComponentProps<'div'> & {
  /**
   * Fill the height of the `SidebarInset` (`--hx-inset-height`) instead of growing with the content, for a page that
   * scrolls inside, such as a full-height `DataTable`: put it in a `PageContent`, which takes the height left.
   */
  fill?: boolean;
};

/** Between the header and the content, and between cards: 12px on mobile, 16px from 768px. */
const gapClassName = 'hx:gap-3 hx:md:gap-4';

/**
 * A page of the application inside a `SidebarInset`: a `PageHeader` first, then its content. From 768px, 8px from the
 * edges of the window, like the sidebar, so every card lines up with it, and cards 16px apart. On mobile the screen is
 * too narrow to spare a margin: as in a phone's settings, its cards span the whole width, square and flat, 12px apart
 * on the grey page, 12px below the white bar on top; their own padding keeps the content off the edges
 * (see index.css). A list fills the height (`fill`) with its
 * table in a `Panel`; a record or a form keeps a readable `PageContent`.
 */
export function Page({ fill = false, className, ...props }: PageProps) {
  return (
    <PageContext value={true}>
      <div
        data-hx-page=""
        className={cn(
          'hx:flex hx:min-w-0 hx:flex-col hx:pt-3 hx:md:p-2',
          gapClassName,
          fill && 'hx:h-(--hx-inset-height)',
          className,
        )}
        {...props}
      />
    </PageContext>
  );
}

export type PageContentProps = ComponentProps<'div'> & {
  /** Maximum width of the main column: `readable` (768px) or `full`. */
  width?: 'readable' | 'full';
  /** Supplementary content, alongside the main column when there is room and below it otherwise. */
  aside?: ReactNode;
  /** Hide the aside below the application's 768px mobile breakpoint. */
  hideAsideOnMobile?: boolean;
  /**
   * In a `fill` page, keep the aside in place beside the main column and scroll its card inside, rather than letting
   * it grow past the bottom of the page. Stacked under the main column, the aside grows as usual and both columns
   * scroll together below the page header.
   */
  scrollAside?: boolean;
  /**
   * Place the aside after this many children of the main column once stacked, and there in reading order: `0` puts it
   * first, `1` after the first card. Beside the main column, it stays on the right, alongside every card. Each child
   * then takes its own row, so in a `fill` page give the main column a single child.
   */
  asideAfter?: number;
};

const contentClassName = cn('hx:flex hx:min-h-0 hx:w-full hx:min-w-0 hx:flex-1 hx:flex-col', gapClassName);

// The aside goes beside a readable column from 69rem (48rem + 1rem + 20rem) and beside a full column from 56rem, which
// leaves the main column at least 35rem. Tailwind only finds whole class names, so each threshold is spelled out.
const asideLayouts = {
  readable: {
    beside: 'hx:@min-[69rem]:grid-cols-[48rem_20rem] hx:@min-[69rem]:grid-rows-[minmax(0,1fr)]',
    scrollBeside:
      'hx:@min-[69rem]:flex hx:@min-[69rem]:max-h-full hx:@min-[69rem]:flex-col hx:@min-[69rem]:*:min-h-0 hx:@min-[69rem]:*:overflow-y-auto',
    scrollStacked:
      'hx:@max-[69rem]:auto-rows-max hx:@max-[69rem]:overflow-y-auto hx:md:@max-[69rem]:-m-2 hx:md:@max-[69rem]:p-2',
    mainCell: 'hx:@min-[69rem]:col-start-1',
    asidePlaced:
      'hx:@min-[69rem]:col-start-2 hx:@min-[69rem]:row-start-1 hx:@min-[69rem]:[grid-row-end:span_var(--hx-aside-rows)]',
  },
  full: {
    beside: 'hx:@min-[56rem]:grid-cols-[minmax(0,1fr)_20rem] hx:@min-[56rem]:grid-rows-[minmax(0,1fr)]',
    scrollBeside:
      'hx:@min-[56rem]:flex hx:@min-[56rem]:max-h-full hx:@min-[56rem]:flex-col hx:@min-[56rem]:*:min-h-0 hx:@min-[56rem]:*:overflow-y-auto',
    scrollStacked:
      'hx:@max-[56rem]:auto-rows-max hx:@max-[56rem]:overflow-y-auto hx:md:@max-[56rem]:-m-2 hx:md:@max-[56rem]:p-2',
    mainCell: 'hx:@min-[56rem]:col-start-1',
    asidePlaced:
      'hx:@min-[56rem]:col-start-2 hx:@min-[56rem]:row-start-1 hx:@min-[56rem]:[grid-row-end:span_var(--hx-aside-rows)]',
  },
};

/** The main content below the header, with an optional supplementary column. */
export function PageContent({
  width = 'readable',
  aside,
  hideAsideOnMobile = false,
  scrollAside = false,
  asideAfter,
  className,
  children,
  ...props
}: PageContentProps) {
  const mainClassName = cn(contentClassName, width === 'readable' && 'hx:max-w-3xl');
  const layout = asideLayouts[width];

  if (aside == null) {
    return (
      <div className={cn(mainClassName, className)} {...props}>
        {children}
      </div>
    );
  }

  // Placed among the main column's children, the aside needs each child in its own cell of the grid.
  const cells =
    asideAfter === undefined
      ? [
          <div key="main" className={mainClassName}>
            {children}
          </div>,
        ]
      : Children.toArray(children).map((child, index) => (
          <div key={index} className={cn(mainClassName, layout.mainCell)}>
            {child}
          </div>
        ));

  return (
    <div className={cn(contentClassName, 'hx:@container', className)} {...props}>
      <div
        className={cn(
          'hx:grid hx:min-h-0 hx:flex-1 hx:content-start',
          gapClassName,
          layout.beside,
          // Stacked, the columns outgrow the fill page: they scroll together below its header, with room for shadows.
          scrollAside && layout.scrollStacked,
        )}
      >
        {cells.slice(0, asideAfter ?? cells.length)}
        <div
          style={asideAfter === undefined ? undefined : ({ '--hx-aside-rows': cells.length } as CSSProperties)}
          className={cn(
            // Beside, its 20rem column sets its width; stacked, it takes the width of the main column.
            'hx:w-full hx:min-w-0 hx:self-start',
            width === 'readable' && 'hx:max-w-3xl',
            hideAsideOnMobile && 'hx:hidden hx:md:block',
            // The card scrolls rather than this column, so that the column does not clip the card's shadow.
            scrollAside && layout.scrollBeside,
            asideAfter !== undefined && layout.asidePlaced,
          )}
        >
          {aside}
        </div>
        {cells.slice(asideAfter ?? cells.length)}
      </div>
    </div>
  );
}
