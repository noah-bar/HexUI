// Dates as ISO strings (`2026-12-04`): the arithmetic runs in UTC, so daylight saving time never shifts a day.
// What the user reads and types is the Swiss format (`04.12.2026`), from `swiss.ts`.

import { formatDate as formatSwissDate, parseDate as parseSwissDate } from './swiss';

export type IsoDate = string;

export type DateRange = { start: IsoDate | null; end: IsoDate | null };

const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export function toUtcDate(value: IsoDate) {
  const match = isoPattern.exec(value);
  if (!match) return undefined;
  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  // Rejects days that don't exist, such as February 30th (Date would roll it over to March).
  return date.getUTCMonth() === +match[2] - 1 ? date : undefined;
}

export function toIsoDate(date: Date): IsoDate {
  return date.toISOString().slice(0, 10);
}

export function isIsoDate(value: unknown): value is IsoDate {
  return typeof value === 'string' && toUtcDate(value) !== undefined;
}

export function todayIso(): IsoDate {
  const now = new Date();
  return toIsoDate(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function addDays(value: IsoDate, days: number): IsoDate {
  const date = toUtcDate(value)!;
  date.setUTCDate(date.getUTCDate() + days);
  return toIsoDate(date);
}

/** Keeps the day of the month when it can: January 31st plus one month is February 28th (or 29th). */
export function addMonths(value: IsoDate, months: number): IsoDate {
  const date = toUtcDate(value)!;
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return toIsoDate(date);
}

export function startOfMonth(value: IsoDate): IsoDate {
  return `${value.slice(0, 8)}01`;
}

/** 0 for Sunday, 1 for Monday… */
export function dayOfWeek(value: IsoDate) {
  return toUtcDate(value)!.getUTCDay();
}

export function clampDate(value: IsoDate, min?: IsoDate, max?: IsoDate): IsoDate {
  if (min && value < min) return min;
  if (max && value > max) return max;
  return value;
}

/** The weeks of a month, each 7 days long; days outside the month are `null`. */
export function monthWeeks(month: IsoDate, weekStartsOn: number): (IsoDate | null)[][] {
  const first = startOfMonth(month);
  const offset = (dayOfWeek(first) - weekStartsOn + 7) % 7;
  const days: (IsoDate | null)[] = Array.from({ length: offset }, () => null);
  for (let day = first; day.slice(0, 7) === first.slice(0, 7); day = addDays(day, 1)) days.push(day);
  while (days.length % 7) days.push(null);
  return Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
}

/** Month and weekday names in the given language. */
export function formatIsoDate(value: IsoDate, locale: string | undefined, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(toUtcDate(value));
}

/** `2026-12-04` → `04.12.2026`. */
export function formatShortDate(value: IsoDate) {
  return formatSwissDate(value);
}

/** Reads what the user typed: a Swiss date (`4.12.26`, `04.12.2026`) or an ISO date. */
export function parseShortDate(text: string): IsoDate | undefined {
  const input = text.trim();
  if (!input) return undefined;
  if (isIsoDate(input)) return input;
  const date = parseSwissDate(input);
  if (!date) return undefined;
  return toIsoDate(new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())));
}
