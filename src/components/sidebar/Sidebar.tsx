import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { MOBILE_QUERY } from '../../lib/sheetPopup';
import { cn, mergeClassName } from '../../lib/cn';
import { ChevronRightIcon } from '../../lib/icons';
import { Button } from '../button/Button';
import { SafeArea } from '../safe-area/SafeArea';
import { Sheet, SheetContent, SheetTitle } from '../sheet/Sheet';
import { Skeleton } from '../skeleton/Skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../tooltip/Tooltip';
import { SidebarResizer, SidebarWidthContext } from './SidebarResizer';

type SidebarContextValue = {
  state: 'expanded' | 'collapsed';
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);
// The mobile Sheet portals into the provider, so it inherits the width variables set on it.
const SidebarPortalContext = createContext<HTMLDivElement | null>(null);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) throw new Error('useSidebar must be used within <SidebarProvider>.');
  return context;
}

export type SidebarProviderProps = ComponentProps<'div'> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Key under which the expanded or collapsed state is saved in localStorage, and the width under `<key>-width`. */
  storageKey?: string;
};

function readStored(key: string | undefined) {
  if (!key || typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Storage blocked (private mode, quota): the state just won't survive a reload.
  }
}

function readStoredOpen(storageKey: string | undefined, fallback: boolean) {
  const value = readStored(storageKey);
  return value === null ? fallback : value === 'true';
}

function readStoredWidth(storageKey: string | undefined) {
  return Number(readStored(storageKey && `${storageKey}-width`)) || null;
}

export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  storageKey,
  className,
  style,
  ref,
  children,
  ...props
}: SidebarProviderProps) {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);
  const providerRef = useCallback(
    (node: HTMLDivElement | null) => {
      setPortalContainer(node);
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  const [viewportProbe, setViewportProbe] = useState<HTMLDivElement | null>(null);
  useViewportHeight(portalContainer, viewportProbe);
  const [openMobile, setOpenMobile] = useState(false);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(() => readStoredOpen(storageKey, defaultOpen));
  const open = openProp ?? uncontrolledOpen;

  const setOpen = useCallback(
    (value: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(value);
      if (storageKey) writeStored(storageKey, String(value));
      onOpenChange?.(value);
    },
    [openProp, onOpenChange, storageKey],
  );

  const [width, setWidthState] = useState(() => readStoredWidth(storageKey));
  const setWidth = useCallback(
    (value: number | null) => {
      setWidthState(value);
      if (storageKey) writeStored(`${storageKey}-width`, value === null ? null : String(value));
    },
    [storageKey],
  );
  const widthValue = useMemo(() => ({ width, setWidth }), [width, setWidth]);

  const toggleSidebar = useCallback(() => {
    if (isMobile) setOpenMobile((value) => !value);
    else setOpen(!open);
  }, [isMobile, open, setOpen]);

  const value = useMemo<SidebarContextValue>(
    () => ({
      state: open ? 'expanded' : 'collapsed',
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
    }),
    [open, setOpen, openMobile, isMobile, toggleSidebar],
  );

  return (
    <SidebarContext value={value}>
      <SidebarPortalContext value={portalContainer}>
        <TooltipProvider delay={0}>
          <SafeArea
            ref={providerRef}
            className={cn('hx:min-h-(--hx-viewport-height) hx:w-full hx:overflow-x-clip hx:text-fg', className)}
            // Sticky, it hides the page scrolling under the translucent status bar of an installed app.
            topClassName="hx:sticky hx:top-0 hx:z-30 hx:bg-[var(--hx-page-bg,var(--hx-bg))]"
            style={
              {
                '--hx-viewport-height': '100svh',
                '--hx-sidebar-width': '14rem',
                '--hx-sidebar-width-icon': '3rem',
                '--hx-sidebar-width-mobile': 'min(calc(100vw - 3rem), 24rem)',
                ...style,
                // Never more than half the window, also when it shrinks after the resize.
                ...(width !== null && { '--hx-sidebar-width': `min(${width}px, 50vw)` }),
              } as CSSProperties
            }
            {...props}
          >
            <div
              ref={setViewportProbe}
              aria-hidden="true"
              className="hx:pointer-events-none hx:invisible hx:fixed hx:inset-0"
            />
            <SidebarWidthContext value={widthValue}>
              <div className="hx:flex hx:flex-1">{children}</div>
            </SidebarWidthContext>
          </SafeArea>
        </TooltipProvider>
      </SidebarPortalContext>
    </SidebarContext>
  );
}

/**
 * Sets `--hx-viewport-height` on the provider to the height of a `fixed inset-0` element: the real window. Viewport
 * units are wrong in an iOS app installed on the home screen, where `100svh` leaves out the status bar.
 */
function useViewportHeight(provider: HTMLDivElement | null, probe: HTMLDivElement | null) {
  useEffect(() => {
    if (!provider || !probe || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      provider.style.setProperty('--hx-viewport-height', `${entry.contentRect.height}px`);
    });
    observer.observe(probe);
    return () => observer.disconnect();
  }, [provider, probe]);
}

