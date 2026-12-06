import { createContext, useContext, type CSSProperties } from 'react';

type FormColumn = 1 | 2 | 3 | 4;

export type FormRowColumns = 3 | 4;
export const FormRowColumnsContext = createContext<FormRowColumns>(3);

export type FormRowPlacement = {
  /** Number of columns to occupy on a wide FormRow. Defaults to the full row. */
  span?: FormColumn;
  /** Starting column on a wide FormRow. Use this to leave a gap before a block. */
  start?: FormColumn;
};

export function useFormRowPlacement({ span, start }: FormRowPlacement): CSSProperties | undefined {
  const columns = useContext(FormRowColumnsContext);
  if (span === undefined && start === undefined) return undefined;

  const firstColumn = Math.min(start ?? 1, columns);
  const available = columns - firstColumn + 1;
  const columnSpan = Math.min(span ?? columns, available);
  return {
    '--hx-form-row-column': `${start === undefined ? 'auto' : firstColumn} / span ${columnSpan}`,
  } as CSSProperties;
}
