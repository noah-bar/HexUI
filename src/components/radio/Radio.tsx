import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';

/** A flat-topped hexagon (like the logo) centered on (10, 10). */
function hexagon(r: number) {
  const h = +(r * 0.866).toFixed(3);
  const p = (x: number, y: number) => `${+(10 + x).toFixed(3)} ${+(10 + y).toFixed(3)}`;
  return `M${p(r, 0)} L${p(r / 2, h)} L${p(-r / 2, h)} L${p(-r, 0)} L${p(-r / 2, -h)} L${p(r / 2, -h)}Z`;
}

const SHAPE = hexagon(7.5);
const DOT = hexagon(3.75);
// 2px ring, 2px away from the shape (measured across the flat sides), like the focus ring of the other controls.
const FOCUS_RING = hexagon(12.1);

export function RadioGroup({ className, ...props }: ComponentProps<typeof BaseRadioGroup>) {
  return <BaseRadioGroup className={mergeClassName('hx:flex hx:flex-col hx:gap-2.5', className)} {...props} />;
}

export type RadioProps = ComponentProps<typeof BaseRadio.Root>;

/**
 * A hexagon, never a circle: 16px wide, the field border. Once checked, the outline and a hexagonal dot inside turn
 * Flame. The focus ring follows the hexagon. Wrap it in a `Label` with its text.
 */
export function Radio({ className, ...props }: RadioProps) {
  return (
    <BaseRadio.Root
      className={mergeClassName(
        'hx:group hx:inline-flex hx:size-4 hx:shrink-0 hx:align-middle hx:cursor-pointer hx:outline-2 hx:outline-transparent hx:data-disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    >
      <svg viewBox="2 2 16 16" aria-hidden="true" className="hx:size-4 hx:overflow-visible">
        <path
          d={FOCUS_RING}
          fill="none"
          strokeWidth="2"
          strokeLinejoin="round"
          className="hx:stroke-[var(--hx-focus-color)] hx:opacity-0 hx:group-focus-visible:opacity-100"
        />
        <path
          d={SHAPE}
          strokeWidth="1"
          strokeLinejoin="round"
          className={[
            'hx:fill-field hx:stroke-field-border hx:transition-[stroke] hx:duration-100',
            'hx:group-hover:stroke-field-border-hover hx:group-data-checked:stroke-accent',
            'hx:group-data-invalid:stroke-error hx:group-aria-invalid:stroke-error',
            'hx:group-data-disabled:fill-surface-disabled hx:group-data-disabled:stroke-border-disabled',
          ].join(' ')}
        />
        <path
          d={DOT}
          className="hx:fill-accent hx:opacity-0 hx:group-data-checked:opacity-100 hx:group-data-disabled:fill-fg-disabled"
        />
      </svg>
    </BaseRadio.Root>
  );
}
