import { describe, expect, it } from 'vitest';
import { nextSorting } from './DataTable';

describe('nextSorting', () => {
  it('cycles ascending → descending → unsorted on the same field', () => {
    expect(nextSorting({ sort: null, direction: null }, 'date')).toEqual({ sort: 'date', direction: 'asc' });
    expect(nextSorting({ sort: 'date', direction: 'asc' }, 'date')).toEqual({ sort: 'date', direction: 'desc' });
    expect(nextSorting({ sort: 'date', direction: 'desc' }, 'date')).toEqual({ sort: null, direction: null });
  });

  it('treats a missing direction as ascending', () => {
    expect(nextSorting({ sort: 'date', direction: null }, 'date')).toEqual({ sort: 'date', direction: 'desc' });
  });

  it('starts ascending when switching to another field', () => {
    expect(nextSorting({ sort: 'date', direction: 'desc' }, 'client')).toEqual({ sort: 'client', direction: 'asc' });
    expect(nextSorting({ sort: 'total', direction: 'asc' }, 'client')).toEqual({ sort: 'client', direction: 'asc' });
  });
});
