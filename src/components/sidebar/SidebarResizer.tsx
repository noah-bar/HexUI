import { createContext, use, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '../../lib/cn';

const minWidth = 160;
const keyboardStep = 16;

type SidebarWidth = {
  /** In pixels; `null` until the first resize, while the sidebar has its default width. */
  width: number | null;
  setWidth: (width: number | null) => void;
};

// Held by the provider, which sets the CSS variable, but out of `useSidebar` so that dragging only renders the sidebar.
export const SidebarWidthContext = createContext<SidebarWidth>({ width: null, setWidth: () => {} });

type SidebarResizerProps = {
  side: 'left' | 'right';
  label: string;
  onResizingChange: (isResizing: boolean) => void;
};

/**
 * The handle along the edge of a `resizable` sidebar. Drag it, or double-click it for the default width. With the
 * keyboard: the left and right arrows, and Enter for the default width.
 */
export function SidebarResizer({ side, label, onResizingChange }: SidebarResizerProps) {
  const { width, setWidth } = use(SidebarWidthContext);
  const drag = useRef<{ x: number; width: number } | null>(null);
  const direction = side === 'left' ? 1 : -1;

  function currentWidth(handle: HTMLElement) {
    return width ?? handle.previousElementSibling!.getBoundingClientRect().width;
  }

  function resize(next: number) {
    setWidth(Math.round(Math.max(minWidth, Math.min(next, window.innerWidth / 2))));
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, width: currentWidth(event.currentTarget) };
    onResizingChange(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current) resize(drag.current.width + (event.clientX - drag.current.x) * direction);
  }

  function endDrag() {
    drag.current = null;
    onResizingChange(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Enter') setWidth(null);
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? keyboardStep : -keyboardStep;
    resize(currentWidth(event.currentTarget) + step * direction);
  }

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={() => setWidth(null)}
      onKeyDown={handleKeyDown}
      className={cn(
        'hx:group/resizer hx:absolute hx:inset-y-2 hx:flex hx:w-2 hx:justify-center hx:outline-none',
        'hx:cursor-col-resize hx:touch-none hx:select-none',
        side === 'left' ? 'hx:right-0' : 'hx:left-0',
      )}
    >
      <span
        className={cn(
          'hx:my-1.5 hx:w-0.5 hx:bg-border-strong hx:opacity-0 hx:transition-opacity',
          'hx:group-hover/resizer:opacity-100 hx:group-active/resizer:opacity-100',
          'hx:group-focus-visible/resizer:bg-accent hx:group-focus-visible/resizer:opacity-100',
        )}
      />
    </button>
  );
}