export type SidebarProps = ComponentProps<'div'> & {
  side?: 'left' | 'right';
  collapsible?: 'offcanvas' | 'icon' | 'none';
  mobileTitle?: string;
  /**
   * The user changes its width from its edge: by dragging, with the arrow keys, and back to the default width with a
   * double-click or Enter. Replaces the `SidebarRail`, on the same edge.
   */
  resizable?: boolean;
  resizeLabel?: string;
};

/**
 * The application's navigation: a card floating 8px from the edges of the window, 16px from the page beside it (the
 * page's own 8px included). Below 768px, a drawer.
 */
export function Sidebar({
  side = 'left',
  collapsible = 'offcanvas',
  mobileTitle = 'Navigation',
  resizable = false,
  resizeLabel = 'Resize sidebar',
  className,
  children,
  ...props
}: SidebarProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const portalContainer = useContext(SidebarPortalContext);
  const [isResizing, setIsResizing] = useState(false);
  const resizer = resizable && <SidebarResizer side={side} label={resizeLabel} onResizingChange={setIsResizing} />;
  const panelClassName = cn(
    // As a Panel: its edge is the ring of e1; the transparent border only shows in Windows high contrast mode.
    'hx:flex hx:size-full hx:flex-col hx:rounded-md hx:border hx:border-transparent hx:bg-surface hx:shadow-e1',
    className,
  );

  if (collapsible === 'none') {
    return (
      <div
        data-sidebar="sidebar"
        data-side={side}
        className="hx:group/sidebar hx:relative hx:w-[calc(var(--hx-sidebar-width)+1rem)] hx:shrink-0 hx:p-2"
        {...props}
      >
        <div className={panelClassName}>{children}</div>
        {resizer}
      </div>
    );
  }

  if (isMobile) {
    return (
      <>
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetContent
            side={side}
            size="full"
            portalProps={{ container: portalContainer }}
            className="hx:w-(--hx-sidebar-width-mobile)"
          >
            <SheetTitle className="hx:sr-only">{mobileTitle}</SheetTitle>
            <div
              data-sidebar="sidebar"
              data-mobile="true"
              className="hx:group/sidebar hx:flex hx:h-full hx:flex-col"
              {...props}
            >
              {children}
            </div>
          </SheetContent>
        </Sheet>
      </>
    );
  }

  const collapsed = state === 'collapsed';
  const hidden = collapsed && collapsible === 'offcanvas';
  const iconOnly = collapsed && collapsible === 'icon';

  return (
    <div
      data-state={state}
      data-collapsible={collapsed ? collapsible : undefined}
      data-side={side}
      className={cn(
        // Sticky, not fixed: stays in the page flow, so it also works inside a container.
        'hx:group/sidebar hx:sticky hx:top-[env(safe-area-inset-top)] hx:hidden hx:shrink-0 hx:self-start hx:md:block',
        'hx:h-[calc(var(--hx-viewport-height)-env(safe-area-inset-top)-env(safe-area-inset-bottom))]',
        'hx:transition-[width] hx:duration-200 hx:ease-linear hx:motion-reduce:transition-none',
        // The card and 8px on each side; hidden, nothing, so the page keeps its own 8px from the edge.
        hidden
          ? 'hx:w-0'
          : iconOnly
            ? 'hx:w-[calc(var(--hx-sidebar-width-icon)+1rem)]'
            : 'hx:w-[calc(var(--hx-sidebar-width)+1rem)]',
        // The edge must follow the pointer without delay.
        isResizing && 'hx:transition-none',
      )}
    >
      <div
        inert={hidden}
        className={cn(
          'hx:absolute hx:inset-y-0 hx:flex',
          'hx:transition-[translate,width] hx:duration-200 hx:ease-linear hx:motion-reduce:transition-none',
          side === 'left' ? 'hx:left-0' : 'hx:right-0',
          iconOnly ? 'hx:w-full' : 'hx:w-[calc(var(--hx-sidebar-width)+1rem)]',
          hidden && (side === 'left' ? 'hx:-translate-x-full' : 'hx:translate-x-full'),
          'hx:p-2',
          isResizing && 'hx:transition-none',
        )}
      >
        <div data-sidebar="sidebar" className={panelClassName} {...props}>
          {children}
        </div>
        {!collapsed && resizer}
      </div>
    </div>
  );
}

