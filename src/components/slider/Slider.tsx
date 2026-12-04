import { Slider as BaseSlider } from '@base-ui/react/slider';
import type { ComponentProps, ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import { Label } from '../label/Label';

export type SliderProps = ComponentProps<typeof BaseSlider.Root> & {
  /** Shown above the rail, with the `Label` look, and read out for the thumbs. */
  label?: ReactNode;
  /** Shows the value (or the range) on the right of the label, in IBM Plex Mono. */
  showValue?: boolean;
  /** Names of the thumbs for screen readers, for a range: `['Minimum', 'Maximum']`. */
  thumbLabels?: string[];
};

/** A flat-topped hexagon (like the logo) centered on (10, 10). */
function hexagon(r: number) {
  const h = +(r * 0.866).toFixed(3);
  const p = (x: number, y: number) => `${+(10 + x).toFixed(3)} ${+(10 + y).toFixed(3)}`;
  return `M${p(r, 0)} L${p(r / 2, h)} L${p(-r / 2, h)} L${p(-r, 0)} L${p(-r / 2, -h)} L${p(r / 2, -h)}Z`;
}

const SHAPE = hexagon(9.5);
const DOT = hexagon(5);
// 2px ring, 2px away from the shape (measured across the flat sides), like the focus ring of `Radio`.
const FOCUS_RING = hexagon(14.1);

/**
 * One value, or a range with an array (`defaultValue={[20, 80]}`). A rail with the chosen part in Flame; each thumb is
 * a hexagon with a Flame core that grows on hover and while dragging.
 */
export function Slider({
  className,
  value,
  defaultValue,
  label,
  showValue = false,
  thumbLabels,
  orientation = 'horizontal',
  ...props
}: SliderProps) {
  const current = value ?? defaultValue;
  const count = Array.isArray(current) ? current.length : 1;
  const vertical = orientation === 'vertical';

  return (
    <BaseSlider.Root
      value={value}
      defaultValue={defaultValue}
      orientation={orientation}
      className={mergeClassName(
        cn(
          'hx:group hx:flex hx:flex-col hx:gap-2 hx:data-disabled:cursor-not-allowed',
          vertical ? 'hx:h-40 hx:w-fit hx:items-center' : 'hx:w-full',
        ),
        className,
      )}
      {...props}
    >
      {(label != null || showValue) && (
        <div className="hx:flex hx:items-baseline hx:justify-between hx:gap-3">
          {label != null && (
            <BaseSlider.Label render={<Label />} className="hx:group-data-disabled:text-fg-disabled">
              {label}
            </BaseSlider.Label>
          )}
          {showValue && (
            <BaseSlider.Value className="hx:ms-auto hx:type-data hx:text-13 hx:text-fg-muted">
              {(formatted) => formatted.join(' – ')}
            </BaseSlider.Value>
          )}
        </div>
      )}
      <BaseSlider.Control
        className={cn(
          'hx:flex hx:touch-none hx:items-center hx:select-none hx:cursor-pointer hx:data-disabled:cursor-not-allowed',
          vertical ? 'hx:min-h-0 hx:w-5 hx:flex-1 hx:flex-col hx:justify-center' : 'hx:h-5 hx:w-full',
        )}
      >
        <BaseSlider.Track
          className={cn(
            'hx:relative hx:rounded-xs hx:bg-border-strong hx:group-data-disabled:bg-border-disabled',
            vertical ? 'hx:h-full hx:w-1' : 'hx:h-1 hx:w-full',
          )}
        >
          <BaseSlider.Indicator className="hx:rounded-xs hx:bg-accent hx:group-data-disabled:bg-fg-disabled" />
          {Array.from({ length: count }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={count > 1 ? index : undefined}
              aria-label={thumbLabels?.[index]}
              className="hx:group/thumb hx:flex hx:size-5 hx:outline-none hx:data-disabled:cursor-not-allowed"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="hx:size-5 hx:overflow-visible">
                <path
                  d={FOCUS_RING}
                  fill="none"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  className="hx:stroke-[var(--hx-focus-color)] hx:opacity-0 hx:group-has-[:focus-visible]/thumb:opacity-100"
                />
                <path
                  d={SHAPE}
                  strokeWidth="1"
                  strokeLinejoin="round"
                  className="hx:fill-surface hx:stroke-field-border hx:group-data-disabled:stroke-border-disabled"
                />
                <path
                  d={DOT}
                  className={[
                    'hx:fill-accent hx:transform-fill hx:origin-center hx:transition-transform hx:duration-100',
                    'hx:motion-reduce:transition-none hx:group-hover/thumb:scale-125 hx:group-data-dragging/thumb:scale-125',
                    'hx:group-data-disabled:fill-fg-disabled hx:group-data-disabled:scale-100',
                  ].join(' ')}
                />
              </svg>
            </BaseSlider.Thumb>
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
