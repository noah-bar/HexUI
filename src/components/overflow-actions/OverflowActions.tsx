import { createContext, useContext, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { EllipsisIcon } from '../../lib/icons';
import { MOBILE_QUERY } from '../../lib/sheetPopup';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Button } from '../button/Button';
import { Menu, MenuContent, MenuItem, MenuLinkItem, MenuSeparator, MenuTrigger } from '../menu/Menu';
import { PageHeaderActionSeparator } from '../page-header/PageHeader';
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/Tooltip';

/**
 * How the actions draw themselves: `inline`, all as buttons (a wide screen); `pinned`, only the pinned ones, as buttons
 * before the `…`; `menu`, the others, as items of the `…` menu.
 */
type Mode = 'inline' | 'pinned' | 'menu';
const ModeContext = createContext<Mode>('inline');

export type OverflowActionsProps = {
  /** The accessible name of the `…` button: “More actions”. */
  label: string;
  /** Below this media query, the actions go in the `…` menu: phones, by default (under 768px). */
  query?: string;
  /**
   * Where the menu opens when it is a popup, that is with a `query` wider than a phone: `top` when the bar is at the
   * bottom of the screen. On a phone, it is a sheet from the bottom, under the thumb.
   */
  side?: 'top' | 'bottom';
  /** Heading of the sheet on a phone, such as the page's name: “Device”. */
  sheetTitle?: ReactNode;
  /**
   * Text beside the dots, where there is room: “More”. Its accessible name stays `label`, which must contain it
   * (“More actions”). Without it, the dots alone, with `label` in a tooltip.
   */
  triggerText?: string;
  /** `OverflowAction`s, and `OverflowSeparator`s between their groups. */
  children: ReactNode;
};

/**
 * Commands of a toolbar, such as a `PageHeaderActions`, that fold into a `…` menu on phones: buttons on a wide screen,
 * menu items on a narrow one, written once. A command that must stay in reach on a phone, such as a scan, is `pinned`:
 * it stays a button, before the `…`. The search and the filters go outside.
 */
export function OverflowActions({
  label,
  query = MOBILE_QUERY,
  side = 'bottom',
  sheetTitle,
  triggerText,
  children,
}: OverflowActionsProps) {
  const folded = useMediaQuery(query);
  if (!folded) return <>{children}</>;
  return (
    <>
      <ModeContext.Provider value="pinned">{children}</ModeContext.Provider>
      <Menu>
        {triggerText ? (
          <MenuTrigger aria-label={label} render={<Button variant="ghost" size="sm" startIcon={<EllipsisIcon />} />}>
            {triggerText}
          </MenuTrigger>
        ) : (
          <Tooltip>
            <TooltipTrigger
              render={
                <MenuTrigger render={<Button variant="ghost" size="sm" iconOnly startIcon={<EllipsisIcon />} />}>
                  {label}
                </MenuTrigger>
              }
            />
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        )}
        <MenuContent side={side} align="end" mobile="sheet" sheetTitle={sheetTitle}>
          <ModeContext.Provider value="menu">{children}</ModeContext.Provider>
        </MenuContent>
      </Menu>
    </>
  );
}

export type OverflowActionProps = Omit<
  ComponentProps<typeof Button>,
  'variant' | 'size' | 'startIcon' | 'endIcon' | 'iconOnly' | 'children' | 'render' | 'nativeButton'
> & {
  icon: ReactNode;
  label: string;
  /** Shows the label on the button, for the main command; the others show it in a tooltip. Always shown in the menu. */
  showLabel?: boolean;
  /** `primary` for the main command (Flame text), `danger` for a deletion, placed last. */
  variant?: 'default' | 'primary' | 'danger';
  /** A link in place of a button: the link element, such as a router `<Link to="…" />`. */
  render?: ReactElement;
  /** Stays a button on a phone too, before the `…`: a command used there all the time, such as a scan. */
  pinned?: boolean;
};

/** A command of `OverflowActions`: a ghost button on a wide screen, an item of the `…` menu on a phone. */
export function OverflowAction({
  icon,
  label,
  showLabel = false,
  variant = 'default',
  render,
  pinned = false,
  onClick,
  disabled,
  ...props
}: OverflowActionProps) {
  const mode = useContext(ModeContext);
  if (mode === 'pinned' && !pinned) return null;
  if (mode === 'menu' && pinned) return null;

  if (mode === 'menu') {
    const content = (
      <>
        {icon}
        {label}
      </>
    );
    if (render) return <MenuLinkItem render={render}>{content}</MenuLinkItem>;
    return (
      <MenuItem
        variant={variant === 'danger' ? 'danger' : 'default'}
        disabled={disabled}
        onClick={onClick as ComponentProps<typeof MenuItem>['onClick']}
      >
        {content}
      </MenuItem>
    );
  }

  const button = (
    <Button
      variant={variant === 'primary' ? 'ghost-primary' : variant === 'danger' ? 'ghost-danger' : 'ghost'}
      size="sm"
      startIcon={icon}
      iconOnly={!showLabel}
      render={render}
      nativeButton={render ? false : undefined}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {label}
    </Button>
  );
  if (showLabel) return button;
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

// A pinned action leaves its group: a separator with no item left on one side does not show.
const menuSeparatorClassName = 'hx:first:hidden hx:[[role=separator]+&]:hidden hx:not-[:has(~[role=menuitem])]:hidden';

/** Between two groups of `OverflowActions`: a vertical rule in the toolbar, a horizontal one in the menu. */
export function OverflowSeparator() {
  const mode = useContext(ModeContext);
  if (mode === 'pinned') return null;
  return mode === 'menu' ? <MenuSeparator className={menuSeparatorClassName} /> : <PageHeaderActionSeparator />;
}
