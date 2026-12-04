import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { Children, type ComponentProps } from 'react';
import { cn, mergeClassName } from '../../lib/cn';

export const avatarVariants = cva(
  [
    'hx:relative hx:inline-flex hx:shrink-0 hx:items-center hx:justify-center hx:overflow-hidden hx:align-middle hx:select-none',
    'hx:bg-primary-soft hx:font-semibold hx:text-primary-soft-fg',
  ],
  {
    variants: {
      size: {
        xs: 'hx:w-6 hx:text-[10px]',
        sm: 'hx:w-8 hx:text-12',
        md: 'hx:w-10 hx:text-13',
        lg: 'hx:w-14 hx:text-[18px]',
      },
      /** `hexagon` replaces v1's `circle`: no circles in hex-ui. `square` is for a company logo. */
      shape: {
        hexagon: 'hx:shape-hex hx:aspect-hex',
        square: 'hx:aspect-square hx:rounded-xs',
      },
    },
    defaultVariants: { size: 'md', shape: 'hexagon' },
  },
);

export type AvatarProps = ComponentProps<typeof BaseAvatar.Root> & VariantProps<typeof avatarVariants>;

/** A person (photo or initials, in a hexagon) or a company (`shape="square"`). Initials in pale Flame. */
export function Avatar({ size, shape, className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      data-shape={shape ?? 'hexagon'}
      className={mergeClassName(avatarVariants({ size, shape }), className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, alt = '', ...props }: ComponentProps<typeof BaseAvatar.Image>) {
  return (
    <BaseAvatar.Image alt={alt} className={mergeClassName('hx:size-full hx:object-cover', className)} {...props} />
  );
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof BaseAvatar.Fallback>) {
  return (
    <BaseAvatar.Fallback
      className={mergeClassName(
        'hx:flex hx:size-full hx:items-center hx:justify-center hx:leading-none hx:[&_svg]:size-1/2',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Overlapping avatars. A ring can't follow a hexagon, so each one sits in a slightly larger hexagon of the surface
 * color, which keeps the stack readable.
 */
export function AvatarGroup({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('hx:flex hx:items-center', className)} {...props}>
      {Children.map(children, (child, index) => (
        <span
          className={cn(
            'hx:inline-flex hx:rounded-xs hx:bg-surface hx:p-0.5 hx:has-[[data-shape=hexagon]]:shape-hex',
            index > 0 && 'hx:-ms-2.5',
          )}
        >
          {child}
        </span>
      ))}
    </div>
  );
}