export type SidebarTriggerProps = ComponentProps<typeof Button> & {
  label?: string;
  /** The icon, from any icon library. */
  children: ReactNode;
};

export function SidebarTrigger({ label = 'Toggle navigation', onClick, children, ...props }: SidebarTriggerProps) {
  const { toggleSidebar, open, openMobile, isMobile } = useSidebar();
  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      startIcon={children}
      aria-expanded={isMobile ? openMobile : open}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      {label}
    </Button>
  );
}

export function SidebarRail({
  className,
  label = 'Toggle navigation',
  ...props
}: ComponentProps<'button'> & { label?: string }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      aria-label={label}
      tabIndex={-1}
      onClick={toggleSidebar}
      title={label}
      className={cn(
        'hx:group/rail hx:absolute hx:inset-y-0 hx:z-20 hx:hidden hx:w-4 hx:cursor-ew-resize hx:sm:flex hx:justify-center',
        'hx:group-data-[side=left]/sidebar:-right-3 hx:group-data-[side=right]/sidebar:-left-3',
        'hx:group-data-[collapsible=offcanvas]/sidebar:hidden',
        className,
      )}
      {...props}
    >
      <span className="hx:my-3 hx:w-0.5 hx:bg-border-strong hx:opacity-0 hx:transition-opacity hx:group-hover/rail:opacity-100" />
    </button>
  );
}

/**
 * The page beside the sidebar. `--hx-inset-height` is the height it fills in the window (below the
 * `SidebarInsetHeader` on mobile): give it to a page that scrolls inside, such as a full-height table.
 */
export function SidebarInset({ className, ...props }: ComponentProps<'main'>) {
  return (
    <main
      className={cn(
        'hx:relative hx:flex hx:min-h-(--hx-inset-height) hx:min-w-0 hx:flex-1 hx:flex-col',
        'hx:[--hx-inset-height:calc(var(--hx-viewport-height)-var(--hx-header-offset,0px)-env(safe-area-inset-bottom))]',
        className,
      )}
      {...props}
    />
  );
}

/**
 * The bar at the top of the page below 768px, where the sidebar is a drawer: the `SidebarTrigger` that opens it and
 * the `SidebarBrand`. Hidden from 768px. Page headers stick below it (it sets `--hx-header-offset`, see index.css).
 */
export function SidebarInsetHeader({ className, children, ...props }: ComponentProps<'header'>) {
  return (
    <header
      data-hx-mobile-header=""
      className="hx:sticky hx:top-[env(safe-area-inset-top)] hx:z-20 hx:shrink-0 hx:md:hidden"
      {...props}
    >
      <div
        className={cn(
          'hx:flex hx:h-12 hx:items-center hx:gap-2 hx:px-2 hx:bg-[var(--hx-page-bg,var(--hx-bg))]',
          className,
        )}
      >
        {children}
      </div>
    </header>
  );
}

/**
 * The product's logo and name at the top of the sidebar and in the `SidebarInsetHeader`; usually a link to the home
 * page: pass `href`, or `render` for a router Link. Put the name in a `span`: it hides when the sidebar folds to icons.
 */
