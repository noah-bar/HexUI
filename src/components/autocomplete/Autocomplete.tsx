import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete';
import type { ComponentProps } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { XIcon } from '../../lib/icons';
import {
  groupLabelClassName,
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupInputClassName,
  itemClassName,
  listClassName,
  messageClassName,
  popupClassName,
  separatorClassName,
  triggerSizeClassNames,
  type TriggerSize,
} from '../../lib/popupStyles';
import { Spinner } from '../spinner/Spinner';

export const Autocomplete = BaseAutocomplete.Root;
export const AutocompleteGroup = BaseAutocomplete.Group;
export const AutocompleteCollection = BaseAutocomplete.Collection;
export const useAutocompleteFilter = BaseAutocomplete.useFilter;

export type AutocompleteInputProps = Omit<ComponentProps<typeof BaseAutocomplete.Input>, 'className' | 'size'> & {
  /** Height, like `Input`: sm 32 / md 40 (default) / lg 48. */
  size?: TriggerSize;
  variant?: FieldVariant;
  /** A × button that empties the field, shown once there is text. Default `true`. */
  clearable?: boolean;
  clearLabel?: string;
  /** Styles the frame. */
  className?: string;
};

/** Free text with suggestions: a field like `Input`. Link a `Label` to it with `htmlFor` and the input's `id`. */
export function AutocompleteInput({
  className,
  size = 'md',
  variant,
  clearable = true,
  clearLabel = 'Clear',
  ...props
}: AutocompleteInputProps) {
  return (
    <BaseAutocomplete.InputGroup
      data-variant={variant}
      className={cn(inputGroupClassName, triggerSizeClassNames[size], className)}
    >
      <BaseAutocomplete.Input className={inputGroupInputClassName} {...props} />
      {clearable && (
        <BaseAutocomplete.Clear aria-label={clearLabel} className={inputGroupButtonClassName}>
          <XIcon />
        </BaseAutocomplete.Clear>
      )}
    </BaseAutocomplete.InputGroup>
  );
}

type PositionerProps = ComponentProps<typeof BaseAutocomplete.Positioner>;

export type AutocompleteContentProps = ComponentProps<typeof BaseAutocomplete.Popup> &
  Pick<PositionerProps, 'side' | 'sideOffset' | 'align' | 'alignOffset'>;

export function AutocompleteContent({
  className,
  side,
  sideOffset = 4,
  align = 'start',
  alignOffset,
  ...props
}: AutocompleteContentProps) {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner
        className="hx:z-50 hx:outline-none"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <BaseAutocomplete.Popup className={mergeClassName(popupClassName, className)} {...props} />
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

export function AutocompleteList({ className, ...props }: ComponentProps<typeof BaseAutocomplete.List>) {
  return <BaseAutocomplete.List className={mergeClassName(listClassName, className)} {...props} />;
}

export function AutocompleteItem({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Item>) {
  return <BaseAutocomplete.Item className={mergeClassName(itemClassName, className)} {...props} />;
}

export function AutocompleteEmpty({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Empty>) {
  return <BaseAutocomplete.Empty className={mergeClassName(messageClassName, className)} {...props} />;
}

export type AutocompleteStatusProps = ComponentProps<typeof BaseAutocomplete.Status> & {
  /** Shows the `Spinner` before the text. */
  loading?: boolean;
};

/** Stays mounted so screen readers announce changes: pass `children` conditionally, not the component. */
export function AutocompleteStatus({ className, loading = false, children, ...props }: AutocompleteStatusProps) {
  return (
    <BaseAutocomplete.Status className={mergeClassName(messageClassName, className)} {...props}>
      {children != null && children !== false && (
        <>
          {loading && <Spinner size="sm" />}
          {children}
        </>
      )}
    </BaseAutocomplete.Status>
  );
}

export function AutocompleteGroupLabel({ className, ...props }: ComponentProps<typeof BaseAutocomplete.GroupLabel>) {
  return <BaseAutocomplete.GroupLabel className={mergeClassName(groupLabelClassName, className)} {...props} />;
}

export function AutocompleteSeparator({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Separator>) {
  return <BaseAutocomplete.Separator className={mergeClassName(separatorClassName, className)} {...props} />;
}
