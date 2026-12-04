import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';

export const TooltipProvider = BaseTooltip.Provider;
export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

type PositionerProps = ComponentProps<typeof BaseTooltip.Positioner>;

export type TooltipContentProps = ComponentProps<typeof BaseTooltip.Popup> &
  Pick<PositionerProps, 'side' | 'sideOffset' | 'align' | 'alignOffset'>;

/**
 * A short hint on hover or keyboard focus: the name of an icon button, a shortcut, a truncated value. An ink-blue
 * label (light in dark), 6px corners like every floating container. Never the only place for important information.
 */
export function TooltipContent({
  className,
  side = 'top',
  sideOffset = 6,
  align,
  alignOffset,
  ...props
}: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        className="hx:z-50"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <BaseTooltip.Popup
          className={mergeClassName(
            [
              'hx-app hx:max-w-64 hx:rounded-md hx:border hx:border-transparent hx:bg-surface-inverse hx:px-2.5 hx:py-1.5',
              'hx:text-13 hx:text-fg-inverse hx:shadow-e2',
              'hx:transition-opacity hx:duration-100 hx:data-starting-style:opacity-0 hx:data-ending-style:opacity-0',
              'hx:data-instant:transition-none',
            ].join(' '),
            className,
          )}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
