/**
 * Swiss data formats, built in: amounts in CHF with an apostrophe as thousands separator, dd.mm.yyyy dates,
 * IBANs grouped by 4, +41 phone numbers, 4-digit postal codes (NPA).
 *
 * Formatting is done by hand rather than with Intl: `de-CH` and `fr-CH` disagree on the separator (’ vs ' vs
 * narrow no-break space) and have changed across ICU versions. hex-ui always writes a plain ASCII apostrophe.
 */

const THOUSANDS = "'";

export type FormatAmountOptions = {
  /** Decimal places. Default 2. */
  decimals?: number;
  /** Currency code written before the amount. Default `CHF`; `null` writes the number alone. */
  currency?: string | null;
  /** Always show the sign, e.g. for differences: `+CHF 120.00`. */
  signDisplay?: 'auto' | 'always';
};

/** Groups the integer digits by three with an apostrophe: `12450` → `12'450`. */
export function groupThousands(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, THOUSANDS);
}

/** `12450` → `CHF 12'450.00`; `-80.5` → `−CHF 80.50` (true minus sign). */
export function formatAmount(value: number, options: FormatAmountOptions = {}): string {
  const { decimals = 2, currency = 'CHF', signDisplay = 'auto' } = options;
  if (!Number.isFinite(value)) return '';
  const negative = value < 0 || Object.is(value, -0);
  const [integer, fraction] = Math.abs(value).toFixed(decimals).split('.');
  const isZero = Number(`${integer}.${fraction ?? 0}`) === 0;
  const number = fraction ? `${groupThousands(integer)}.${fraction}` : groupThousands(integer);
  const body = currency ? `${currency} ${number}` : number;
  if (negative && !isZero) return `−${body}`;
  if (signDisplay === 'always' && !isZero) return `+${body}`;
  return body;
}

/**
 * Reads an amount typed by a person: accepts `12'450.50`, `12 450,50`, `12450.5`, `CHF 80`, `-80`.
 * Returns `null` when the text is not a number.
 */
export function parseAmount(text: string): number | null {
  const cleaned = text
    .replace(/CHF/gi, '')
    .replace(/[\s'\u2019\u00a0\u202f]/g, '')
    .replace(/\u2212/g, '-')
    .replace(',', '.');
  if (cleaned === '' || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return null;
  return Number(cleaned);
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

/** `2026-12-01` / Date → `01.12.2026`. */
export function formatDate(value: Date | string): string {
  const date = typeof value === 'string' ? parseIsoDate(value) : value;
  if (!date || Number.isNaN(date.getTime())) return '';
  return `${pad2(date.getDate())}.${pad2(date.getMonth() + 1)}.${date.getFullYear()}`;
}

function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return null;
  return makeDate(Number(match[1]), Number(match[2]), Number(match[3]));
}

function makeDate(year: number, month: number, day: number): Date | null {
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

/**
 * Reads a Swiss date: `01.12.2026`, `1.12.26`, `1.12.2026`. Two-digit years are 20xx.
 * Returns `null` for an invalid or impossible date (31.02).
 */
export function parseDate(text: string): Date | null {
  const match = /^\s*(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})\s*$/.exec(text);
  if (!match) return null;
  const year = match[3].length === 2 ? 2000 + Number(match[3]) : Number(match[3]);
  return makeDate(year, Number(match[2]), Number(match[1]));
}

/** Removes spaces and uppercases: `ch93 0076 2011` → `CH9300762011`. */
export function normalizeIban(text: string): string {
  return text.replace(/[^0-9a-z]/gi, '').toUpperCase();
}

/** `CH9300762011623852957` → `CH93 0076 2011 6238 5295 7`. */
export function formatIban(text: string): string {
  return normalizeIban(text).replace(/(.{4})(?=.)/g, '$1 ');
}

/** Checks an IBAN with the ISO 13616 mod-97 checksum; Swiss and Liechtenstein IBANs must be 21 characters. */
export function isValidIban(text: string): boolean {
  const iban = normalizeIban(text);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  if ((iban.startsWith('CH') || iban.startsWith('LI')) && iban.length !== 21) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const char of rearranged) {
    const value = char >= 'A' ? String(char.charCodeAt(0) - 55) : char;
    for (const digit of value) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

/**
 * Swiss national number, grouped the Swiss way: `0791234567` or `791234567` → `79 123 45 67`.
 * With `withPrefix`, the international form: `+41 79 123 45 67`.
 */
export function formatPhone(text: string, options: { withPrefix?: boolean } = {}): string {
  let digits = text.replace(/\D/g, '');
  if (digits.startsWith('0041')) digits = digits.slice(4);
  else if (digits.startsWith('41') && digits.length === 11) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  const grouped =
    digits.length === 9
      ? `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`
      : digits;
  return options.withPrefix ? `+41 ${grouped}` : grouped;
}

/** A Swiss postal code (NPA) has exactly 4 digits, from 1000 to 9999. */
export function isValidPostalCode(text: string): boolean {
  return /^[1-9]\d{3}$/.test(text.trim());
}
