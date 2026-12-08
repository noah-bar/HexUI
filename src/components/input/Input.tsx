import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps, ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { LockIcon } from '../../lib/icons';

export type InputSize = 'sm' | 'md' | 'lg';

export type InputProps = Omit<ComponentProps<typeof BaseInput>, 'size'> & {
  /** Height: sm 32 / md 40 (default) / lg 48 — lg on touch screens. */
  size?: InputSize;
  /** Icon before the text, such as a search glass. */
  startIcon?: ReactNode;
  /** Icon after the text, or a small button (show password, clear). A read-only input shows a lock here. */
  endIcon?: ReactNode;
  /**
   * `ghost`: no frame until hovered or focused, for a search or a filter in a command bar (`PageHeaderActions`), among
   * `ghost` buttons. Never in a form: there, a field must look like one before it is touched.
   */
  variant?: FieldVariant;
};

const sizeClassNames: Record<InputSize, string> = {
  sm: 'hx:h-8 hx:text-13',
  md: 'hx:h-10',
  lg: 'hx:h-12',
};

// The `field` utility (see styles) draws the frame: 1px #6F7886 border, 4px radius, focus border + Flame 200 halo,
// error, disabled, and the dashed read-only state.
const frameClassName = 'hx:field hx:w-full hx:min-w-0 hx:px-3';
const fileClassName =
  'hx:file:me-3 hx:file:h-full hx:file:border-0 hx:file:bg-transparent hx:file:p-0 hx:file:text-14 hx:file:font-semibold hx:file:text-fg';

/**
 * Text input. Use it under a label, never with the placeholder as the only label. Values that are data (references,
 * amounts, IBAN) take `className="hx:type-data"` (IBM Plex Mono, tabular figures).
 */
export function Input({
  size = 'md',
  variant = 'default',
  className,
  startIcon,
  endIcon,
  readOnly,
  ...props
}: InputProps) {
  const variantProps = variant === 'ghost' ? { 'data-variant': 'ghost' } : {};
  const trailing = endIcon ?? (readOnly ? <LockIcon /> : undefined);

  if (!startIcon && !trailing) {
    return (
      <BaseInput
        readOnly={readOnly}
        {...variantProps}
        className={mergeClassName(
          [frameClassName, sizeClassNames[size], fileClassName, 'hx:disabled:cursor-not-allowed'].join(' '),
          className,
        )}
        {...props}
      />
    );
  }

  // With icons, the frame moves to a wrapper and the input inside is bare. A string className styles the frame.
  return (
    <span
      {...variantProps}
      className={cn(
        frameClassName,
        sizeClassNames[size],
        'hx:items-center hx:gap-2',
        'hx:[&>svg]:size-4 hx:[&>svg]:shrink-0 hx:[&>svg]:text-fg-muted hx:has-disabled:[&>svg]:text-fg-disabled',
        typeof className === 'string' && className,
      )}
    >
      {startIcon}
      <BaseInput
        readOnly={readOnly}
        className={mergeClassName(
          'hx:h-full hx:min-w-0 hx:flex-1 hx:border-0 hx:bg-transparent hx:p-0 hx:text-inherit hx:outline-none hx:disabled:cursor-not-allowed',
          typeof className === 'function' ? className : undefined,
        )}
        {...props}
      />
      {trailing}
    </span>
  );
}
