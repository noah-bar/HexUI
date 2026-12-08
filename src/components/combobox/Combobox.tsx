import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import type { ComponentProps } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from '../../lib/icons';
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
  triggerClassName,
  triggerSizeClassNames,
  type TriggerSize,
} from '../../lib/popupStyles';
import {
  SheetPopupTitle,
  sheetBackdropClassName,
  sheetPopupClassName,
  sheetPositionerClassName,
  useSheetPopup,
  type SheetPopupProps,
} from '../../lib/sheetPopup';
import { Spinner } from '../spinner/Spinner';

export const Combobox = BaseCombobox.Root;
export const ComboboxValue = BaseCombobox.Value;
export const ComboboxGroup = BaseCombobox.Group;
export const ComboboxCollection = BaseCombobox.Collection;
export const useComboboxFilter = BaseCombobox.useFilter;
export const createComboboxItems = BaseCombobox.createItems;

type InputGroupButtonsProps = {
  /** A × button that empties the field, shown once there is a value. Default `true`. */
  clearable?: boolean;
  clearLabel?: string;
  triggerLabel?: string;
};

export type ComboboxInputProps = Omit<ComponentProps<typeof BaseCombobox.Input>, 'className' | 'size'> &
  InputGroupButtonsProps & {
    /** Height, like `Input`: sm 32 / md 40 (default) / lg 48. */
    size?: TriggerSize;
    variant?: FieldVariant;
    /** Styles the frame. */
    className?: string;
  };

/** A field to type in, with a list to choose from: a field like `Input`, a clear button and a chevron. */
export function ComboboxInput({
  className,
  size = 'md',
  variant,
  clearable = true,
  clearLabel = 'Clear',
  triggerLabel = 'Show options',
  ...props
}: ComboboxInputProps) {
  return (
    <BaseCombobox.InputGroup
      data-variant={variant}
      className={cn(inputGroupClassName, triggerSizeClassNames[size], className)}
    >
      <BaseCombobox.Input className={inputGroupInputClassName} {...props} />
      <InputGroupButtons clearable={clearable} clearLabel={clearLabel} triggerLabel={triggerLabel} />
    </BaseCombobox.InputGroup>
  );
}

export type ComboboxChipsProps<Item> = Omit<ComboboxInputProps, 'size'> & {
  /** Defaults to the item's `label` (or `value`) property. */
  chipLabel?: (item: Item) => string;
  removeLabel?: (label: string) => string;
};

/** Several values (`multiple`): each chosen item is a chip with a × in the field; Backspace removes the last one. */
export function ComboboxChips<Item>({
  className,
  placeholder,
  variant,
  clearable = true,
  clearLabel = 'Clear all',
  triggerLabel = 'Show options',
  chipLabel = defaultLabel,
  removeLabel = (label) => `Remove ${label}`,
  ...props
}: ComboboxChipsProps<Item>) {
  return (
    <BaseCombobox.InputGroup
      data-variant={variant}
      className={cn(inputGroupClassName, 'hx:min-h-10 hx:py-1 hx:ps-1', className)}
    >
      <BaseCombobox.Value>
        {(value: Item[]) => (
          <BaseCombobox.Chips className="hx:flex hx:min-w-0 hx:flex-1 hx:flex-wrap hx:items-center hx:gap-1">
            {value.map((item, index) => {
              const label = chipLabel(item);
              return (
                <BaseCombobox.Chip
                  key={`${index}-${label}`}
                  className={[
                    'hx:inline-flex hx:h-7 hx:max-w-full hx:items-center hx:gap-0.5 hx:rounded-xs hx:ps-2 hx:pe-0.5',
                    'hx:bg-surface-hover hx:text-13 hx:text-fg',
                    'hx:outline-none hx:cursor-default hx:data-highlighted:bg-surface-pressed',
                  ].join(' ')}
                >
                  <span className="hx:truncate">{label}</span>
                  <BaseCombobox.ChipRemove
                    aria-label={removeLabel(label)}
                    className={cn(
                      inputGroupButtonClassName,
                      'hx:size-6 hx:hover:bg-surface-pressed hx:[&_svg]:size-3.5',
                    )}
                  >
                    <XIcon />
                  </BaseCombobox.ChipRemove>
                </BaseCombobox.Chip>
              );
            })}
            <BaseCombobox.Input
              placeholder={value.length > 0 ? undefined : placeholder}
              className={cn(inputGroupInputClassName, 'hx:h-7 hx:min-w-16 hx:ps-2')}
              {...props}
            />
          </BaseCombobox.Chips>
        )}
      </BaseCombobox.Value>
      <InputGroupButtons clearable={clearable} clearLabel={clearLabel} triggerLabel={triggerLabel} />
    </BaseCombobox.InputGroup>
  );
}

function InputGroupButtons({ clearable, clearLabel, triggerLabel }: InputGroupButtonsProps) {
  return (
    <div className="hx:flex hx:shrink-0 hx:items-center hx:self-center">
      {clearable && (
        <BaseCombobox.Clear aria-label={clearLabel} className={inputGroupButtonClassName}>
          <XIcon />
        </BaseCombobox.Clear>
      )}
      <BaseCombobox.Trigger
        aria-label={triggerLabel}
        className={cn(
          inputGroupButtonClassName,
          'hx:[&_svg]:transition-transform hx:data-popup-open:[&_svg]:rotate-180',
        )}
      >
        <ChevronDownIcon />
      </BaseCombobox.Trigger>
    </div>
  );
}

