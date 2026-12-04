import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import { CalendarIcon, XIcon } from '../../lib/icons';
import {
  inputGroupButtonClassName,
  popupSurfaceClassName,
  triggerSizeClassNames,
  type TriggerSize,
} from '../../lib/popupStyles';

export type PickerSize = TriggerSize;

/** The `field` frame around the date input(s) and the buttons; it keeps the focus look while the calendar is open. */
export function pickerFrameClassName(size: PickerSize) {
  return cn('hx:field hx:w-full hx:min-w-0 hx:gap-1 hx:ps-3 hx:pe-1.5', triggerSizeClassNames[size]);
}

export const pickerInputClassName = [
  'hx:h-full hx:min-w-0 hx:flex-1 hx:border-0 hx:bg-transparent hx:p-0 hx:type-data hx:text-inherit hx:outline-none',
  'hx:placeholder:text-fg-placeholder hx:disabled:cursor-not-allowed hx:disabled:placeholder:text-fg-disabled',
].join(' ');

export const pickerPopupClassName = cn(popupSurfaceClassName, 'hx:max-w-[calc(100vw-1rem)] hx:p-3');

export function PickerClearButton({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button type="button" className={cn(inputGroupButtonClassName, className)} {...props}>
      <XIcon />
    </button>
  );
}

export function PickerCalendarButton({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        inputGroupButtonClassName,
        'hx:data-popup-open:bg-surface-hover hx:data-popup-open:text-fg',
        className,
      )}
      {...props}
    >
      <CalendarIcon />
    </button>
  );
}

/** Where the focus goes when the calendar opens: the selected day, or today. */
export function focusCalendarDay(popup: HTMLElement | null) {
  return popup?.querySelector<HTMLElement>('[data-date][tabindex="0"]') ?? true;
}
