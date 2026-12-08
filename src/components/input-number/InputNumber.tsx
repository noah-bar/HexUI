import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { MinusIcon, PlusIcon } from '../../lib/icons';

type BaseNumberFieldProps = ComponentProps<typeof BaseNumberField.Root>;
type ValueChangeDetails = Parameters<NonNullable<BaseNumberFieldProps['onValueChange']>>[1];
type ValueCommitDetails = Parameters<NonNullable<BaseNumberFieldProps['onValueCommitted']>>[1];

export type InputNumberSize = 'sm' | 'md' | 'lg';

export type InputNumberProps = Omit<BaseNumberFieldProps, 'className' | 'required'> & {
  /** Fixed number of digits after the decimal separator. Default 0. */
  decimalPlaces?: number;
  /** Also restores an empty value to `0` on blur. */
  required?: boolean;
  /** Adds − and + buttons on each side. */
  showSteppers?: boolean;
  /** Amounts are right-aligned. */
  align?: 'left' | 'center' | 'right';
  placeholder?: string;
  decrementLabel?: string;
  incrementLabel?: string;
  /** Height: sm 32 / md 40 (default) / lg 48 — lg on touch screens. */
  size?: InputNumberSize;
  variant?: FieldVariant;
  /** Add-on block after the value, on Paper: `CHF`, `%`, `h`, `days`. */
  suffix?: ReactNode;
  /** Class of the frame. */
  className?: string;
};

const sizeClassNames: Record<InputNumberSize, string> = {
  sm: 'hx:h-8 hx:text-13',
  md: 'hx:h-10',
  lg: 'hx:h-12',
};

const stepperWidths: Record<InputNumberSize, string> = {
  sm: 'hx:w-7 hx:[&_svg]:size-3.5',
  md: 'hx:w-8 hx:[&_svg]:size-4',
  lg: 'hx:w-10 hx:[&_svg]:size-4.5',
};

/**
 * Number input: quantities, hours, rates, amounts. Values are data, so they are set in IBM Plex Mono with tabular figures.
 * Typing is parsed in the field's locale (`locale`), arrow keys step by `step`.
 */
export function InputNumber({
  decimalPlaces = 0,
  required = false,
  showSteppers = false,
  align = 'left',
  placeholder,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
  size = 'md',
  variant,
  suffix,
  className,
  format,
  value: valueProp,
  defaultValue,
  onValueChange,
  onValueCommitted,
  ...props
}: InputNumberProps) {
  const isControlled = valueProp !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<number | null>(
    () => defaultValue ?? (required ? 0 : null),
  );
  const value = isControlled ? valueProp : uncontrolledValue;
  const fractionDigits = Number.isFinite(decimalPlaces) ? Math.max(0, Math.trunc(decimalPlaces)) : 0;
  const stepperClassName = cn(
    'hx:flex hx:h-full hx:shrink-0 hx:items-center hx:justify-center hx:text-fg-muted hx:cursor-pointer hx:outline-none',
    'hx:transition-colors hx:duration-100 hx:hover:bg-surface-hover hx:hover:text-fg hx:active:bg-surface-pressed',
    'hx:focus-visible:bg-surface-hover hx:focus-visible:text-fg',
    'hx:data-disabled:pointer-events-none hx:data-disabled:text-fg-disabled',
    stepperWidths[size],
  );

  const handleValueChange = (nextValue: number | null, eventDetails: ValueChangeDetails) => {
    onValueChange?.(nextValue, eventDetails);
    if (!isControlled && !eventDetails.isCanceled) setUncontrolledValue(nextValue);
  };

  const handleValueCommitted = (nextValue: number | null, eventDetails: ValueCommitDetails) => {
    if (required && nextValue === null && eventDetails.reason === 'input-clear') {
      const changeDetails = createRequiredValueChangeDetails(eventDetails);
      onValueChange?.(0, changeDetails);
      if (!isControlled && !changeDetails.isCanceled) setUncontrolledValue(0);
      onValueCommitted?.(changeDetails.isCanceled ? null : 0, eventDetails);
      return;
    }
    onValueCommitted?.(nextValue, eventDetails);
  };

  return (
    <BaseNumberField.Root
      className="hx:w-full"
      format={{ ...format, minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits }}
      required={required}
      value={value}
      onValueChange={handleValueChange}
      onValueCommitted={handleValueCommitted}
      {...props}
    >
      {/* The `field` utility draws the frame and its states (focus halo, error, disabled, read-only). */}
      <BaseNumberField.Group
        data-variant={variant}
        className={cn('hx:field hx:overflow-hidden', sizeClassNames[size], className)}
      >
        <BaseNumberField.Input
          placeholder={placeholder}
          className={cn(
            // w-0 + flex-1: no intrinsic 20-character width, so the field fits narrow grid columns.
            'hx:h-full hx:w-0 hx:min-w-0 hx:flex-1 hx:bg-transparent hx:px-3 hx:type-data hx:text-inherit hx:outline-none',
            'hx:disabled:cursor-not-allowed',
            { left: 'hx:text-start', center: 'hx:text-center', right: 'hx:text-end' }[align],
          )}
        />
        {/*
          The input comes first in the DOM: wrapped in a <label> without `for`, the label targets its first labelable
          element. With the − button first, hovering or clicking the label would hover or press −. `order-first` puts
          − back on the left; both steppers are out of the tab order (tabindex -1), so keyboard focus is unchanged.
        */}
        {showSteppers && (
          <BaseNumberField.Decrement
            aria-label={decrementLabel}
            className={cn(stepperClassName, 'hx:order-first hx:border-e hx:border-border')}
          >
            <MinusIcon />
          </BaseNumberField.Decrement>
        )}
        {showSteppers && (
          <BaseNumberField.Increment
            aria-label={incrementLabel}
            className={cn(stepperClassName, 'hx:border-s hx:border-border')}
          >
            <PlusIcon />
          </BaseNumberField.Increment>
        )}
        {suffix != null && (
          <span className="hx:flex hx:h-full hx:shrink-0 hx:items-center hx:border-s hx:border-border hx:bg-surface-muted hx:px-3 hx:type-data hx:text-13 hx:text-fg-muted">
            {suffix}
          </span>
        )}
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}

function createRequiredValueChangeDetails(eventDetails: ValueCommitDetails): ValueChangeDetails {
  let isCanceled = false;
  let isPropagationAllowed = false;
  const details: ValueChangeDetails = {
    reason: 'input-blur' as const,
    event: eventDetails.event as FocusEvent,
    trigger: undefined,
    get isCanceled() {
      return isCanceled;
    },
    get isPropagationAllowed() {
      return isPropagationAllowed;
    },
    cancel: () => {
      isCanceled = true;
    },
    allowPropagation: () => {
      isPropagationAllowed = true;
    },
  };

  return details;
}
