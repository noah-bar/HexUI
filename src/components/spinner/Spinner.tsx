import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';

export const spinnerVariants = cva(
  // Colors come from two variables set by `tone`: the moving arc and the track it runs on.
  'hx-spinner hx:inline-block hx:shrink-0',
  {
    variants: {
      size: {
        xs: 'hx:size-3',
        sm: 'hx:size-4',
        md: 'hx:size-5',
        lg: 'hx:size-8',
        xl: 'hx:size-10',
      },
      tone: {
        // A Flame arc on a pale track.
        accent:
          'hx:[--hx-spinner-on:var(--hx-accent)] hx:[--hx-spinner-off:color-mix(in_srgb,var(--hx-fg)_14%,transparent)]',
        muted:
          'hx:[--hx-spinner-on:var(--hx-fg-muted)] hx:[--hx-spinner-off:color-mix(in_srgb,var(--hx-fg)_12%,transparent)]',
        // The text color, for a spinner inside a button or a badge.
        current:
          'hx:[--hx-spinner-on:currentColor] hx:[--hx-spinner-off:color-mix(in_srgb,currentColor_25%,transparent)]',
      },
    },
    defaultVariants: {
      size: 'md',
      tone: 'accent',
    },
  },
);

export type SpinnerProps = Omit<ComponentProps<'svg'>, 'children'> &
  VariantProps<typeof spinnerVariants> & {
    /** Announced by screen readers. Leave it out when a visible text next to the spinner says what is loading. */
    label?: string;
  };

// A flat-topped hexagon (like the logo), radius 6.5, centered in the 16-unit box. No circles in hex-ui.
const HEXAGON = 'M14.5 8 11.25 13.629H4.75L1.5 8 4.75 2.371H11.25Z';

/**
 * Loading indicator: a Flame segment runs around a pale hexagonal track. Keeps moving (slower) with reduced motion:
 * a frozen spinner reads as a stuck page. For a button, use its `loading` prop.
 */
export function Spinner({ size, tone, label, className, ...props }: SpinnerProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      role={label ? 'status' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={cn(spinnerVariants({ size, tone }), className)}
      {...props}
    >
      <path d={HEXAGON} stroke="var(--hx-spinner-off)" strokeWidth="1.75" strokeLinejoin="round" />
      <path
        className="hx-spinner-arc"
        d={HEXAGON}
        // A path length of 60 makes the dash a share of the perimeter: 14/60, whatever the size.
        pathLength={60}
        stroke="var(--hx-spinner-on)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray="14 46"
      />
    </svg>
  );
}
