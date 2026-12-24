import type { AppState, FeedOptions, Language, ReadingCard } from '../types';
import { getCard, getCardsByLanguage } from '../content/cards';
import { toDateKey } from './dates';

const DIFFICULTY_ORDER: Record<string, number> = { easy: 0, standard: 1, deep: 2 };

/** Small deterministic string hash → [0, 1). No randomness across reloads. */
export function hash01(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

export interface BuildFeedOptions {
  state: AppState;
  language?: Language;
  mode: FeedOptions['mode'];
  genreId?: string;
  /** Card IDs that were already shown in this session. */
  excludeCardIds?: Set<string>;
  now?: Date;
}

function baseScore(card: ReadingCard, state: AppState, affinityTags: Set<string>): number {
  let score = 0;

  // 1. Followed genres matter most.
  const followedMatches = card.genreIds.filter((g) => state.followedGenreIds.includes(g)).length;
  score += Math.min(followedMatches, 2) * 7;

  // 2. Preferred difficulty (closer is better; far is penalised a little).
  const distance = Math.abs(
    (DIFFICULTY_ORDER[card.difficulty] ?? 1) - (DIFFICULTY_ORDER[state.difficulty] ?? 1),
  );
  if (distance === 0) score += 6;
  else if (distance === 1) score += 2;
  else score -= 3;

  // 3. Explicit feedback on tags from "More / Less like this".
  let likedHits = 0;
  let dislikedHits = 0;
  for (const tag of card.tags) {
    if (state.likedTags.includes(tag)) likedHits += 1;
    if (state.dislikedTags.includes(tag)) dislikedHits += 1;
  }
  score += Math.min(likedHits, 3) * 2.5;
  score -= Math.min(dislikedHits, 3) * 3.5;

  // 4. Previously saved / completed topics (tag affinity) — "more like this".
  let affinityHits = 0;
  for (const tag of card.tags) if (affinityTags.has(tag)) affinityHits += 1;
  score += Math.min(affinityHits, 3) * 1.2;

  // 5. Per-card feedback memory (shared across languages via translationKey).
  const feedback = state.cardFeedback[card.translationKey];
  if (feedback === 'less') score -= 14;
  if (feedback === 'more') score += 3;

  // 6. Prefer cards not yet completed; completed ones return for review only.
  if (state.completedCardIds.includes(card.id)) score -= 12;

  // 7. Saved already? Slight deprioritisation so unsaved ideas surface.
  if (state.savedCardIds.includes(card.id)) score -= 2;

  return score;
}

/**
 * Deterministic, local rule-based ranking. It is NOT an AI service and does
 * not call any API: it sorts bundled cards using followed genres, difficulty,
 * language, completion, feedback tags and a variety penalty.
 */
export function buildFeedQueue(options: BuildFeedOptions): ReadingCard[] {
  const { state, mode, genreId, excludeCardIds, now = new Date() } = options;
  const language = options.language ?? state.language;

  let candidates = getCardsByLanguage(language).filter((card) => {
    if (genreId && !card.genreIds.includes(genreId)) return false;
    if (mode === 'following') {
      if (state.followedGenreIds.length === 0) return false;
      if (!card.genreIds.some((g) => state.followedGenreIds.includes(g))) return false;
    }
    if (excludeCardIds?.has(card.id)) return false;
    return true;
  });

  if (mode === 'following' && state.followedGenreIds.length === 0) return [];
  if (candidates.length === 0) return [];

  // Tag affinity from saved and completed cards.
  const affinityTags = new Set<string>();
  for (const id of [...state.savedCardIds, ...state.completedCardIds]) {
    const card = getCard(id);
    if (!card) continue;
    for (const tag of card.tags) affinityTags.add(tag);
  }

  const pool = candidates.map((card) => ({
    card,
    base: baseScore(card, state, affinityTags),
  }));

  const salt = `${toDateKey(now)}|${language}|${mode}|${genreId ?? 'all'}`;
  const ordered: ReadingCard[] = [];
  const recentBooks: string[] = [];
  const recentGenres: string[][] = [];

  while (pool.length > 0) {
    let bestIndex = 0;
    let bestEffective = -Infinity;

    for (let i = 0; i < pool.length; i++) {
      const { card, base } = pool[i];
      let effective = base;

      // Variety: avoid repeating the same book or genre cluster back-to-back.
      const bookId = card.bookId ?? '';
      if (bookId && recentBooks.slice(-2).includes(bookId)) effective -= 5.5;
      if (recentGenres.length > 0) {
        const lastGenres = recentGenres[recentGenres.length - 1];
        const overlap = card.genreIds.filter((g) => lastGenres.includes(g)).length;
        effective -= Math.min(overlap, 2) * 1.6;
      }

      // Deterministic daily tie-breaker — gives the feed a gentle daily refresh.
      effective += hash01(`${card.id}|${salt}`) * 1.4;

      if (
        effective > bestEffective + 1e-9 ||
        (Math.abs(effective - bestEffective) < 1e-9 && card.id < pool[bestIndex].card.id)
      ) {
        bestEffective = effective;
        bestIndex = i;
      }
    }

    const [chosen] = pool.splice(bestIndex, 1);
    ordered.push(chosen.card);
    recentBooks.push(chosen.card.bookId ?? '');
    recentGenres.push(chosen.card.genreIds);
    if (recentGenres.length > 4) recentGenres.shift();
    if (recentBooks.length > 4) recentBooks.shift();
  }

  candidates = ordered;
  return candidates;
}

export function eligibleCardCount(
  state: AppState,
  language: Language,
  mode: FeedOptions['mode'],
  genreId?: string,
): number {
  return getCardsByLanguage(language).filter((card) => {
    if (genreId && !card.genreIds.includes(genreId)) return false;
    if (mode === 'following' && state.followedGenreIds.length === 0) return false;
    if (mode === 'following' && !card.genreIds.some((g) => state.followedGenreIds.includes(g))) {
      return false;
    }
    return true;
  }).length;
}
