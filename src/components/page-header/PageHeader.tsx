import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import { useInPage } from '../page/Page';
import { Separator } from '../separator/Separator';

export type PageHeaderProps = ComponentProps<'div'> & {
  /**
   * Keep the whole header (breadcrumb, title, command bar) at the top of the window while the page scrolls, below the
   * `AppHeader` if any. First in a `Page`, it covers the page's padding too, so content doesn't show beside it.
   */
  sticky?: boolean;
};

/** The top of a page: a `Breadcrumb`, then `PageHeaderHeading`, then `PageHeaderActions`. */
export function PageHeader({ sticky = false, className, ...props }: PageHeaderProps) {
  const inPage = useInPage();
  return (
    <div
      className={cn(
        'hx:flex hx:flex-col hx:gap-3',
        sticky && 'hx:sticky hx:top-(--hx-header-offset,0px) hx:z-10 hx:bg-[var(--hx-page-bg,var(--hx-bg))]',
        // Pulled over the Page's padding (p-4 sm:p-6) and padded back.
        sticky && inPage && 'hx:-mx-4 hx:-mt-4 hx:px-4 hx:pt-4 hx:sm:-mx-6 hx:sm:-mt-6 hx:sm:px-6 hx:sm:pt-6',
        className,
      )}
      {...props}
    />
  );
}

/** Groups the title and the description. */
export function PageHeaderHeading({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('hx:flex hx:min-w-0 hx:flex-col hx:gap-1', className)} {...props} />;
}

/** The page title: an `h1` set in the h2 size of the scale (28/36), so it stays compact in an application. */
export function PageHeaderTitle({ className, render, ...props }: useRender.ComponentProps<'h1'>) {
  return useRender({
    defaultTagName: 'h1',
    render,
    props: {
      ...props,
      className: cn('hx:m-0 hx:text-h2 hx:text-fg hx:break-words', className),
    },
  });
}

export function PageHeaderDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('hx:m-0 hx:text-14 hx:text-fg-muted', className)} {...props} />;
}

export type PageHeaderActionsProps = ComponentProps<'div'> & {
  /** Keep the bar at the top of the window while the page scrolls (below the `AppHeader` if any). */
  sticky?: boolean;
};

/**
 * The command bar of the page: a row of `ghost` buttons above a light rule.
 * It can also be used on its own, outside a `PageHeader`.
 */
export function PageHeaderActions({ sticky = false, className, ...props }: PageHeaderActionsProps) {
  return (
    <div
      role="toolbar"
      aria-orientation="horizontal"
      className={cn(
        'hx:flex hx:min-w-0 hx:flex-wrap hx:items-center hx:gap-1 hx:border-b hx:border-border hx:pb-1.5',
        // Buttons size to their content, so an icon-only button stays square on narrow screens.
        'hx:[&_button]:min-w-0',
        // Sticky: the background of the page it sits on (the surface in an `inset` SidebarInset, see --hx-page-bg).
        sticky && 'hx:sticky hx:top-(--hx-header-offset,0px) hx:z-10 hx:bg-[var(--hx-page-bg,var(--hx-bg))] hx:pt-1.5',
        className,
      )}
      {...props}
    />
  );
}

/** A vertical rule between groups of commands in `PageHeaderActions`. */
export function PageHeaderActionSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
  return (
    <Separator
      orientation="vertical"
      className={typeof className === 'function' ? className : cn('hx:mx-1 hx:my-1.5', className)}
      {...props}
    />
  );
}