export function SidebarBrand({ className, render, ...props }: useRender.ComponentProps<'a'>) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      ...props,
      className: cn(
        'hx:flex hx:h-10 hx:min-w-0 hx:items-center hx:gap-2 hx:rounded-button hx:px-2 hx:text-body hx:font-semibold hx:whitespace-nowrap hx:text-fg hx:no-underline hx:cursor-default',
        'hx:transition-colors hx:duration-100 hx:hover:bg-fill-hover hx:focus-ring',
        'hx:[&_img]:size-6 hx:[&_img]:shrink-0 hx:[&_svg]:size-6 hx:[&_svg]:shrink-0 hx:[&>span]:truncate',
        // Folded to icons, the sidebar is 48px wide: the logo alone, centered. The name still names the link.
        'hx:group-data-[collapsible=icon]/sidebar:px-1 hx:group-data-[collapsible=icon]/sidebar:[&>span]:sr-only',
        className,
      ),
    },
  });
}

export function SidebarHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-sidebar="header" className={cn('hx:flex hx:flex-col hx:gap-2 hx:p-2', className)} {...props} />;
}

export function SidebarFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-sidebar="footer" className={cn('hx:flex hx:flex-col hx:gap-2 hx:p-2', className)} {...props} />;
}

export function SidebarSeparator({ className, ...props }: ComponentProps<'div'>) {
  return <div role="separator" className={cn('hx:mx-2 hx:h-px hx:shrink-0 hx:bg-border', className)} {...props} />;
}

export function SidebarContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-sidebar="content"
      className={cn(
        'hx:flex hx:min-h-0 hx:flex-1 hx:flex-col hx:gap-2 hx:overflow-y-auto hx:overscroll-contain',
        'hx:group-data-[collapsible=icon]/sidebar:overflow-hidden',
        className,
      )}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-sidebar="group"
      className={cn('hx:relative hx:flex hx:w-full hx:min-w-0 hx:flex-col hx:p-2', className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      'data-sidebar': 'group-label',
      ...props,
      className: cn(
        // Section heading, as in hex-desk (the user's choice): small semibold gray text, in sentence case.
        'hx:flex hx:h-7 hx:shrink-0 hx:items-center hx:rounded-xs hx:px-3 hx:text-12 hx:font-semibold hx:text-fg-muted hx:outline-none',
        'hx:transition-[margin,opacity] hx:duration-200 hx:ease-linear hx:focus-ring',
        'hx:[&>svg]:size-4 hx:[&>svg]:shrink-0',
        'hx:group-data-[collapsible=icon]/sidebar:-mt-7 hx:group-data-[collapsible=icon]/sidebar:opacity-0',
        className,
      ),
    },
  });
}

export function SidebarGroupAction({ className, render, ...props }: useRender.ComponentProps<'button'>) {
  return useRender({
    defaultTagName: 'button',
    render,
    props: {
      type: render ? undefined : 'button',
      'data-sidebar': 'group-action',
      ...props,
      className: cn(actionClassName, 'hx:top-3.5 hx:right-3', className),
    },
  });
}

export function SidebarGroupContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-sidebar="group-content" className={cn('hx:w-full hx:text-14', className)} {...props} />;
}

export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-sidebar="menu"
      className={cn('hx:flex hx:w-full hx:min-w-0 hx:list-none hx:flex-col hx:gap-0.5', className)}
      {...props}
    />
  );
}

export function SidebarMenuItem({ className, ...props }: ComponentProps<'li'>) {
  return <li data-sidebar="menu-item" className={cn('hx:group/menu-item hx:relative', className)} {...props} />;
}

const selectedMenuItemClassName =
  'hx:data-active:bg-primary-soft hx:data-active:font-semibold hx:data-active:text-primary-soft-fg';

