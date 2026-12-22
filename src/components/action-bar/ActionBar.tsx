import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { XIcon } from '../../lib/icons';
import { Button } from '../button/Button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/Tooltip';

export type ActionBarProps = Omit<ComponentProps<'div'>, 'aria-label'> & {
  /** Its accessible name: “Selected invoices”. */
  'aria-label': string;
  /** How many records are checked: “3 selected”. */
  label: ReactNode;
  /** More about them, after a dot, such as the sum of their amounts. */
  detail?: ReactNode;
  /** Unchecks every row: the bar goes away with the selection. */
  onClear: () => void;
  clearLabel?: string;
};

/**
 * What can be done with the checked rows of a list, all at once: archive them, export them, plan their inspection.
 * Floats at the bottom of the screen, over the list; place it right after the table, and render it only while
 * something is checked. A command for one row stays in that row (its `…` menu); a command for the whole list, such
 * as Create, stays in the `PageHeader`.
 */
export function ActionBar({
  label,
  detail,
  onClear,
  clearLabel = 'Clear the selection',
  className,
  children,
  ...props
}: ActionBarProps) {
  return (
    <div
      role="toolbar"
      className={cn(
        // Sticks to the bottom of the screen while the list scrolls under it, above the home bar of a phone.
        'hx:sticky hx:bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] hx:z-20 hx:mx-auto hx:flex hx:w-max',
        'hx:max-w-[calc(100%-1rem)] hx:flex-wrap hx:items-center hx:gap-0.5 hx:rounded-md hx:border hx:border-transparent',
        'hx:bg-surface hx:p-1.5 hx:text-13 hx:text-fg hx:shadow-e3',
        'hx:transition-opacity hx:duration-150 hx:starting:opacity-0 hx:motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <p className="hx:px-2 hx:whitespace-nowrap hx:tabular-nums">
        <strong className="hx:font-semibold">{label}</strong>
        {detail != null && <span className="hx:text-fg-secondary"> · {detail}</span>}
      </p>
      <Rule />
      {children}
      <Rule />
      <ActionBarAction icon={<XIcon />} label={clearLabel} onClick={onClear} />
    </div>
  );
}

function Rule() {
  return <span aria-hidden="true" className="hx:mx-1 hx:h-5 hx:w-px hx:bg-border" />;
}

export type ActionBarActionProps = Omit<
  ComponentProps<typeof Button>,
  'variant' | 'size' | 'startIcon' | 'endIcon' | 'iconOnly' | 'children'
> & {
  icon: ReactNode;
  label: string;
  /** Shows the label, for the one or two commands used the most. The others show it in a tooltip. */
  showLabel?: boolean;
  /** `danger` for a deletion, placed last. */
  variant?: 'default' | 'danger';
};

/** A command of the `ActionBar`: a ghost button, its icon alone unless `showLabel`. */
export function ActionBarAction({
  icon,
  label,
  showLabel = false,
  variant = 'default',
  ...props
}: ActionBarActionProps) {
  const button = (
    <Button
      variant={variant === 'danger' ? 'ghost-danger' : 'ghost'}
      size="sm"
      startIcon={icon}
      iconOnly={!showLabel}
      {...props}
    >
      {label}
    </Button>
  );
  if (showLabel) return button;
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
