import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';

export type CheckboxProps = ComponentProps<typeof BaseCheckbox.Root>;

/**
 * 16px square, 2px corners, the field border (3:1 on white). Checked: Flame with an Ink check — text on Flame is
 * Ink. Wrap it in a `Label` with its text: the whole line is then clickable.
 */
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      className={mergeClassName(
        [
          'hx:group hx:inline-flex hx:size-4 hx:shrink-0 hx:items-center hx:justify-center hx:align-middle hx:cursor-pointer',
          'hx:rounded-xs hx:border hx:border-field-border hx:bg-field hx:text-primary-fg hx:hover:border-field-border-hover',
          'hx:transition-[background-color,border-color] hx:duration-100 hx:focus-ring',
          'hx:error:border-error',
          'hx:data-checked:border-primary hx:data-checked:bg-primary hx:data-checked:hover:border-primary-hover hx:data-checked:hover:bg-primary-hover',
          'hx:data-indeterminate:border-primary hx:data-indeterminate:bg-primary hx:data-indeterminate:hover:border-primary-hover hx:data-indeterminate:hover:bg-primary-hover',
          'hx:data-disabled:cursor-not-allowed hx:data-disabled:border-border-disabled hx:data-disabled:bg-surface-disabled hx:data-disabled:text-surface',
          'hx:data-disabled:data-checked:border-fg-disabled hx:data-disabled:data-checked:bg-fg-disabled',
          'hx:data-disabled:data-indeterminate:border-fg-disabled hx:data-disabled:data-indeterminate:bg-fg-disabled',
        ].join(' '),
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator className="hx:flex hx:data-unchecked:hidden">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="hx:size-3"
        >
          <path className="hx:group-data-indeterminate:hidden" d="m3 8.5 3.25 3.25L13 4.75" />
          <path className="hx:hidden hx:group-data-indeterminate:block" d="M4 8h8" />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
