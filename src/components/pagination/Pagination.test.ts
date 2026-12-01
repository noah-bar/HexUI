import { describe, expect, it } from 'vitest';
import { getVisiblePages } from './Pagination';

describe('getVisiblePages', () => {
  it('shows the current page with its neighbours by default (7 items)', () => {
    expect(getVisiblePages(5, 13)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 13]);
  });

  it('shows every page when they fit', () => {
    expect(getVisiblePages(2, 4, 5)).toEqual([1, 2, 3, 4]);
    expect(getVisiblePages(1, 5, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('puts an ellipsis on the right near the start', () => {
    expect(getVisiblePages(1, 12, 5)).toEqual([1, 2, 3, 'ellipsis', 12]);
    expect(getVisiblePages(2, 12, 5)).toEqual([1, 2, 3, 'ellipsis', 12]);
  });

  it('puts ellipses on both sides in the middle', () => {
    expect(getVisiblePages(7, 12, 5)).toEqual([1, 'ellipsis', 7, 'ellipsis', 12]);
    expect(getVisiblePages(21, 50, 9)).toEqual([1, 'ellipsis', 19, 20, 21, 22, 23, 'ellipsis', 50]);
  });

  it('puts an ellipsis on the left near the end', () => {
    expect(getVisiblePages(12, 12, 5)).toEqual([1, 'ellipsis', 10, 11, 12]);
  });

  it('shows the page instead of an ellipsis that would hide only one', () => {
    expect(getVisiblePages(3, 12, 5)).toEqual([1, 2, 3, 'ellipsis', 12]);
    expect(getVisiblePages(10, 12, 5)).toEqual([1, 'ellipsis', 10, 11, 12]);
  });

  it('always shows the current page and never exceeds maxVisible items', () => {
    for (const max of [5, 6, 7, 9]) {
      for (let page = 1; page <= 40; page++) {
        const pages = getVisiblePages(page, 40, max);
        expect(pages.length).toBeLessThanOrEqual(max);
        expect(pages).toContain(page);
        expect(pages[0]).toBe(1);
        expect(pages.at(-1)).toBe(40);
      }
    }
  });
});
