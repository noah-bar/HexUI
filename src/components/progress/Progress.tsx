import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';

// Square-ish ends (2px): the pill radius is for switches only.
const trackVariants = cva('hx:col-span-2 hx:overflow-hidden hx:rounded-xs hx:bg-surface-pressed', {
  variants: {
    // A 4px bar by default, 8px when it is the main content of a screen.
    size: {
      md: 'hx:h-1',
      lg: 'hx:h-2',
    },
  },
  defaultVariants: { size: 'md' },
});

const indicatorVariants = cva(
  [
    'hx:h-full hx:rounded-xs',
    'hx:transition-[width,background-color] hx:duration-500 hx:ease-out hx:motion-reduce:transition-none',
    // Unknown duration: a third of the rail sweeps across it (slower with reduced motion, never frozen).
    'hx:data-indeterminate:w-1/3 hx:data-indeterminate:animate-[hx-progress-sweep_1.4s_ease-in-out_infinite]',
    'hx:motion-reduce:data-indeterminate:animate-[hx-progress-sweep_3s_ease-in-out_infinite]',
  ],
  {
    variants: {
      intent: {
        brand: 'hx:bg-accent',
        success: 'hx:bg-success',
        warning: 'hx:bg-warning',
        danger: 'hx:bg-error',
      },
    },
    defaultVariants: { intent: 'brand' },
  },
);

export type ProgressProps = ComponentProps<typeof BaseProgress.Root> &
  VariantProps<typeof trackVariants> &
  VariantProps<typeof indicatorVariants> & {
    /** Above the bar, with the `Label` look (13 / 500, Graphite). Without it, give the bar an `aria-label`. */
    label?: ReactNode;
    /** Shows the percentage on the right of the label, in IBM Plex Mono. */
    showValue?: boolean;
  };

/** `value` from 0 to 100 (`max` to change it); `null` for an unknown duration, with a sweeping bar. */
export function Progress({ className, label, showValue = false, size, intent, ...props }: ProgressProps) {
  return (
    <BaseProgress.Root
      className={mergeClassName('hx:grid hx:w-full hx:grid-cols-[1fr_auto] hx:gap-x-3 hx:gap-y-1.5', className)}
      {...props}
    >
      {label != null && (
        // Base UI marks it role="presentation": a <label> would conflict, so it takes the `Label` look on a span.
        <BaseProgress.Label className="hx:min-w-0 hx:truncate hx:text-13 hx:font-medium hx:text-fg-secondary">
          {label}
        </BaseProgress.Label>
      )}
      {showValue && (
        <BaseProgress.Value
          className={cn('hx:col-start-2 hx:type-data hx:text-13 hx:text-fg-muted', label == null && 'hx:row-start-1')}
        />
      )}
      <BaseProgress.Track className={trackVariants({ size })}>
        <BaseProgress.Indicator className={indicatorVariants({ intent })} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
