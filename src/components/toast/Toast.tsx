import { Toast as BaseToast } from '@base-ui/react/toast';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon, XIcon } from '../../lib/icons';
import { inputGroupButtonClassName } from '../../lib/popupStyles';
import { buttonVariants } from '../button/Button';
import { Spinner } from '../spinner/Spinner';

/** `add`, `close`, `update` and `promise` from anywhere under the `ToastProvider`. */
export const useToast = BaseToast.useToastManager;

/** A manager to add toasts from outside React (an API client, a store); pass it to `ToastProvider`. */
export const createToastManager = BaseToast.createToastManager;

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export type ToastProviderProps = ComponentProps<typeof BaseToast.Provider> & {
  closeLabel?: string;
};

/**
 * Put it once around the app. Toasts stack at the bottom right (full width on phones), 6px corners and elevation
 * e2; hovering the stack fans it out, a swipe dismisses one.
 */
export function ToastProvider({ children, closeLabel = 'Close', ...props }: ToastProviderProps) {
  return (
    <BaseToast.Provider {...props}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="hx-toast-viewport">
          <ToastList closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function ToastList({ closeLabel }: { closeLabel: string }) {
  const { toasts } = useToast();
  return toasts.map((toast) => (
    <BaseToast.Root
      key={toast.id}
      toast={toast}
      className="hx-app hx-toast hx:rounded-md hx:border hx:border-transparent hx:bg-surface hx:text-fg hx:shadow-e2"
    >
      <BaseToast.Content className="hx-toast-content hx:flex hx:items-start hx:gap-3 hx:overflow-hidden hx:p-3.5">
        {toast.type && toastIcons[toast.type as ToastType]}
        <div className="hx:flex hx:min-w-0 hx:flex-1 hx:flex-col hx:gap-0.5">
          <BaseToast.Title className="hx:text-14 hx:font-semibold hx:text-fg" />
          <BaseToast.Description className="hx:text-14 hx:text-fg-muted" />
          <BaseToast.Action
            className={buttonVariants({ variant: 'outline', size: 'sm', className: 'hx:mt-2 hx:w-fit' })}
          />
        </div>
        <BaseToast.Close aria-label={closeLabel} className={cn(inputGroupButtonClassName, 'hx:-my-1 hx:-me-1.5')}>
          <XIcon />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ));
}

const iconClassName = 'hx:mt-0.5 hx:size-4.5';

const toastIcons: Record<ToastType, ReactNode> = {
  success: <SuccessIcon className={`${iconClassName} hx:text-success-text`} />,
  error: <ErrorIcon className={`${iconClassName} hx:text-error-text`} />,
  warning: <WarningIcon className={`${iconClassName} hx:text-warning-text`} />,
  info: <InfoIcon className={`${iconClassName} hx:text-info-text`} />,
  loading: <Spinner size="sm" className="hx:mt-0.5" />,
};
