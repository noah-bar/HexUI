import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ComponentProps, RefAttributes } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import type { FieldVariant } from '../../lib/field';
import { CheckIcon, ChevronRightIcon } from '../../lib/icons';
import {
  groupLabelClassName,
  itemClassName as listItemClassName,
  popupSurfaceClassName,
  separatorClassName,
} from '../../lib/popupStyles';
import {
  SheetPopupTitle,
  sheetBackdropClassName,
  sheetPopupClassName,
  sheetPositionerClassName,
  useSheetPopup,
  type SheetPopupProps,
} from '../../lib/sheetPopup';

export const Menu = BaseMenu.Root;
export const MenuGroup = BaseMenu.Group;
export const MenuRadioGroup = BaseMenu.RadioGroup;
export const MenuSub = BaseMenu.SubmenuRoot;

export type MenuTriggerProps<Payload = unknown> = BaseMenu.Trigger.Props<Payload> &
  RefAttributes<HTMLElement> & {
    /** An unframed command-bar trigger. */
    variant?: FieldVariant;
  };

export function MenuTrigger<Payload>({ variant, className, ...props }: MenuTriggerProps<Payload>) {
  if (variant !== 'ghost') {
    return <BaseMenu.Trigger className={className} {...props} />;
  }

  return (
    <BaseMenu.Trigger
      data-variant="ghost"
      className={mergeClassName(
        'hx:field hx:h-8 hx:w-auto hx:gap-2 hx:px-3 hx:text-13 hx:whitespace-nowrap',
        className,
      )}
      {...props}
    />
  );
}

type PositionerProps = ComponentProps<typeof BaseMenu.Positioner>;

export type MenuContentProps = ComponentProps<typeof BaseMenu.Popup> &
  Pick<PositionerProps, 'side' | 'sideOffset' | 'align' | 'alignOffset'> &
  SheetPopupProps;

// The popup does not scroll; an inner wrapper does, so the rounded edge stays put.
/** Shared with ContextMenu. */
export const menuPopupClassName = `${popupSurfaceClassName} hx:flex hx:min-w-48 hx:max-h-(--available-height) hx:flex-col`;

export function MenuContent({
  className,
  children,
  side,
  sideOffset = 4,
  align = 'start',
  alignOffset,
  mobile,
  sheetTitle,
  ...props
}: MenuContentProps) {
  const sheet = useSheetPopup(mobile);

  if (sheet) {
    return (
      <BaseMenu.Portal>
        <BaseMenu.Backdrop className={sheetBackdropClassName} />
        <BaseMenu.Positioner className={sheetPositionerClassName}>
          <BaseMenu.Popup className={mergeClassName(sheetPopupClassName, className)} {...props}>
            {sheetTitle && <SheetPopupTitle>{sheetTitle}</SheetPopupTitle>}
            <div className="hx:min-h-0 hx:overflow-y-auto hx:overscroll-contain hx:p-1">{children}</div>
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    );
  }

  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        className="hx:z-50 hx:outline-none"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <BaseMenu.Popup className={mergeClassName(menuPopupClassName, className)} {...props}>
          <div className="hx:min-h-0 hx:overflow-y-auto hx:overscroll-contain hx:p-1">{children}</div>
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** A submenu always floats beside its parent item, even when the menu opens as a sheet. */
export function MenuSubContent({
  side = 'inline-end',
  sideOffset = 2,
  alignOffset = -5,
  ...props
}: Omit<MenuContentProps, keyof SheetPopupProps>) {
  return <MenuContent side={side} sideOffset={sideOffset} alignOffset={alignOffset} {...props} />;
}

const itemClassName = `${listItemClassName} hx:w-full hx:[&_svg]:text-fg-muted`;

export type MenuItemProps = ComponentProps<typeof BaseMenu.Item> & {
  variant?: 'default' | 'danger';
};

export function MenuItem({ className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={mergeClassName(
        cn(
          itemClassName,
          variant === 'danger' && 'hx:text-danger-text hx:[&_svg]:text-danger-text hx:data-highlighted:bg-danger-soft',
        ),
        className,
      )}
      {...props}
    />
  );
}

/** An item that is a link: pass the link element in `render`, such as a router `<Link to="…" />`. */
export function MenuLinkItem({ className, ...props }: ComponentProps<typeof BaseMenu.LinkItem>) {
  return (
    <BaseMenu.LinkItem
      className={mergeClassName(`${itemClassName} hx:text-fg hx:no-underline`, className)}
      {...props}
    />
  );
}

export function MenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof BaseMenu.CheckboxItem>) {
  return (
    <BaseMenu.CheckboxItem className={mergeClassName(cn(itemClassName, 'hx:relative hx:ps-8'), className)} {...props}>
      <BaseMenu.CheckboxItemIndicator className="hx:absolute hx:start-2.5 hx:flex hx:[&_svg]:text-accent!">
        <CheckIcon />
      </BaseMenu.CheckboxItemIndicator>
      {children}
    </BaseMenu.CheckboxItem>
  );
}

/** The chosen item shows a Flame hexagon, like `Radio`: never a circle. */
export function MenuRadioItem({ className, children, ...props }: ComponentProps<typeof BaseMenu.RadioItem>) {
  return (
    <BaseMenu.RadioItem className={mergeClassName(cn(itemClassName, 'hx:relative hx:ps-8'), className)} {...props}>
      <BaseMenu.RadioItemIndicator className="hx:absolute hx:start-3.5 hx:w-2 hx:shape-hex hx:aspect-hex hx:bg-accent" />
      {children}
    </BaseMenu.RadioItem>
  );
}

export function MenuSubTrigger({ className, children, ...props }: ComponentProps<typeof BaseMenu.SubmenuTrigger>) {
  return (
    <BaseMenu.SubmenuTrigger
      className={mergeClassName(cn(itemClassName, 'hx:data-popup-open:bg-fill-hover'), className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="hx:ms-auto" />
    </BaseMenu.SubmenuTrigger>
  );
}

export function MenuGroupLabel({ className, ...props }: ComponentProps<typeof BaseMenu.GroupLabel>) {
  return <BaseMenu.GroupLabel className={mergeClassName(groupLabelClassName, className)} {...props} />;
}

export function MenuSeparator({ className, ...props }: ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator className={mergeClassName(separatorClassName, className)} {...props} />;
}

/** A keyboard shortcut, in IBM Plex Mono. */
export function MenuShortcut({ className, ...props }: ComponentProps<'span'>) {
  return <span className={cn('hx:ms-auto hx:ps-4 hx:type-data hx:text-12 hx:text-fg-muted', className)} {...props} />;
}
