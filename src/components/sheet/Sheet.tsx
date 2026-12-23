import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { keyboardScrollClassName, useKeyboardScroll } from '../../hooks/useKeyboardScroll';
import { cn, mergeClassName } from '../../lib/cn';
import { XIcon } from '../../lib/icons';
import { dialogBackdropClassName } from '../dialog/Dialog';

export function Sheet(props: ComponentProps<typeof BaseDialog.Root>) {
  return <BaseDialog.Root {...props} />;
}

export function SheetTrigger(props: ComponentProps<typeof BaseDialog.Trigger>) {
  return <BaseDialog.Trigger {...props} />;
}

export function SheetClose(props: ComponentProps<typeof BaseDialog.Close>) {
  return <BaseDialog.Close {...props} />;
}

export const sheetContentVariants = cva(
  [
    // Portaled to <body>: `hx-app` brings the font, text size and icon stroke.
    'hx-app hx:fixed hx:z-50 hx:flex hx:max-h-dvh hx:max-w-dvw hx:flex-col hx:overflow-hidden hx:text-fg hx:outline-none',
    // Square corners (the user's choice, it overrides the brief's 8px) and elevation e3. The border draws the edge in
    // dark and in forced colors, where shadows disappear.
    'hx:border-transparent hx:bg-surface hx:shadow-e3 hx:dark:border-border',
    'hx:transition-transform hx:duration-300 hx:ease-[cubic-bezier(0.1,0.9,0.2,1)] hx:motion-reduce:transition-none',
    'hx:data-ending-style:duration-200 hx:data-ending-style:ease-[cubic-bezier(0.9,0.1,1,0.2)]',
  ],
  {
    variants: {
      side: {
        top: [
          'hx:inset-x-0 hx:top-0 hx:h-full hx:w-full hx:border-b hx:pt-[env(safe-area-inset-top)]',
          'hx:data-starting-style:-translate-y-full hx:data-ending-style:-translate-y-full',
        ],
        right: [
          'hx:inset-y-0 hx:right-0 hx:h-full hx:w-full hx:border-l',
          'hx:pt-[env(safe-area-inset-top)] hx:pr-[env(safe-area-inset-right)] hx:pb-[env(safe-area-inset-bottom)]',
          'hx:data-starting-style:translate-x-full hx:data-ending-style:translate-x-full',
        ],
        bottom: [
          'hx:inset-x-0 hx:bottom-0 hx:h-full hx:w-full hx:border-t hx:pb-[env(safe-area-inset-bottom)]',
          'hx:data-starting-style:translate-y-full hx:data-ending-style:translate-y-full',
        ],
        left: [
          'hx:inset-y-0 hx:left-0 hx:h-full hx:w-full hx:border-r',
          'hx:pt-[env(safe-area-inset-top)] hx:pb-[env(safe-area-inset-bottom)] hx:pl-[env(safe-area-inset-left)]',
          'hx:data-starting-style:-translate-x-full hx:data-ending-style:-translate-x-full',
        ],
      },
      size: {
        sm: '',
        md: '',
        lg: '',
        full: '',
      },
    },
    compoundVariants: [
      { side: ['left', 'right'], size: 'sm', className: 'hx:max-w-sm' },
      { side: ['left', 'right'], size: 'md', className: 'hx:max-w-md' },
      { side: ['left', 'right'], size: 'lg', className: 'hx:max-w-xl' },
      { side: ['left', 'right'], size: 'full', className: 'hx:max-w-none' },
      { side: ['top', 'bottom'], size: 'sm', className: 'hx:max-h-64' },
      { side: ['top', 'bottom'], size: 'md', className: 'hx:max-h-96' },
      { side: ['top', 'bottom'], size: 'lg', className: 'hx:max-h-[32rem]' },
      { side: ['top', 'bottom'], size: 'full', className: 'hx:max-h-none' },
    ],
    defaultVariants: {
      side: 'right',
      size: 'md',
    },
  },
);

export type SheetContentProps = Omit<ComponentProps<typeof BaseDialog.Popup>, 'size'> &
  VariantProps<typeof sheetContentVariants> & {
    portalProps?: ComponentProps<typeof BaseDialog.Portal>;
  };

/** Put scrollable content in `SheetBody`: the header and footer stay in place. */
export function SheetContent({ className, side, size, portalProps, ...props }: SheetContentProps) {
  return (
    <BaseDialog.Portal {...portalProps}>
      <BaseDialog.Backdrop className={cn(dialogBackdropClassName, 'hx:motion-reduce:transition-none')} />
      <BaseDialog.Popup className={mergeClassName(sheetContentVariants({ side, size }), className)} {...props} />
    </BaseDialog.Portal>
  );
}

/** Leaves room on the right for a `SheetCloseButton`. */
export function SheetHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'hx:relative hx:flex hx:shrink-0 hx:flex-col hx:gap-2 hx:border-b hx:border-border hx:p-6 hx:pe-16',
        className,
      )}
      {...props}
    />
  );
}

export function SheetBody({ className, ref, ...props }: ComponentProps<'div'>) {
  const scrollRef = useKeyboardScroll(ref);
  return (
    <div
      ref={scrollRef}
      className={cn(
        'hx:min-h-0 hx:flex-1 hx:overflow-y-auto hx:overscroll-contain hx:p-6',
        keyboardScrollClassName,
        className,
      )}
      {...props}
    />
  );
}

/** Cancel on the left, the action on the right; stacked on narrow screens, the action on top. */
export function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'hx:flex hx:shrink-0 hx:flex-col-reverse hx:gap-2 hx:border-t hx:border-border hx:px-6 hx:py-4',
        'hx:sm:flex-row hx:sm:justify-end',
        className,
      )}
      {...props}
    />
  );
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={mergeClassName('hx:text-h3 hx:text-fg', className)} {...props} />;
}

export function SheetDescription({ className, ...props }: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={mergeClassName('hx:text-14 hx:text-fg-secondary', className)} {...props} />;
}

/** The × in the header's top right corner. Name it after what it closes (`aria-label`, default "Close"). */
export function SheetCloseButton({
  className,
  children = <XIcon className="hx:size-5" />,
  ...props
}: ComponentProps<typeof BaseDialog.Close>) {
  return (
    <BaseDialog.Close
      aria-label="Close"
      className={mergeClassName(
        [
          'hx:absolute hx:top-5 hx:right-5 hx:inline-flex hx:size-8 hx:items-center hx:justify-center hx:rounded-button',
          'hx:text-fg-secondary hx:transition-colors hx:duration-100',
          'hx:hover:bg-fill-hover hx:hover:text-fg hx:active:bg-fill-pressed hx:focus-ring',
          'hx:data-disabled:pointer-events-none hx:data-disabled:text-fg-disabled',
        ].join(' '),
        className,
      )}
      {...props}
    >
      {children}
    </BaseDialog.Close>
  );
}
