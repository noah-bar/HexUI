import { describe, expect, it } from 'vitest';
import {
  formatAmount,
  formatDate,
  formatIban,
  formatPhone,
  groupThousands,
  isValidIban,
  isValidPostalCode,
  parseAmount,
  parseDate,
} from './swiss';

describe('formatAmount', () => {
  it('writes CHF with an apostrophe separator', () => {
    expect(formatAmount(12450)).toBe("CHF 12'450.00");
    expect(formatAmount(1234567.891)).toBe("CHF 1'234'567.89");
    expect(formatAmount(999.5)).toBe('CHF 999.50');
  });
  it('uses a true minus sign and handles signs', () => {
    expect(formatAmount(-80.5)).toBe('−CHF 80.50');
    expect(formatAmount(120, { signDisplay: 'always' })).toBe('+CHF 120.00');
    expect(formatAmount(0, { signDisplay: 'always' })).toBe('CHF 0.00');
    expect(formatAmount(-0.001)).toBe('CHF 0.00');
  });
  it('supports other currencies, no currency and decimals', () => {
    expect(formatAmount(1500, { currency: 'EUR' })).toBe("EUR 1'500.00");
    expect(formatAmount(1500, { currency: null, decimals: 0 })).toBe("1'500");
  });
  it('returns an empty string for non-finite values', () => {
    expect(formatAmount(Number.NaN)).toBe('');
  });
  it('groups digits', () => {
    expect(groupThousands('100')).toBe('100');
    expect(groupThousands('1000')).toBe("1'000");
  });
});

describe('parseAmount', () => {
  it('reads what people type', () => {
    expect(parseAmount("12'450.50")).toBe(12450.5);
    expect(parseAmount('12 450,50')).toBe(12450.5);
    expect(parseAmount('CHF 80')).toBe(80);
    expect(parseAmount('-80')).toBe(-80);
    expect(parseAmount('.5')).toBe(0.5);
  });
  it('rejects text', () => {
    expect(parseAmount('')).toBeNull();
    expect(parseAmount('abc')).toBeNull();
    expect(parseAmount('1.2.3')).toBeNull();
  });
});

describe('dates', () => {
  it('formats dd.mm.yyyy', () => {
    expect(formatDate(new Date(2026, 11, 1))).toBe('01.12.2026');
    expect(formatDate('2026-03-09')).toBe('09.03.2026');
    expect(formatDate('nope')).toBe('');
  });
  it('parses Swiss dates and rejects impossible ones', () => {
    expect(parseDate('01.12.2026')?.getTime()).toBe(new Date(2026, 11, 1).getTime());
    expect(parseDate('1.2.26')?.getTime()).toBe(new Date(2026, 1, 1).getTime());
    expect(parseDate('31.02.2026')).toBeNull();
    expect(parseDate('2026-12-01')).toBeNull();
  });
});

describe('IBAN', () => {
  it('groups by four', () => {
    expect(formatIban('ch9300762011623852957')).toBe('CH93 0076 2011 6238 5295 7');
  });
  it('validates the checksum', () => {
    expect(isValidIban('CH93 0076 2011 6238 5295 7')).toBe(true);
    expect(isValidIban('CH94 0076 2011 6238 5295 7')).toBe(false);
    expect(isValidIban('CH93 0076 2011 6238 5295')).toBe(false);
    expect(isValidIban('DE89 3704 0044 0532 0130 00')).toBe(true);
  });
});

describe('phone and postal code', () => {
  it('formats Swiss numbers', () => {
    expect(formatPhone('0791234567')).toBe('79 123 45 67');
    expect(formatPhone('+41 79 123 45 67', { withPrefix: true })).toBe('+41 79 123 45 67');
    expect(formatPhone('0041791234567', { withPrefix: true })).toBe('+41 79 123 45 67');
  });
  it('validates the NPA', () => {
    expect(isValidPostalCode('1003')).toBe(true);
    expect(isValidPostalCode('0123')).toBe(false);
    expect(isValidPostalCode('12345')).toBe(false);
  });
});
