import {
  createContext,
  use,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';

const minWidth = 48;
const keyboardStep = 16;

type ColumnResize = { label: string; setWidths: (widths: number[]) => void };

const ColumnResizeContext = createContext<ColumnResize | null>(null);

type ResizableTableProps = { label: string; density: string; className: string; children: ReactNode };

/**
 * Holds the widths itself, so that dragging re-renders the `<table>` and not its rows. The browser sizes the columns
 * until the first resize; from then on every column has a fixed width.
 */
export function ResizableTable({ label, density, className, children }: ResizableTableProps) {
  const [widths, setWidths] = useState<number[] | null>(null);
  const resize = useMemo(() => ({ label, setWidths }), [label]);
  return (
    <ColumnResizeContext value={resize}>
      <table
        data-density={density}
        className={cn(
          className,
          // Set for an instant by `fitWidth`: every column at the width of its content.
          'hx:data-measuring:w-max! hx:data-measuring:table-auto! hx:data-measuring:[&_col]:w-auto!',
          'hx:data-measuring:[&_td]:max-w-none!',
          widths && [
            'hx:table-fixed hx:[&_th]:overflow-hidden',
            'hx:[&_td]:max-w-none hx:[&_td]:overflow-clip hx:[&_td]:text-ellipsis',
          ],
        )}
        style={widths ? { width: widths.reduce((total, width) => total + width, 0) } : undefined}
      >
        {widths && (
          <colgroup>
            {widths.map((width, index) => (
              <col key={index} style={{ width }} />
            ))}
          </colgroup>
        )}
        {children}
      </table>
    </ColumnResizeContext>
  );
}

function measure(handle: HTMLElement) {
  const head = handle.closest('th')!;
  const heads = Array.from(head.parentElement!.children);
  return { index: heads.indexOf(head), widths: heads.map((cell) => cell.getBoundingClientRect().width) };
}

/** The width that shows the longest value of the column in full, up to the visible width of the table. */
function fitWidth(handle: HTMLElement) {
  const table = handle.closest('table')!;
  const visibleWidth = table.parentElement!.clientWidth;
  table.toggleAttribute('data-measuring', true);
  const width = handle.closest('th')!.getBoundingClientRect().width;
  table.toggleAttribute('data-measuring', false);
  return Math.min(Math.ceil(width), visibleWidth);
}

/**
 * The handle on the right edge of a column title. Drag it, or double-click it to fit the content. With the keyboard:
 * the left and right arrows, and Enter to fit.
 */
export function ColumnResizer() {
  const resize = use(ColumnResizeContext);
  const drag = useRef<{ x: number; index: number; widths: number[] } | null>(null);
  if (!resize) return null;

  function resizeBy(delta: number, { index, widths }: { index: number; widths: number[] }) {
    resize!.setWidths(widths.map((width, i) => (i === index ? Math.max(minWidth, width + delta) : width)));
  }

  function fit(handle: HTMLElement) {
    const { index, widths } = measure(handle);
    resizeBy(fitWidth(handle) - widths[index], { index, widths });
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, ...measure(event.currentTarget) };
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current) resizeBy(event.clientX - drag.current.x, drag.current);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Enter') fit(event.currentTarget);
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    resizeBy(event.key === 'ArrowRight' ? keyboardStep : -keyboardStep, measure(event.currentTarget));
  }

  return (
    <button
      type="button"
      aria-label={resize.label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      onDoubleClick={(event) => fit(event.currentTarget)}
      onKeyDown={handleKeyDown}
      className={cn(
        'hx:group/resizer hx:absolute hx:inset-y-0 hx:right-0 hx:flex hx:w-2 hx:justify-end hx:outline-none',
        'hx:cursor-col-resize hx:touch-none hx:select-none',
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
