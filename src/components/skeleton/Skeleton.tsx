import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';

export type SkeletonProps = ComponentProps<'div'>;

/**
 * A placeholder for content that is loading: a 16px bar with a slow light passing over it (still under reduced
 * motion). Size and shape it with `className`; for an avatar, use `hx:shape-hex hx:aspect-hex`, never a circle.
 * Hidden from screen readers: mark the loading region with `aria-busy` instead.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div aria-hidden="true" className={cn('hx:skeleton hx:h-4 hx:rounded-xs', className)} {...props} />;
}
