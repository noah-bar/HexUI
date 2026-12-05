import type { CSSProperties } from 'react';

type FormColumn = 1 | 2 | 3;

export type FormRowPlacement = {
  /** Number of columns to occupy on a wide FormRow. Defaults to the full row. */
  span?: FormColumn;
  /** Starting column on a wide FormRow. Use this to leave a gap before a block. */
  start?: FormColumn;
};

export function formRowPlacement({ span = 3, start }: FormRowPlacement): CSSProperties | undefined {
  if (span === 3 && start === undefined) return undefined;
  const columns = start === undefined ? span : Math.min(span, 4 - start);
  return { '--hx-form-row-column': `${start ?? 'auto'} / span ${columns}` } as CSSProperties;
}
