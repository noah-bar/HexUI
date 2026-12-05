import { createContext, useContext, type ComponentProps } from 'react';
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

/**
 * A page of the application inside a `SidebarInset`: a `PageHeader` first, then its content, 16px apart. From 768px,
 * 8px from the edges of the window, like the sidebar, so every card lines up with it; 16px on mobile. A list fills the
 * height (`fill`) with its table in a `Panel`; a record or a form keeps a readable `PageContent`.
 */
export function Page({ fill = false, className, ...props }: PageProps) {
  return (
    <PageContext value={true}>
      <div
        className={cn(
          'hx:flex hx:min-w-0 hx:flex-col hx:gap-4 hx:p-4 hx:md:p-2',
          fill && 'hx:h-(--hx-inset-height)',
          className,
        )}
        {...props}
      />
    </PageContext>
  );
}

export type PageContentProps = ComponentProps<'div'> & {
  /** `readable` (768px) for a record or a form, `full` for a table. */
  width?: 'readable' | 'full';
};

/** The content below the `PageHeader`: its cards (a `Panel`, a `DetailView`) 16px apart, never cards nested in them. */
export function PageContent({ width = 'readable', className, ...props }: PageContentProps) {
  return (
    <div
      className={cn(
        'hx:flex hx:min-h-0 hx:w-full hx:min-w-0 hx:flex-1 hx:flex-col hx:gap-4',
        width === 'readable' && 'hx:max-w-3xl',
        className,
      )}
      {...props}
    />
  );
}
