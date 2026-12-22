import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassName } from '../../lib/cn';

export const badgeVariants = cva(
  [
    'hx:inline-flex hx:w-fit hx:shrink-0 hx:items-center hx:gap-1.5 hx:whitespace-nowrap hx:rounded-xs',
    // The transparent border shows in forced colors, where fills disappear.
    'hx:border hx:border-transparent hx:px-1.5 hx:py-0.5 hx:text-12 hx:font-medium',
    'hx:[&_svg]:size-3 hx:[&_svg]:shrink-0',
  ],
  {
    variants: {
      // Tinted badges: the brief's status colors, a pale fill and strong text.
      variant: {
        neutral: 'hx:bg-surface-hover hx:text-fg-secondary',
        brand: 'hx:bg-primary-soft hx:text-primary-soft-fg',
        info: 'hx:bg-info-bg hx:text-info-text',
        success: 'hx:bg-success-bg hx:text-success-text',
        warning: 'hx:bg-warning-bg hx:text-warning-text',
        danger: 'hx:bg-error-bg hx:text-error-text',
        // A sixth color, for a state that is none of the above (such as a stage of a workflow).
        purple: 'hx:bg-purple-bg hx:text-purple-text',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export type BadgeProps = useRender.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    /** A hexagonal dot before the text (no circles in hex-ui). */
    dot?: boolean;
  };

/** A short status or category. Always a word: the color is never the only signal. */
export function Badge({ variant, dot, className, render, children, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: 'span',
    render,
    props: {
      // Keeps its colors in a selected table row (see index.css).
      'data-hx-badge': '',
      ...props,
      className: mergeClassName(badgeVariants({ variant }), className),
      children: (
        <>
          {dot && <span aria-hidden="true" className="hx:w-1.5 hx:shrink-0 hx:shape-hex hx:aspect-hex hx:bg-current" />}
          {children}
        </>
      ),
    },
  });
}
