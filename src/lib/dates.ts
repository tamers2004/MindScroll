import type { DayActivity, Language } from '../types';

/** Local calendar day key (YYYY-MM-DD) — intentionally not UTC. */
export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

/**
 * Consecutive days with at least one completed card. If today has no activity
 * yet, the streak is still alive when yesterday had activity.
 */
export function computeStreak(
  dailyActivity: Record<string, DayActivity>,
  now: Date = new Date(),
): number {
  let cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  const todayCount = dailyActivity[toDateKey(cursor)]?.completed ?? 0;
  if (todayCount <= 0) cursor = addDays(cursor, -1);

  let streak = 0;
  // Guard against corrupted data causing an infinite loop.
  for (let i = 0; i < 3660; i++) {
    const count = dailyActivity[toDateKey(cursor)]?.completed ?? 0;
    if (count <= 0) break;
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Oldest → newest list of the last `n` local day keys. */
export function lastNDays(n: number, now: Date = new Date()): string[] {
  const keys: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    keys.push(toDateKey(addDays(now, -i)));
  }
  return keys;
}

export function formatShortDate(date: Date, language: Language): string {
  try {
    return new Intl.DateTimeFormat(language === 'he' ? 'he-IL' : 'en-US', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }
}

export function formatDateTime(iso: string, language: Language): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(language === 'he' ? 'he-IL' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function formatWeekday(dateKey: string, language: Language): string {
  try {
    return new Intl.DateTimeFormat(language === 'he' ? 'he-IL' : 'en-US', {
      weekday: 'short',
    }).format(parseDateKey(dateKey));
  } catch {
    return dateKey.slice(5);
  }
}

export function formatLongDate(date: Date, language: Language): string {
  try {
    return new Intl.DateTimeFormat(language === 'he' ? 'he-IL' : 'en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

export function formatYear(year: number, isBceLabel: (y: number) => string): string {
  return year < 0 ? isBceLabel(Math.abs(year)) : String(year);
}

export function relativeHistoryLabel(
  iso: string,
  language: Language,
  labels: { today: string; yesterday: string },
  now: Date = new Date(),
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const key = toDateKey(date);
  if (key === toDateKey(now)) return labels.today;
  if (key === toDateKey(addDays(now, -1))) return labels.yesterday;
  return formatShortDate(date, language);
}
