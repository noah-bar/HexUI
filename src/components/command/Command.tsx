import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import type { ComponentProps, ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import { SearchIcon } from '../../lib/icons';
import { groupLabelClassName, itemClassName, messageClassName, separatorClassName } from '../../lib/popupStyles';
import { dialogBackdropClassName, dialogSurfaceClassName } from '../dialog/Dialog';

export const CommandGroup = BaseAutocomplete.Group;
export const CommandCollection = BaseAutocomplete.Collection;

export type CommandProps = ComponentProps<typeof BaseAutocomplete.Root> & {
  className?: string;
};

/**
 * A searchable list of actions and destinations. Always open and inline: put it in a `CommandDialog`, a `Popover` or
 * a panel. The first match is highlighted, so typing then Enter runs it.
 */
export function Command({ className, children, ...props }: CommandProps) {
  return (
    <div className={cn('hx:flex hx:min-h-0 hx:w-full hx:flex-col hx:text-14 hx:text-fg', className)}>
      <BaseAutocomplete.Root open inline autoHighlight="always" keepHighlight {...props}>
        {children}
      </BaseAutocomplete.Root>
    </div>
  );
}

/** The search field at the top, under a rule; 16px text on phones so iOS does not zoom. */
export function CommandInput({
  className,
  ...props
}: Omit<ComponentProps<typeof BaseAutocomplete.Input>, 'className'> & { className?: string }) {
  return (
    <BaseAutocomplete.InputGroup
      className={cn('hx:flex hx:shrink-0 hx:items-center hx:gap-2.5 hx:border-b hx:border-border hx:px-4', className)}
    >
      <SearchIcon className="hx:text-fg-muted" />
      <BaseAutocomplete.Input
        className="hx:h-12 hx:min-w-0 hx:flex-1 hx:bg-transparent hx:text-[15px] hx:text-fg hx:outline-none hx:placeholder:text-fg-placeholder hx:max-sm:text-[16px]"
        {...props}
      />
    </BaseAutocomplete.InputGroup>
  );
}

export function CommandList({ className, ...props }: ComponentProps<typeof BaseAutocomplete.List>) {
  return (
    <BaseAutocomplete.List
      className={mergeClassName(
        'hx:max-h-80 hx:min-h-0 hx:overflow-y-auto hx:overscroll-contain hx:p-1.5 hx:scroll-py-1.5 hx:outline-none hx:data-empty:p-0',
        className,
      )}
      {...props}
    />
  );
}

export function CommandEmpty({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Empty>) {
  return (
    <BaseAutocomplete.Empty
      className={mergeClassName(cn(messageClassName, 'hx:not-empty:py-8'), className)}
      {...props}
    />
  );
}

export function CommandGroupLabel({ className, ...props }: ComponentProps<typeof BaseAutocomplete.GroupLabel>) {
  return <BaseAutocomplete.GroupLabel className={mergeClassName(groupLabelClassName, className)} {...props} />;
}

/** Run it with `onClick`, also fired by Enter. */
export function CommandItem({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Item>) {
  return (
    <BaseAutocomplete.Item
      className={mergeClassName(cn(itemClassName, 'hx:cursor-pointer hx:[&_svg]:text-fg-muted'), className)}
      {...props}
    />
  );
}

export function CommandSeparator({ className, ...props }: ComponentProps<typeof BaseAutocomplete.Separator>) {
  return <BaseAutocomplete.Separator className={mergeClassName(separatorClassName, className)} {...props} />;
}

/** A keyboard shortcut, in IBM Plex Mono like `MenuShortcut`. */
export function CommandShortcut({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd className={cn('hx:ms-auto hx:ps-4 hx:type-data hx:text-12 hx:text-fg-muted', className)} {...props} />;
}

export type CommandDialogProps = ComponentProps<typeof BaseDialog.Root> & {
  /** Read out for the dialog. */
  title?: string;
  className?: string;
  children?: ReactNode;
};

/** The command palette: a `Command` in a dialog near the top of the screen (6px, elevation e3, over the veil). */
export function CommandDialog({ title = 'Command palette', className, children, ...props }: CommandDialogProps) {
  return (
    <BaseDialog.Root {...props}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={dialogBackdropClassName} />
        <BaseDialog.Popup
          aria-label={title}
          className={cn(
            // Near the top rather than centered, so the list grows downwards without moving the search field.
            'hx:fixed hx:top-[12vh] hx:left-1/2 hx:z-50 hx:-translate-x-1/2 hx:overflow-hidden',
            'hx:flex hx:max-h-[min(32rem,80vh)] hx:w-xl hx:max-w-[calc(100vw-2rem)] hx:flex-col',
            dialogSurfaceClassName,
            className,
          )}
        >
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
