import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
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

/** What is kept: the widths, and the titles they were set for, to drop them once the columns change. */
type StoredWidths = { columns: string; widths: number[] };

const resetEvent = 'hx-data-table-columns-reset';

function storageItem(storageKey: string) {
  return `${storageKey}-columns`;
}

function readStoredWidths(storageKey: string | undefined): StoredWidths | null {
  if (!storageKey) return null;
  try {
    const value = JSON.parse(window.localStorage.getItem(storageItem(storageKey)) ?? 'null') as StoredWidths | null;
    return value && typeof value.columns === 'string' && Array.isArray(value.widths) ? value : null;
  } catch {
    return null;
  }
}

function writeStoredWidths(storageKey: string, value: StoredWidths | null) {
  try {
    if (value) window.localStorage.setItem(storageItem(storageKey), JSON.stringify(value));
    else window.localStorage.removeItem(storageItem(storageKey));
  } catch {
    // Storage blocked (private mode, quota): the widths just won't survive a reload.
  }
}

/** The titles of the columns, in order: their signature. */
function columnTitles(table: HTMLTableElement | null) {
  const heads = table?.tHead?.rows[0]?.cells;
  return heads ? Array.from(heads, (head) => head.textContent?.trim() ?? '').join('|') : '';
}

/**
 * Back to the widths the browser gives, in every `DataTable` with this `storageKey`, mounted or not: for a “Reset
 * the columns” command.
 */
export function resetDataTableColumnWidths(storageKey: string) {
  writeStoredWidths(storageKey, null);
  window.dispatchEvent(new CustomEvent(resetEvent, { detail: storageKey }));
}

type ResizableTableProps = {
  label: string;
  density: string;
  className: string;
  /** Keeps the widths in the browser under this key, across visits. */
  storageKey?: string;
  children: ReactNode;
};

/**
 * Holds the widths itself, so that dragging re-renders the `<table>` and not its rows. The browser sizes the columns
 * until the first resize; from then on every column has a fixed width. With a `storageKey`, the widths are kept in the
 * browser and come back on the next visit, as long as the columns are the same.
 */
export function ResizableTable({ label, density, className, storageKey, children }: ResizableTableProps) {
  const tableRef = useRef<HTMLTableElement>(null);
  const [stored] = useState(() => readStoredWidths(storageKey));
  const [widths, setWidths] = useState<number[] | null>(() => stored?.widths ?? null);
  const resize = useMemo(() => ({ label, setWidths }), [label]);

  // Stored widths for other columns (one added, removed or renamed) would misplace them all: dropped before paint.
  useLayoutEffect(() => {
    if (!stored || !storageKey) return;
    const columns = columnTitles(tableRef.current);
    if (columns !== stored.columns || tableRef.current?.tHead?.rows[0]?.cells.length !== stored.widths.length) {
      setWidths(null);
      writeStoredWidths(storageKey, null);
    }
  }, [stored, storageKey]);

  useEffect(() => {
    // Only what the user changed: not the stored widths just read back (and maybe dropped above).
    if (!storageKey || !widths || widths === stored?.widths) return;
    writeStoredWidths(storageKey, { columns: columnTitles(tableRef.current), widths });
  }, [storageKey, stored, widths]);

  useEffect(() => {
    if (!storageKey) return;
    const reset = (event: Event) => {
      if ((event as CustomEvent<string>).detail === storageKey) setWidths(null);
    };
    window.addEventListener(resetEvent, reset);
    return () => window.removeEventListener(resetEvent, reset);
  }, [storageKey]);

  return (
    <ColumnResizeContext value={resize}>
      <table
        ref={tableRef}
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
