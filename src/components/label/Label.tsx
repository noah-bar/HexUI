import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';

export type LabelProps = ComponentProps<'label'> & {
  /** Adds a bordeaux asterisk after the text. Also set `required` on the control, which is what browsers check. */
  required?: boolean;
};

/**
 * The label of a control: 13 / 500, Graphite. Link it with `htmlFor` (the label above a field), or wrap the control
 * (a checkbox or a switch next to its text): clicking the text then moves to the control.
 */
export function Label({ required = false, className, children, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        'hx:inline-flex hx:items-center hx:gap-2 hx:text-13 hx:font-medium hx:text-fg-secondary hx:select-none',
        // A wrapped control that is disabled greys out its text too.
        'hx:has-disabled:cursor-not-allowed hx:has-disabled:text-fg-disabled',
        'hx:has-data-disabled:cursor-not-allowed hx:has-data-disabled:text-fg-disabled',
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        // Hidden from screen readers: the control's own `required` is announced instead.
        <span aria-hidden="true" className="hx:-ms-1 hx:text-danger-text">
          *
        </span>
      )}
    </label>
  );
}
