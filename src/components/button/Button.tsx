import { Button as BaseButton } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import { Spinner } from '../spinner/Spinner';

export const buttonVariants = cva(
  [
    'hx:inline-flex hx:shrink-0 hx:items-center hx:justify-center hx:gap-2 hx:whitespace-nowrap hx:select-none',
    // Every variant has a 1px border (transparent when unseen), so all sizes line up and
    // filled buttons keep a visible frame in Windows high contrast mode.
    'hx:rounded-button hx:border hx:border-transparent hx:cursor-pointer',
    'hx:transition-[background-color,border-color,color,scale] hx:duration-100 hx:ease-out',
    // Pressed: the button gives way a little (97%), and a filled one goes back from its hover shade to its base color.
    'hx:active:scale-[0.97]',
    // Keyboard focus: white gap + Ink ring (inverted in dark), drawn as shadows so it follows the radius.
    'hx:outline-2 hx:outline-offset-2 hx:outline-transparent hx:focus-visible:shadow-focus',
    // Disabled (and loading) buttons ignore the pointer, so no hover or press state shows.
    'hx:data-disabled:pointer-events-none',
    // Disabled look — but a loading button keeps the look of its variant.
    'hx:data-disabled:not-aria-busy:border-transparent hx:data-disabled:not-aria-busy:bg-surface-disabled hx:data-disabled:not-aria-busy:text-fg-disabled',
  ],
  {
    variants: {
      variant: {
        /** One per view at most. Light text on Flame, as on the Hex-Tech site; darker Flame on hover. */
        primary: [
          'hx:bg-primary hx:font-semibold hx:text-primary-fg',
          'hx:hover:bg-primary-hover hx:active:bg-primary',
        ],
        /** Repeated actions (one per row), recommended alternatives. Never in a view without a Primary. */
        'primary-outline': [
          // Built like Danger: surface, a light Flame border that darkens on hover, Flame 700 text.
          'hx:border-primary-outline-border hx:bg-surface hx:font-semibold hx:text-primary-soft-fg',
          'hx:hover:border-primary-outline-border-hover hx:hover:bg-primary-soft hx:active:bg-primary-soft-hover',
          'hx:data-popup-open:border-primary-outline-border-hover hx:data-popup-open:bg-primary-soft',
        ],
        /** Strong action that is not the priority. Next to a Primary, prefer Outline. */
        secondary: [
          'hx:bg-secondary hx:font-medium hx:text-secondary-fg',
          'hx:hover:bg-secondary-hover hx:active:bg-secondary',
          'hx:data-popup-open:bg-secondary-hover',
        ],
        /** Tertiary, toolbars. */
        outline: [
          'hx:border-border-strong hx:bg-surface hx:font-medium hx:text-fg',
          'hx:hover:border-border-strong-hover hx:hover:bg-surface-muted',
          'hx:active:bg-surface-hover hx:data-popup-open:bg-surface-hover',
          'hx:dark:hover:bg-surface-hover hx:dark:active:bg-surface-pressed',
        ],
        /** Cancel, bar actions. */
        ghost: [
          'hx:bg-transparent hx:font-medium hx:text-fg-secondary hx:dark:text-fg',
          'hx:hover:bg-surface-hover hx:active:bg-surface-pressed hx:data-popup-open:bg-surface-hover',
        ],
        /** Destructive action that opens a confirmation. */
        danger: [
          'hx:border-danger-border hx:bg-surface hx:font-medium hx:text-danger-text',
          'hx:hover:border-danger-border-hover hx:hover:bg-danger-soft hx:active:bg-danger-soft-pressed',
        ],
        /** Filled: only in the final confirmation of a deletion. */
        'danger-solid': [
          'hx:bg-danger hx:font-semibold hx:text-danger-fg',
          'hx:hover:bg-danger-hover hx:active:bg-danger',
        ],
        /** The buttons of the AppHeader: light text on the Ink band, a translucent white on hover. */
        header: [
          'hx:bg-transparent hx:font-medium hx:text-header-fg',
          'hx:hover:bg-header-hover hx:active:bg-header-pressed hx:data-popup-open:bg-header-pressed',
          // On the band, the focus ring is a light outline: the Ink ring of the other buttons would not show.
          'hx:focus-visible:shadow-none hx:focus-visible:outline-header-fg',
          'hx:data-disabled:not-aria-busy:bg-transparent hx:data-disabled:not-aria-busy:text-header-fg/50',
        ],
      },
      size: {
        sm: 'hx:h-8 hx:px-3 hx:text-13 hx:[&_svg]:size-3.5',
        md: 'hx:h-10 hx:px-4 hx:text-14 hx:[&_svg]:size-4',
        lg: 'hx:h-12 hx:px-5 hx:text-[15px] hx:leading-6 hx:[&_svg]:size-4.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

export type ButtonProps = ComponentProps<typeof BaseButton> &
  VariantProps<typeof buttonVariants> & {
    /** Icon before the label (on the left in left-to-right languages). */
    startIcon?: ReactNode;
    /** Icon after the label, such as the chevron of a menu button. */
    endIcon?: ReactNode;
    /**
     * A spinner in place of the start icon; the button is disabled until it is done (e.g. while saving), but keeps
     * the focus. Change the label to a present participle meanwhile: “Sending…”, “Saving…”.
     */
    loading?: boolean;
    /**
     * Shows only the icon, in a square button; the label is still read aloud. `mobile`: only on phones (below
     * 640px), such as in a command bar.
     */
    iconOnly?: boolean | 'mobile';
  };

const iconOnlyClassName = {
  always: 'hx:aspect-square hx:px-0',
  mobile: 'hx:max-sm:aspect-square hx:max-sm:px-0',
};

/**
 * Heights sm 32 / md 40 / lg 48 (lg is the touch size: ≥ 44px targets). Label: a verb and an object — “Create an
 * invoice”, never “OK”. In a dialog, Cancel on the left and the action on the right.
 */
export function Button({
  variant,
  size,
  startIcon,
  endIcon,
  loading = false,
  iconOnly = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const iconOnlyMode = iconOnly === 'mobile' ? 'mobile' : iconOnly ? 'always' : undefined;
  return (
    <BaseButton
      className={mergeClassName(
        cn(buttonVariants({ variant, size }), iconOnlyMode && iconOnlyClassName[iconOnlyMode]),
        className,
      )}
      disabled={disabled || loading}
      // Keeps focus on the button while it is busy, so keyboard users don't lose their place.
      focusableWhenDisabled={loading || undefined}
      aria-busy={loading || undefined}
      // Lets a future ButtonGroup draw a divider between two filled buttons.
      data-variant={variant ?? 'primary'}
      {...props}
    >
      {/* The button's `[&_svg]:size-*` rule sizes the spinner like an icon: 14 / 16 / 18. */}
      {loading ? <Spinner tone="current" /> : startIcon}
      {iconOnlyMode ? (
        <span className={iconOnlyMode === 'always' ? 'hx:sr-only' : 'hx:max-sm:sr-only'}>{children}</span>
      ) : (
        children
      )}
      {endIcon}
    </BaseButton>
  );
}
