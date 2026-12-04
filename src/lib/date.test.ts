import { describe, expect, it } from 'vitest';
import { addMonths, clampDate, formatShortDate, isIsoDate, monthWeeks, parseShortDate } from './date';

describe('date', () => {
  it('rejects days that do not exist', () => {
    expect(isIsoDate('2026-02-30')).toBe(false);
    expect(isIsoDate('2026-02-28')).toBe(true);
  });

  it('keeps the day of the month, or the last one', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-12-15', 1)).toBe('2027-01-15');
  });

  it('clamps to the bounds', () => {
    expect(clampDate('2026-01-01', '2026-02-01')).toBe('2026-02-01');
    expect(clampDate('2026-03-01', undefined, '2026-02-01')).toBe('2026-02-01');
  });

  it('lays a month out in weeks starting on Monday', () => {
    const weeks = monthWeeks('2026-12-01', 1);
    expect(weeks[0]).toEqual([
      null,
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
    ]);
    expect(weeks.every((week) => week.length === 7)).toBe(true);
  });

  it('reads and writes Swiss dates', () => {
    expect(formatShortDate('2026-12-04')).toBe('04.12.2026');
    expect(parseShortDate('4.12.26')).toBe('2026-12-04');
    expect(parseShortDate('2026-12-04')).toBe('2026-12-04');
    expect(parseShortDate('31.02.2026')).toBeUndefined();
    expect(parseShortDate('')).toBeUndefined();
  });
});
