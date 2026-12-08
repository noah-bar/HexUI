import { Input as BaseInput } from '@base-ui/react/input';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { useRef, useState, type ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { formatShortDate, parseShortDate, type IsoDate } from '../../lib/date';
import { Calendar } from '../calendar/Calendar';
import {
  focusCalendarDay,
  PickerCalendarButton,
  PickerClearButton,
  pickerFrameClassName,
  pickerInputClassName,
  pickerPopupClassName,
  type PickerSize,
} from './datePickerStyles';

export type DatePickerProps = Omit<
  ComponentProps<typeof BaseInput>,
  'value' | 'defaultValue' | 'onChange' | 'onValueChange' | 'min' | 'max' | 'type' | 'className' | 'size'
> & {
  /** An ISO date (`2026-12-04`), or `null` when empty. */
  value?: IsoDate | null;
  defaultValue?: IsoDate | null;
  onValueChange?: (value: IsoDate | null) => void;
  /** Height, like `Input`: sm 32 / md 40 (default) / lg 48. */
  size?: PickerSize;
  variant?: FieldVariant;
  /** Language of the calendar's month and weekday names. The field always reads and writes `dd.mm.yyyy`. */
  locale?: string;
  weekStartsOn?: number;
  min?: IsoDate;
  max?: IsoDate;
  isDateDisabled?: (date: IsoDate) => boolean;
  /** A × button that empties the field. */
  clearable?: boolean;
  openLabel?: string;
  clearLabel?: string;
  /** Styles the frame. */
  className?: string;
};

/**
 * A date field: type a Swiss date (`4.12.26`, `04.12.2026`) or pick one in the `Calendar` (the button, or Alt + ↓).
 * The value is an ISO date; with `name`, a hidden input sends it with the form. A date that cannot be read, or is out
 * of bounds, is dropped when the field loses focus.
 */
export function DatePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  size = 'md',
  variant,
  locale,
  weekStartsOn,
  min,
  max,
  isDateDisabled,
  clearable = false,
  openLabel = 'Choose a date',
  clearLabel = 'Clear',
  placeholder = 'dd.mm.yyyy',
  name,
  disabled,
  readOnly,
  className,
  onBlur,
  onKeyDown,
  ...props
}: DatePickerProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;
  const [draft, setDraft] = useState<string>();
  const [open, setOpen] = useState(false);
  const frameRef = useRef<HTMLSpanElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const isAllowed = (date: IsoDate) =>
    (min === undefined || date >= min) && (max === undefined || date <= max) && !isDateDisabled?.(date);

  function commit(next: IsoDate | null) {
    setDraft(undefined);
    if (next === value) return;
    if (valueProp === undefined) setUncontrolled(next);
    onValueChange?.(next);
  }

  function commitDraft() {
    if (draft === undefined) return;
    if (!draft.trim()) return commit(null);
    const parsed = parseShortDate(draft);
    if (parsed && isAllowed(parsed)) commit(parsed);
    else setDraft(undefined);
  }

  function handleKeyDown(event: Parameters<NonNullable<DatePickerProps['onKeyDown']>>[0]) {
    onKeyDown?.(event);
    if (event.key === 'Enter') commitDraft();
    if (event.key === 'ArrowDown' && event.altKey && !readOnly) {
      event.preventDefault();
      setOpen(true);
    }
  }

  const locked = disabled || readOnly;

  return (
    <span
      ref={frameRef}
      data-disabled={disabled || undefined}
      data-popup-open={open || undefined}
      data-variant={variant}
      className={cn(pickerFrameClassName(size), className)}
    >
      <BaseInput
        {...props}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete="off"
        placeholder={placeholder}
        value={draft ?? (value ? formatShortDate(value) : '')}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={(event) => {
          onBlur?.(event);
          commitDraft();
        }}
        onKeyDown={handleKeyDown}
        className={pickerInputClassName}
      />
      {clearable && value && !locked && <PickerClearButton aria-label={clearLabel} onClick={() => commit(null)} />}
      <BasePopover.Root open={open} onOpenChange={setOpen}>
        <BasePopover.Trigger disabled={locked} render={<PickerCalendarButton aria-label={openLabel} />} />
        <BasePopover.Portal>
          <BasePopover.Positioner className="hx:z-50" anchor={frameRef} align="start" sideOffset={4}>
            <BasePopover.Popup
              ref={popupRef}
              initialFocus={() => focusCalendarDay(popupRef.current)}
              className={pickerPopupClassName}
            >
              <Calendar
                value={value}
                onValueChange={(date) => {
                  commit(date);
                  setOpen(false);
                }}
                locale={locale}
                weekStartsOn={weekStartsOn}
                min={min}
                max={max}
                isDateDisabled={isDateDisabled}
              />
            </BasePopover.Popup>
          </BasePopover.Positioner>
        </BasePopover.Portal>
      </BasePopover.Root>
      {name && <input type="hidden" name={name} value={value ?? ''} disabled={disabled} />}
    </span>
  );
}
