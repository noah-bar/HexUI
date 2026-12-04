import { Separator as BaseSeparator } from '@base-ui/react/separator';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';

/** A 1px rule in the border color, horizontal or vertical. */
export function Separator({ className, orientation = 'horizontal', ...props }: ComponentProps<typeof BaseSeparator>) {
  return (
    <BaseSeparator
      orientation={orientation}
      className={mergeClassName(
        orientation === 'vertical'
          ? 'hx:w-px hx:shrink-0 hx:self-stretch hx:bg-border'
          : 'hx:h-px hx:w-full hx:shrink-0 hx:bg-border',
        className,
      )}
      {...props}
    />
  );
}
