import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';

export type SwitchProps = ComponentProps<typeof BaseSwitch.Root>;

/**
 * An on/off setting that applies at once. 40×20, the only pill in hex-ui; the thumb is a hexagon. Off: the field
 * border and a muted thumb. On: Flame with a light thumb. Wrap it in a `Label` with its text.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      className={mergeClassName(
        [
          // The 1px border is always there, so turning it Flame never shifts the thumb.
          'hx:group hx:relative hx:inline-flex hx:h-5 hx:w-10 hx:shrink-0 hx:items-center hx:rounded-pill hx:px-0.5 hx:cursor-pointer',
          'hx:border hx:border-field-border hx:bg-field hx:hover:border-field-border-hover',
          'hx:transition-[background-color,border-color] hx:duration-100 hx:focus-ring',
          'hx:data-checked:border-primary hx:data-checked:bg-primary hx:data-checked:hover:border-primary',
          'hx:error:border-error',
          'hx:data-disabled:cursor-not-allowed hx:data-disabled:border-border-disabled hx:data-disabled:bg-surface-disabled',
          'hx:data-disabled:data-checked:border-fg-disabled hx:data-disabled:data-checked:bg-fg-disabled',
        ].join(' '),
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb
        className={[
          'hx:block hx:w-4 hx:shape-hex hx:aspect-hex hx:bg-fg-muted hx:group-hover:bg-fg-secondary',
          'hx:transition-[translate,background-color] hx:duration-200 hx:ease-out hx:motion-reduce:transition-none',
          'hx:data-checked:translate-x-4.5 hx:data-checked:bg-primary-fg hx:data-checked:group-hover:bg-primary-fg',
          'hx:group-data-disabled:bg-fg-disabled hx:group-data-disabled:data-checked:bg-surface',
        ].join(' ')}
      />
    </BaseSwitch.Root>
  );
}