export type ComboboxTriggerProps = ComponentProps<typeof BaseCombobox.Trigger> & {
  /** Height, like `Input`: sm 32 / md 40 (default) / lg 48. */
  size?: TriggerSize;
  variant?: FieldVariant;
};

/** A button like `SelectTrigger`, for a combobox that searches inside its popup (with `ComboboxSearch`). */
export function ComboboxTrigger({ className, size = 'md', variant, children, ...props }: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger
      data-variant={variant}
      className={mergeClassName(
        `${triggerClassName} ${triggerSizeClassNames[size]} hx:data-placeholder:text-fg-placeholder`,
        className,
      )}
      {...props}
    >
      <span className="hx:truncate">{children}</span>
      <BaseCombobox.Icon className="hx:flex hx:text-fg-muted hx:transition-transform hx:duration-100 hx:data-popup-open:rotate-180">
        <ChevronDownIcon />
      </BaseCombobox.Icon>
    </BaseCombobox.Trigger>
  );
}

/** The search field at the top of the popup, under a rule. */
export function ComboboxSearch({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseCombobox.Input>, 'className'> & { className?: string }) {
  return (
    <div className={cn('hx:flex hx:shrink-0 hx:items-center hx:gap-2 hx:border-b hx:border-border hx:ps-3', className)}>
      <SearchIcon className="hx:text-fg-muted" />
      <BaseCombobox.Input className={cn(inputGroupInputClassName, 'hx:h-10 hx:ps-0 hx:pe-3')} {...props} />
    </div>
  );
}

type PositionerProps = ComponentProps<typeof BaseCombobox.Positioner>;

/**
 * `mobile="sheet"` suits a combobox opened by a `ComboboxTrigger`, with its `ComboboxSearch` inside the sheet; with a
 * `ComboboxInput` in the page, the sheet would open under the keyboard.
 */
export type ComboboxContentProps = ComponentProps<typeof BaseCombobox.Popup> &
  Pick<PositionerProps, 'side' | 'sideOffset' | 'align' | 'alignOffset'> &
  SheetPopupProps;

export function ComboboxContent({
  className,
  side,
  sideOffset = 4,
  align = 'start',
  alignOffset,
  mobile,
  sheetTitle,
  children,
  ...props
}: ComboboxContentProps) {
  const sheet = useSheetPopup(mobile);

  if (sheet) {
    return (
      <BaseCombobox.Portal>
        <BaseCombobox.Backdrop className={sheetBackdropClassName} />
        <BaseCombobox.Positioner className={sheetPositionerClassName}>
          {/* A fixed height: the sheet does not jump while the list filters. */}
          <BaseCombobox.Popup className={mergeClassName(`${sheetPopupClassName} hx:h-[85dvh]`, className)} {...props}>
            {sheetTitle && <SheetPopupTitle>{sheetTitle}</SheetPopupTitle>}
            {children}
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    );
  }

  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner
        className="hx:z-50 hx:outline-none"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <BaseCombobox.Popup className={mergeClassName(popupClassName, className)} {...props}>
          {children}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export function ComboboxList({ className, ...props }: ComponentProps<typeof BaseCombobox.List>) {
  return <BaseCombobox.List className={mergeClassName(listClassName, className)} {...props} />;
}

/** The selected item shows a Flame check on the right, like `SelectItem`. */
export function ComboboxItem({ className, children, ...props }: ComponentProps<typeof BaseCombobox.Item>) {
  return (
    <BaseCombobox.Item className={mergeClassName(itemClassName, className)} {...props}>
      <span className="hx:flex hx:min-w-0 hx:flex-1 hx:items-center hx:gap-2">{children}</span>
      <BaseCombobox.ItemIndicator className="hx:flex hx:text-accent">
        <CheckIcon />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

export function ComboboxEmpty({ className, ...props }: ComponentProps<typeof BaseCombobox.Empty>) {
  return <BaseCombobox.Empty className={mergeClassName(messageClassName, className)} {...props} />;
}

export type ComboboxStatusProps = ComponentProps<typeof BaseCombobox.Status> & {
  /** Shows the `Spinner` before the text. */
  loading?: boolean;
};

/** Stays mounted so screen readers announce changes: pass `children` conditionally, not the component. */
export function ComboboxStatus({ className, loading = false, children, ...props }: ComboboxStatusProps) {
  return (
    <BaseCombobox.Status className={mergeClassName(messageClassName, className)} {...props}>
      {children != null && children !== false && (
        <>
          {loading && <Spinner size="sm" />}
          {children}
        </>
      )}
    </BaseCombobox.Status>
  );
}

export function ComboboxGroupLabel({ className, ...props }: ComponentProps<typeof BaseCombobox.GroupLabel>) {
  return <BaseCombobox.GroupLabel className={mergeClassName(groupLabelClassName, className)} {...props} />;
}

export function ComboboxSeparator({ className, ...props }: ComponentProps<typeof BaseCombobox.Separator>) {
  return <BaseCombobox.Separator className={mergeClassName(separatorClassName, className)} {...props} />;
}

function defaultLabel(item: unknown): string {
  if (item && typeof item === 'object') {
    if ('label' in item && item.label != null) return String(item.label);
    if ('value' in item && item.value != null) return String(item.value);
  }
  return String(item ?? '');
}
