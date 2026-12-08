import { Field as BaseField } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';

export type TextareaProps = ComponentProps<'textarea'> & { variant?: FieldVariant };

/**
 * Multi-line text: comments, descriptions, addresses. Same frame and states as `Input` (focus halo, red error,
 * dashed when read-only); 3 lines high by default, resizable vertically.
 */
export function Textarea({ className, variant, ...props }: TextareaProps) {
  return (
    <BaseField.Control
      render={
        <textarea
          data-variant={variant}
          className={cn(
            // 3 lines of 20px + 10px padding: the first line sits where an Input's text does.
            'hx:field hx:block hx:min-h-21 hx:resize-y hx:px-3 hx:py-2.5',
            'hx:disabled:resize-none',
            className,
          )}
          {...props}
        />
      }
    />
  );
}
