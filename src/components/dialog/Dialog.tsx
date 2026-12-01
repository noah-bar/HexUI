import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import type { ComponentProps } from 'react';
import { cn, mergeClassName } from '../../lib/cn';

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export type DialogContentProps = ComponentProps<typeof BaseDialog.Popup> & {
  portalProps?: ComponentProps<typeof BaseDialog.Portal>;
};

/** Shared with AlertDialog and CommandDialog. */
export const dialogBackdropClassName = [
  'hx:fixed hx:inset-0 hx:z-50 hx:min-h-dvh hx:bg-overlay',
  'hx:transition-opacity hx:duration-200 hx:data-starting-style:opacity-0 hx:data-ending-style:opacity-0',
  'hx:supports-[-webkit-touch-callout:none]:absolute',
].join(' ');

/**
 * The panel and its open/close animation, without the position: 6px corners like every floating container (the
 * user's choice, it overrides the brief's 8px) and elevation e3.
 */
export const dialogSurfaceClassName = [
  // Portaled to <body>: `hx-app` brings the font, text size and icon stroke even when the app puts it lower down.
  'hx-app hx:rounded-md hx:bg-surface hx:text-fg hx:shadow-e3',
  // Transparent border: the edge shows in forced colors, where shadows disappear.
  'hx:border hx:border-transparent',
  'hx:outline-none hx:transition-[scale,opacity] hx:duration-200 hx:ease-[cubic-bezier(0.1,0.9,0.2,1)]',
  'hx:data-starting-style:scale-95 hx:data-starting-style:opacity-0',
  'hx:data-ending-style:scale-95 hx:data-ending-style:opacity-0 hx:data-ending-style:duration-100',
  'hx:motion-reduce:transition-opacity',
].join(' ');

export const dialogPopupClassName = [
  'hx:fixed hx:top-1/2 hx:left-1/2 hx:z-50 hx:-translate-x-1/2 hx:-translate-y-1/2',
  'hx:flex hx:max-h-[calc(100dvh-2rem)] hx:w-lg hx:max-w-[calc(100vw-2rem)] hx:flex-col hx:gap-6 hx:overflow-y-auto hx:p-6',
  dialogSurfaceClassName,
].join(' ');

export function DialogContent({ className, portalProps, ...props }: DialogContentProps) {
  return (
    <BaseDialog.Portal {...portalProps}>
      <BaseDialog.Backdrop className={dialogBackdropClassName} />
      <BaseDialog.Popup className={mergeClassName(dialogPopupClassName, className)} {...props} />
    </BaseDialog.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('hx:flex hx:flex-col hx:gap-2', className)} {...props} />;
}

/** Cancel on the left, the action on the right (the brief); stacked on narrow screens, the action on top. */
export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('hx:flex hx:flex-col-reverse hx:gap-2 hx:sm:flex-row hx:sm:justify-end', className)}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={mergeClassName('hx:text-h3 hx:text-fg', className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={mergeClassName('hx:text-14 hx:text-fg-secondary', className)} {...props} />;
}
