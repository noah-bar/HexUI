import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps } from 'react';
import { cn, mergeClassName } from '../../lib/cn';

export type BreadcrumbProps = ComponentProps<'nav'>;

export function Breadcrumb({ 'aria-label': ariaLabel = 'Breadcrumb', ...props }: BreadcrumbProps) {
  return <nav aria-label={ariaLabel} {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<'ol'>) {
  return (
    <ol
      className={cn(
        'hx:m-0 hx:flex hx:list-none hx:flex-wrap hx:items-center hx:gap-1.5 hx:p-0 hx:text-14 hx:text-fg-muted',
        className,
      )}
      {...props}
    />
  );
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<'li'>) {
  return <li className={cn('hx:inline-flex hx:min-w-0 hx:items-center', className)} {...props} />;
}

export type BreadcrumbLinkProps = useRender.ComponentProps<'a'>;

/** A previous level, as a link. `render` swaps the `<a>` for a router link, such as `<Link to="/clients" />`. */
export function BreadcrumbLink({ className, render, ...props }: BreadcrumbLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      ...props,
      className: mergeClassName(
        [
          'hx:inline-flex hx:items-center hx:gap-1 hx:truncate hx:rounded-xs hx:text-link hx:no-underline',
          'hx:hover:text-link-hover hx:hover:underline hx:underline-offset-2 hx:focus-ring',
          'hx:[&_svg]:size-4 hx:[&_svg]:shrink-0',
        ].join(' '),
        className,
      ),
    },
  });
}

/** The current level: plain text, not a link. */
export function BreadcrumbPage({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-current="page"
      className={cn('hx:inline-flex hx:items-center hx:gap-1 hx:truncate hx:text-fg hx:[&_svg]:size-4', className)}
      {...props}
    />
  );
}

/** The slash signature: a Flame stroke at 60°. */
export function BreadcrumbSeparator({ className, children, ...props }: ComponentProps<'li'>) {
  return (
    <li role="presentation" aria-hidden="true" className={cn('hx:flex hx:text-accent', className)} {...props}>
      {children ?? (
        <svg viewBox="0 0 10 16" className="hx:h-3.5 hx:w-auto" fill="none" stroke="currentColor">
          <path d="M1 15.5 9.66 0.5" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      )}
    </li>
  );
}

/** Stands for collapsed levels; wrap it in a menu trigger to reveal them. */
export function BreadcrumbEllipsis({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span className={cn('hx:inline-flex hx:items-center', className)} {...props}>
      <span aria-hidden="true">…</span>
    </span>
  );
}
