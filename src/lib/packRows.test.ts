import { describe, expect, it } from 'vitest';
import { packRows } from './packRows';

describe('packRows', () => {
  it('keeps the order when every detail fits', () => {
    expect(packRows([1, 1, 1, 1, 1], 3)).toEqual({ order: [0, 1, 2, 3, 4], rows: 2 });
  });

  it('moves a later detail up into the hole a whole row leaves', () => {
    // Row 1: 0, 1 and 3 (moved up); row 2: 2 alone; row 3: 4.
    expect(packRows([1, 1, 3, 1, 1], 3)).toEqual({ order: [0, 1, 3, 2, 4], rows: 3 });
  });

  it('fits a detail spanning two columns beside a single one', () => {
    expect(packRows([1, 1, 2, 1], 3)).toEqual({ order: [0, 1, 3, 2], rows: 2 });
  });

  it('leaves a hole when no later detail fits', () => {
    expect(packRows([1, 1, 3, 3], 3)).toEqual({ order: [0, 1, 2, 3], rows: 3 });
  });

  it('keeps the order of the details it moves', () => {
    expect(packRows([2, 2, 1, 1, 1], 3)).toEqual({ order: [0, 2, 1, 3, 4], rows: 3 });
  });
});
