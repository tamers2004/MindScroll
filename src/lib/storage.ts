import type {
  AppState,
  CardFeedback,
  DayActivity,
  Difficulty,
  HistoryEntry,
  Language,
  ThemePreference,
} from '../types';
import { READING_CARDS } from '../content/cards';
import { BOOKS } from '../content/books';
import { GENRES } from '../content/genres';

export const STORAGE_KEY = 'mindscroll:v1';
export const APP_STATE_VERSION = 1;
export const DAILY_GOAL_OPTIONS = [5, 10, 15] as const;
export const MAX_HISTORY = 80;
const MAX_TAGS = 40;

const CARD_IDS = new Set(READING_CARDS.map((c) => c.id));
const BOOK_IDS = new Set(BOOKS.map((b) => b.id));
const GENRE_IDS = new Set(GENRES.map((g) => g.id));

export function detectBrowserLanguage(): Language {
  try {
    const lang = (navigator.language || 'en').toLowerCase();
    return lang.startsWith('he') ? 'he' : 'en';
  } catch {
    return 'en';
  }
}

export function createDefaultState(): AppState {
  return {
    version: APP_STATE_VERSION,
    onboarded: false,
    language: detectBrowserLanguage(),
    theme: 'system',
    followedGenreIds: [],
    dailyGoal: 10,
    difficulty: 'standard',
    savedCardIds: [],
    savedBookIds: [],
    completedCardIds: [],
    likedTags: [],
    dislikedTags: [],
    cardFeedback: {},
    history: [],
    dailyActivity: {},
  };
}

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemoveItem(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable (private mode, disabled cookies) — app still works in memory.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === 'string');
}

function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

function sanitizeLanguage(value: unknown, fallback: Language): Language {
  return value === 'he' || value === 'en' ? value : fallback;
}

function sanitizeTheme(value: unknown): ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
}

function sanitizeDifficulty(value: unknown): Difficulty {
  return value === 'easy' || value === 'standard' || value === 'deep' ? value : 'standard';
}

function sanitizeGoal(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    if ((DAILY_GOAL_OPTIONS as readonly number[]).includes(value)) return value;
    // Migrate any old numeric goal to the closest allowed option.
    return DAILY_GOAL_OPTIONS.reduce((best, opt) =>
      Math.abs(opt - value) < Math.abs(best - value) ? opt : best,
    );
  }
  return 10;
}

function sanitizeHistory(value: unknown): HistoryEntry[] {
  if (!Array.isArray(value)) return [];
  const entries: HistoryEntry[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (!isRecord(item)) continue;
    const cardId = item.cardId;
    const viewedAt = item.viewedAt;
    if (typeof cardId !== 'string' || !CARD_IDS.has(cardId)) continue;
    if (typeof viewedAt !== 'string' || Number.isNaN(Date.parse(viewedAt))) continue;
    if (seen.has(cardId)) continue;
    seen.add(cardId);
    entries.push({ cardId, viewedAt });
    if (entries.length >= MAX_HISTORY) break;
  }
  return entries;
}

function sanitizeDailyActivity(value: unknown): Record<string, DayActivity> {
  const result: Record<string, DayActivity> = {};
  if (!isRecord(value)) return result;
  for (const [dayKey, raw] of Object.entries(value)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey) || !isRecord(raw)) continue;
    const cardIds = unique(asStringArray(raw.cardIds).filter((id) => CARD_IDS.has(id)));
    const completedRaw = typeof raw.completed === 'number' && Number.isFinite(raw.completed) ? raw.completed : 0;
    const completed = Math.max(cardIds.length, Math.max(0, Math.floor(completedRaw)));
    result[dayKey] = { completed, cardIds };
  }
  return result;
}

function sanitizeFeedback(value: unknown): Record<string, CardFeedback> {
  const result: Record<string, CardFeedback> = {};
  if (!isRecord(value)) return result;
  for (const [key, val] of Object.entries(value)) {
    if (val === 'more' || val === 'less') result[key] = val;
  }
  return result;
}

/** Defensively coerce any unknown value into a valid AppState. Never throws. */
export function sanitizeAppState(raw: unknown): AppState {
  const defaults = createDefaultState();
  if (!isRecord(raw)) return defaults;

  return {
    version: APP_STATE_VERSION,
    onboarded: raw.onboarded === true,
    language: sanitizeLanguage(raw.language, defaults.language),
    theme: sanitizeTheme(raw.theme),
    followedGenreIds: unique(asStringArray(raw.followedGenreIds).filter((id) => GENRE_IDS.has(id))),
    dailyGoal: sanitizeGoal(raw.dailyGoal),
    difficulty: sanitizeDifficulty(raw.difficulty),
    savedCardIds: unique(asStringArray(raw.savedCardIds).filter((id) => CARD_IDS.has(id))),
    savedBookIds: unique(asStringArray(raw.savedBookIds).filter((id) => BOOK_IDS.has(id))),
    completedCardIds: unique(asStringArray(raw.completedCardIds).filter((id) => CARD_IDS.has(id))),
    likedTags: unique(asStringArray(raw.likedTags)).slice(-MAX_TAGS),
    dislikedTags: unique(asStringArray(raw.dislikedTags)).slice(-MAX_TAGS),
    cardFeedback: sanitizeFeedback(raw.cardFeedback),
    history: sanitizeHistory(raw.history),
    dailyActivity: sanitizeDailyActivity(raw.dailyActivity),
  };
}

export function loadAppState(): AppState {
  const raw = safeGetItem(STORAGE_KEY);
  if (!raw) return createDefaultState();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return createDefaultState();
    // Version migration hook: older unversioned data is sanitized with safe defaults.
    if (typeof parsed.version !== 'number') {
      return sanitizeAppState(parsed);
    }
    return sanitizeAppState(parsed);
  } catch {
    // Corrupted JSON must never break the app.
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): boolean {
  try {
    return safeSetItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return false;
  }
}

export function clearAppState(): void {
  safeRemoveItem(STORAGE_KEY);
}

export function buildExportPayload(state: AppState): string {
  return JSON.stringify(
    {
      app: 'MindScroll',
      exportedAt: new Date().toISOString(),
      notes: 'Local MindScroll data export. Contains no account credentials; everything was stored on your device.',
      state,
    },
    null,
    2,
  );
}

export function exportAppState(state: AppState): boolean {
  try {
    const blob = new Blob([buildExportPayload(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindscroll-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
