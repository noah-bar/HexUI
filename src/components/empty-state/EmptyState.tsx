import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type EmptyStateProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Shown in a pale hexagon. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** A button that gets the user out of the empty state, such as “Create an invoice”. */
  action?: ReactNode;
};

/** What a list, a table or a page shows when there is nothing yet, or nothing matches the search. */
export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'hx:flex hx:flex-col hx:items-center hx:justify-center hx:gap-4 hx:px-4 hx:py-12 hx:text-center hx:whitespace-normal',
        className,
      )}
      {...props}
    >
      {icon && (
        <div className="hx:flex hx:w-14 hx:shape-hex hx:aspect-hex hx:items-center hx:justify-center hx:bg-surface-hover hx:text-fg-muted hx:[&_svg]:size-6">
          {icon}
        </div>
      )}
      <div className="hx:flex hx:max-w-sm hx:flex-col hx:gap-1">
        <p className="hx:text-body hx:font-semibold hx:text-fg">{title}</p>
        {description && <p className="hx:text-14 hx:text-fg-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
