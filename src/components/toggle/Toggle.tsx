import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';
import { buttonGroupVariants } from '../button-group/ButtonGroup';

export const toggleVariants = cva(
  [
    'hx:inline-flex hx:shrink-0 hx:items-center hx:justify-center hx:gap-2 hx:whitespace-nowrap hx:select-none',
    'hx:rounded-button hx:border hx:font-medium hx:text-fg hx:cursor-pointer',
    'hx:transition-[background-color,border-color,color] hx:duration-100 hx:ease-out',
    'hx:outline-2 hx:outline-offset-2 hx:outline-transparent hx:focus-visible:shadow-focus',
    // Pressed: like a `primary-outline` button that stays down — a pale Flame fill, a Flame edge and Flame 700 text.
    'hx:data-pressed:border-primary-outline-border-hover hx:data-pressed:bg-primary-soft hx:data-pressed:text-primary-soft-fg',
    'hx:data-pressed:hover:bg-primary-soft-hover hx:data-pressed:active:bg-primary-soft-pressed',
    'hx:data-disabled:pointer-events-none hx:data-disabled:text-fg-disabled',
    'hx:data-disabled:data-pressed:border-border-disabled hx:data-disabled:data-pressed:bg-surface-disabled',
  ],
  {
    variants: {
      variant: {
        outline: 'hx:border-border-strong hx:bg-surface hx:hover:bg-surface-hover hx:active:bg-surface-pressed',
        subtle: 'hx:border-transparent hx:hover:bg-surface-hover hx:active:bg-surface-pressed',
      },
      size: {
        sm: 'hx:h-8 hx:min-w-8 hx:px-2.5 hx:text-13 hx:[&_svg]:size-3.5',
        md: 'hx:h-10 hx:min-w-10 hx:px-3 hx:text-14 hx:[&_svg]:size-4',
        lg: 'hx:h-12 hx:min-w-12 hx:px-4 hx:text-[15px] hx:leading-6 hx:[&_svg]:size-4.5',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'md',
    },
  },
);

export type ToggleProps = ComponentProps<typeof BaseToggle> & VariantProps<typeof toggleVariants>;

/**
 * A button that stays pressed: `pressed`, `defaultPressed`, `onPressedChange`. Heights 32 / 40 / 48, like `Button`.
 * An icon-only toggle needs an `aria-label`.
 */
export function Toggle({ variant, size, className, ...props }: ToggleProps) {
  return <BaseToggle className={mergeClassName(toggleVariants({ variant, size }), className)} {...props} />;
}

export type ToggleGroupProps = ComponentProps<typeof BaseToggleGroup>;

/**
 * Toggles attached in a row, like a `ButtonGroup`: one choice among several (`value`, `onValueChange`), or several
 * with `multiple`. Arrow keys move between them.
 */
export function ToggleGroup({ orientation = 'horizontal', className, ...props }: ToggleGroupProps) {
  return (
    <BaseToggleGroup
      orientation={orientation}
      className={mergeClassName(
        // The pressed toggle comes forward, so its Flame edge shows on both sides.
        `${buttonGroupVariants({ orientation })} hx:[&>[data-pressed]]:z-1`,
        className,
      )}
      {...props}
    />
  );
}
