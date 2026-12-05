import { createContext, useContext, type ComponentProps } from 'react';
import { cn } from '../../lib/cn';

const PageContext = createContext(false);

/** True inside a `Page`: a sticky `PageHeader` there covers the page's padding as well. */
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
 * A page of the application inside a `SidebarInset`: its padding, a `PageHeader` first, then its content. A list
 * fills the height (`fill`) with its table in a `Panel`; a record or a form keeps a readable `PageContent`.
 */
export function Page({ fill = false, className, ...props }: PageProps) {
  return (
    <PageContext value={true}>
      <div
        className={cn(
          'hx:flex hx:min-w-0 hx:flex-col hx:p-4 hx:sm:p-6',
          fill ? 'hx:h-(--hx-inset-height) hx:gap-4' : 'hx:gap-6',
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

/** The content below the `PageHeader`: one card (a `Panel`, a `DetailView`), never cards nested in it. */
export function PageContent({ width = 'readable', className, ...props }: PageContentProps) {
  return (
    <div
      className={cn(
        'hx:flex hx:min-h-0 hx:w-full hx:min-w-0 hx:flex-1 hx:flex-col hx:gap-6',
        width === 'readable' && 'hx:max-w-3xl',
        className,
      )}
      {...props}
    />
  );
}
