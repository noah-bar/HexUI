import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import { useInPage } from '../page/Page';
import { Panel } from '../panel/Panel';
import { Separator } from '../separator/Separator';

export type PageHeaderProps = ComponentProps<'div'> & {
  /**
   * Keep the header at the top of the window while the page scrolls, below the `SidebarInsetHeader` on mobile. First
   * in a `Page`, it also covers the page's padding above it and the gap below it, so content doesn't show around it.
   */
  sticky?: boolean;
};

/**
 * The top of a page, in a `Panel` of its own: a `Breadcrumb`, a `PageHeaderHeading` and the `PageHeaderActions`. On a
 * record's page the title belongs to its `DetailView`: give the heading `className="sr-only"`, so it is still read
 * aloud.
 */
export function PageHeader({ sticky = false, className, children, ...props }: PageHeaderProps) {
  const inPage = useInPage();
  const panel = (
    <Panel
      className={cn(
        'hx:flex hx:flex-col hx:gap-1 hx:px-4 hx:py-2',
        // The breadcrumb takes a button's height, so its text sits as far from the top as the commands from the bottom.
        'hx:[&>nav:first-child]:flex hx:[&>nav:first-child]:min-h-8 hx:[&>nav:first-child]:items-center',
        className,
      )}
      {...props}
    >
      {children}
    </Panel>
  );
  if (!sticky) return panel;
  return (
    <div
      className={cn(
        'hx:sticky hx:top-(--hx-header-offset,0px) hx:z-10 hx:bg-[var(--hx-page-bg,var(--hx-bg))]',
        // Pulled over the Page's padding (p-2) and the gap below (gap-3, gap-4 from 768px), and padded back: the
        // content scrolls under a grey band, not against the header. The band stops 1px short of the next card, whose
        // border is a ring drawn outside its box: covering it would cut its top edge.
        inPage && 'hx:-mx-2 hx:-mt-2 hx:-mb-[11px] hx:px-2 hx:pt-2 hx:pb-[11px] hx:md:-mb-[15px] hx:md:pb-[15px]',
      )}
    >
      {panel}
    </div>
  );
}

/** Groups the title and the description. */
export function PageHeaderHeading({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('hx:flex hx:min-w-0 hx:flex-col hx:gap-1 hx:py-1 hx:last:pb-2', className)} {...props} />;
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

/**
 * The command bar of the page, last in the `PageHeader`. Everything in it is ghost, like a desktop toolbar: `ghost`
 * buttons, the main action in `ghost-primary`, a search in an `Input variant="ghost"` (`size="sm"`, `hx:sm:w-60`),
 * groups split by a `PageHeaderActionSeparator`. All start on the left, the first one's icon lined up with the
 * breadcrumb. On a list: the search, a separator, the create action, a separator, then the other commands.
 */
export function PageHeaderActions({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="toolbar"
      aria-orientation="horizontal"
      className={cn(
        'hx:flex hx:min-w-0 hx:flex-wrap hx:items-center hx:gap-1',
        // A first ghost control moves left, so its icon (not its hover box) lines up with the breadcrumb.
        'hx:-ms-3 hx:[&:has(>:first-child:not(button,a,[data-variant=ghost]))]:ms-0',
        // Buttons size to their content, so an icon-only button stays square on narrow screens.
        'hx:[&_button]:min-w-0',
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
