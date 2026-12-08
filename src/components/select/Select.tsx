import { Select as BaseSelect } from '@base-ui/react/select';
import type { ComponentProps } from 'react';
import { mergeClassName } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { CheckIcon, ChevronDownIcon } from '../../lib/icons';
import {
  groupLabelClassName,
  itemClassName,
  popupSurfaceClassName,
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

export const Select = BaseSelect.Root;
export const SelectGroup = BaseSelect.Group;

export type SelectTriggerProps = ComponentProps<typeof BaseSelect.Trigger> & {
  /** Height, like `Input`: sm 32 / md 40 (default) / lg 48. */
  size?: TriggerSize;
  variant?: FieldVariant;
};

/** The same frame as a field: hover, focus halo (also while open), error and disabled states included. */
export function SelectTrigger({ className, children, size = 'md', variant, ...props }: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      data-variant={variant}
      className={mergeClassName(`${triggerClassName} ${triggerSizeClassNames[size]}`, className)}
      {...props}
    >
      {children}
      <BaseSelect.Icon className="hx:flex hx:text-fg-muted hx:transition-transform hx:duration-100 hx:data-popup-open:rotate-180">
        <ChevronDownIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export function SelectValue({ className, ...props }: ComponentProps<typeof BaseSelect.Value>) {
  return (
    <BaseSelect.Value
      className={mergeClassName('hx:truncate hx:data-placeholder:text-fg-placeholder', className)}
      {...props}
    />
  );
}

type PositionerProps = ComponentProps<typeof BaseSelect.Positioner>;

export type SelectContentProps = ComponentProps<typeof BaseSelect.Popup> &
  Pick<PositionerProps, 'side' | 'sideOffset' | 'align' | 'alignOffset' | 'alignItemWithTrigger'> &
  SheetPopupProps;

export function SelectContent({
  className,
  children,
  side,
  sideOffset = 4,
  align,
  alignOffset,
  alignItemWithTrigger = false,
  mobile,
  sheetTitle,
  ...props
}: SelectContentProps) {
  const sheet = useSheetPopup(mobile);

  if (sheet) {
    return (
      <BaseSelect.Portal>
        <BaseSelect.Backdrop className={sheetBackdropClassName} />
        <BaseSelect.Positioner className={sheetPositionerClassName} alignItemWithTrigger={false}>
          <BaseSelect.Popup className={mergeClassName(sheetPopupClassName, className)} {...props}>
            {sheetTitle && <SheetPopupTitle>{sheetTitle}</SheetPopupTitle>}
            <BaseSelect.List className="hx:min-h-0 hx:flex-1 hx:overflow-y-auto hx:overscroll-contain hx:p-1 hx:scroll-py-1">
              {children}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    );
  }

  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        className="hx:z-50 hx:outline-none"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <BaseSelect.Popup
          className={mergeClassName(
            [
              popupSurfaceClassName,
              'hx:min-w-(--anchor-width) hx:p-1',
              'hx:data-[side=none]:data-starting-style:opacity-100 hx:data-[side=none]:data-starting-style:transition-none',
            ].join(' '),
            className,
          )}
          {...props}
        >
          <BaseSelect.List className="hx:max-h-[min(var(--available-height),24rem)] hx:overflow-y-auto hx:scroll-py-1">
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

/** The selected item shows a Flame check on the right. */
export function SelectItem({ className, children, ...props }: ComponentProps<typeof BaseSelect.Item>) {
  return (
    <BaseSelect.Item className={mergeClassName(itemClassName, className)} {...props}>
      <BaseSelect.ItemText className="hx:min-w-0 hx:flex-1 hx:truncate">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="hx:flex hx:text-accent">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export function SelectGroupLabel({ className, ...props }: ComponentProps<typeof BaseSelect.GroupLabel>) {
  return <BaseSelect.GroupLabel className={mergeClassName(groupLabelClassName, className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: ComponentProps<typeof BaseSelect.Separator>) {
  return <BaseSelect.Separator className={mergeClassName(separatorClassName, className)} {...props} />;
}
