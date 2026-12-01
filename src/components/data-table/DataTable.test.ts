import { describe, expect, it } from 'vitest';
import { nextOrdering } from './DataTable';

describe('nextOrdering', () => {
  it('cycles ascending → descending → none on the same field', () => {
    expect(nextOrdering('', 'date')).toBe('date');
    expect(nextOrdering('date', 'date')).toBe('-date');
    expect(nextOrdering('-date', 'date')).toBe('');
  });

  it('starts ascending when switching to another field', () => {
    expect(nextOrdering('-date', 'client')).toBe('client');
    expect(nextOrdering('total', 'client')).toBe('client');
  });
});