export const sidebarMenuButtonVariants = cva(
  [
    'hx:relative hx:flex hx:w-full hx:items-center hx:gap-3 hx:overflow-hidden hx:rounded-xs hx:px-3 hx:text-left hx:text-fg',
    'hx:no-underline hx:outline-none hx:select-none hx:cursor-default',
    'hx:transition-[width,height,padding,background-color] hx:duration-100 hx:ease-linear',
    'hx:hover:bg-fill-hover hx:active:bg-fill-pressed hx:focus-ring',
    'hx:disabled:pointer-events-none hx:disabled:text-fg-disabled hx:aria-disabled:pointer-events-none hx:aria-disabled:text-fg-disabled',
    selectedMenuItemClassName,
    'hx:before:absolute hx:before:inset-y-2 hx:before:left-0 hx:before:w-[3px]',
    'hx:data-active:before:bg-accent',
    // Icons in Flame, as in hex-desk; gray when the item is disabled.
    'hx:[&>svg]:size-4 hx:[&>svg]:shrink-0 hx:[&>svg]:text-primary-soft-fg hx:[&>span]:min-w-0 hx:[&>span]:truncate',
    'hx:disabled:[&>svg]:text-fg-disabled hx:aria-disabled:[&>svg]:text-fg-disabled',
    'hx:group-has-data-[sidebar=menu-action]/menu-item:pr-8 hx:group-has-data-[sidebar=menu-badge]/menu-item:pr-10',
    // Collapsed to icons: a 32px wide cell, the 16px icon centered in it.
    'hx:group-data-[collapsible=icon]/sidebar:w-8! hx:group-data-[collapsible=icon]/sidebar:px-2!',
  ],
  {
    variants: {
      size: {
        sm: 'hx:h-8 hx:text-13',
        md: 'hx:h-9 hx:text-14',
        lg: 'hx:h-12 hx:text-14 hx:group-data-[collapsible=icon]/sidebar:px-0!',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export type SidebarMenuButtonProps = useRender.ComponentProps<'button'> &
  VariantProps<typeof sidebarMenuButtonVariants> & {
    isActive?: boolean;
    /** Label shown in a tooltip while the sidebar is collapsed to icons. */
    tooltip?: ReactNode;
  };

export function SidebarMenuButton({
  isActive = false,
  tooltip,
  size,
  className,
  render,
  ...props
}: SidebarMenuButtonProps) {
  const { state, isMobile } = useSidebar();
  const button = useRender({
    defaultTagName: 'button',
    render,
    props: {
      type: render ? undefined : 'button',
      'data-sidebar': 'menu-button',
      'data-size': size ?? 'md',
      'data-active': isActive || undefined,
      'aria-current': isActive ? ('page' as const) : undefined,
      ...props,
      className: cn(sidebarMenuButtonVariants({ size }), className as string | undefined),
    },
  });

  if (!tooltip || state !== 'collapsed' || isMobile) return button;

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent side="right" sideOffset={10}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}

const actionClassName = [
  'hx:absolute hx:flex hx:size-6 hx:items-center hx:justify-center hx:rounded-xs hx:text-fg-muted hx:outline-none',
  'hx:transition-[opacity,background-color] hx:hover:bg-fill-pressed hx:hover:text-fg hx:focus-ring',
  'hx:[&>svg]:size-4 hx:[&>svg]:shrink-0',
  'hx:after:absolute hx:after:-inset-2 hx:md:after:hidden',
  'hx:group-data-[collapsible=icon]/sidebar:hidden',
].join(' ');

export type SidebarMenuActionProps = useRender.ComponentProps<'button'> & {
  /** Only show the action while the item is hovered or focused (always visible on touch screens). */
  showOnHover?: boolean;
};

export function SidebarMenuAction({ showOnHover = false, className, render, ...props }: SidebarMenuActionProps) {
  return useRender({
    defaultTagName: 'button',
    render,
    props: {
      type: render ? undefined : 'button',
      'data-sidebar': 'menu-action',
      ...props,
      className: cn(
        actionClassName,
        'hx:top-1.5 hx:right-1.5',
        showOnHover &&
          'hx:md:opacity-0 hx:group-hover/menu-item:opacity-100 hx:group-focus-within/menu-item:opacity-100 hx:data-popup-open:opacity-100',
        className,
      ),
    },
  });
}

export function SidebarMenuBadge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-sidebar="menu-badge"
      className={cn(
        'hx:pointer-events-none hx:absolute hx:top-2 hx:right-1.5 hx:flex hx:h-5 hx:min-w-5 hx:items-center hx:justify-center',
        'hx:rounded-xs hx:px-1.5 hx:type-data hx:text-12 hx:text-fg-muted hx:select-none',
        'hx:group-data-[collapsible=icon]/sidebar:hidden',
        className,
      )}
      {...props}
    />
  );
}

export function SidebarMenuSkeleton({
  showIcon = false,
  className,
  ...props
}: ComponentProps<'div'> & { showIcon?: boolean }) {
  // Stable across server and client rendering while still varying between sibling placeholders.
  const width = skeletonWidth(useId());
  return (
    <div
      data-sidebar="menu-skeleton"
      className={cn('hx:flex hx:h-8 hx:items-center hx:gap-2 hx:rounded-xs hx:px-2', className)}
      {...props}
    >
      {showIcon && <Skeleton className="hx:size-4" />}
      <Skeleton className="hx:h-4 hx:flex-1" style={{ maxWidth: width }} />
    </div>
  );
}

function skeletonWidth(id: string): string {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  return `${50 + (hash % 41)}%`;
}

export function SidebarMenuSub({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-sidebar="menu-sub"
      className={cn(
        'hx:ml-5 hx:flex hx:min-w-0 hx:list-none hx:flex-col hx:gap-0.5 hx:border-l hx:border-border hx:py-0.5 hx:pl-2',
        'hx:group-data-[collapsible=icon]/sidebar:hidden',
        className,
      )}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({ className, ...props }: ComponentProps<'li'>) {
  return <li data-sidebar="menu-sub-item" className={cn('hx:relative', className)} {...props} />;
}

export type SidebarMenuSubButtonProps = useRender.ComponentProps<'a'> & {
  isActive?: boolean;
  size?: 'sm' | 'md';
};

/** Renders a link by default: pass `href`, or `render` for a router Link. */
export function SidebarMenuSubButton({
  isActive = false,
  size = 'md',
  className,
  render,
  ...props
}: SidebarMenuSubButtonProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      'data-sidebar': 'menu-sub-button',
      'data-active': isActive || undefined,
      'aria-current': isActive ? ('page' as const) : undefined,
      ...props,
      className: cn(
        'hx:relative hx:flex hx:h-8 hx:min-w-0 hx:items-center hx:gap-2 hx:overflow-hidden hx:rounded-xs hx:px-3 hx:text-fg-muted hx:no-underline hx:outline-none hx:cursor-default',
        'hx:transition-colors hx:duration-100 hx:hover:bg-fill-hover hx:hover:text-fg hx:active:bg-fill-pressed',
        'hx:focus-ring hx:aria-disabled:pointer-events-none hx:aria-disabled:text-fg-disabled',
        selectedMenuItemClassName,
        'hx:[&>svg]:size-4 hx:[&>svg]:shrink-0 hx:[&>svg]:text-primary-soft-fg hx:aria-disabled:[&>svg]:text-fg-disabled',
        'hx:[&>span]:truncate',
        size === 'sm' ? 'hx:text-13' : 'hx:text-14',
        className,
      ),
    },
  });
}

export function SidebarMenuCollapsible({ className, ...props }: ComponentProps<typeof BaseCollapsible.Root>) {
  return (
    <BaseCollapsible.Root
      data-sidebar="menu-item"
      render={<li />}
      className={mergeClassName('hx:group/menu-item hx:relative', className)}
      {...props}
    />
  );
}

export function SidebarMenuCollapsibleTrigger({ children, className, ...props }: SidebarMenuButtonProps) {
  return (
    <BaseCollapsible.Trigger
      render={
        <SidebarMenuButton className={cn('hx:group/collapsible-trigger', className as string | undefined)} {...props}>
          {children}
          {/* The chevron is not an icon of the item: it stays gray. */}
          <ChevronRightIcon className="hx:ml-auto hx:text-fg-secondary! hx:transition-transform hx:duration-200 hx:group-data-panel-open/collapsible-trigger:rotate-90" />
        </SidebarMenuButton>
      }
    />
  );
}

export function SidebarMenuCollapsibleContent({ className, ...props }: ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      className={mergeClassName(
        [
          'hx:h-(--collapsible-panel-height) hx:overflow-hidden hx:pt-1',
          'hx:transition-[height] hx:duration-200 hx:ease-out hx:motion-reduce:transition-none',
          'hx:data-starting-style:h-0 hx:data-ending-style:h-0',
        ].join(' '),
        className,
      )}
      {...props}
    />
  );
}
