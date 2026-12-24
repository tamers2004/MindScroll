import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Language, ReadingCard } from '../types';
import { getCard } from '../content/cards';
import { buildFeedQueue, eligibleCardCount } from '../lib/recommendations';
import { useApp } from '../store/AppContext';

/**
 * Cards shown during this browser session, tracked per language so the feed
 * never repeats a card until the local catalogue is exhausted.
 */
const sessionSeenByLanguage: Record<Language, Set<string>> = {
  en: new Set<string>(),
  he: new Set<string>(),
};

export interface UseFeedOptions {
  mode: 'for-you' | 'following';
  genreId?: string;
  /** Optional card (possibly from the other language) pinned as the first item. */
  initialCardId?: string;
}

export interface UseFeedResult {
  cards: ReadingCard[];
  current: ReadingCard | undefined;
  index: number;
  total: number;
  next: () => void;
  prev: () => void;
  goToIndex: (i: number) => void;
  refresh: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

export function useFeed({ mode, genreId, initialCardId }: UseFeedOptions): UseFeedResult {
  const { state, recordCardView } = useApp();
  const stateRef = useRef(state);
  stateRef.current = state;

  const language = state.language;
  const pinnedRef = useRef<ReadingCard | undefined>(
    initialCardId ? getCard(initialCardId) : undefined,
  );
  const pinnedUsedRef = useRef(false);

  const buildQueue = useCallback(
    (opts?: { includePinned?: boolean; excludeId?: string }): ReadingCard[] => {
      const currentState = stateRef.current;
      const seen = sessionSeenByLanguage[language];
      const exclude = new Set(seen);
      if (opts?.excludeId) exclude.add(opts.excludeId);

      let queue = buildFeedQueue({
        state: currentState,
        language,
        mode,
        genreId,
        excludeCardIds: exclude,
      });

      const pinned = pinnedRef.current;
      if (pinned && opts?.includePinned) {
        queue = [pinned, ...queue.filter((c) => c.id !== pinned.id)];
      }

      if (queue.length === 0) {
        // The whole eligible catalogue was seen: start another pass so the
        // feed never dead-ends, while still avoiding an immediate repeat.
        const eligible = eligibleCardCount(currentState, language, mode, genreId);
        if (eligible > 0) {
          sessionSeenByLanguage[language] = new Set<string>();
          const resetExclude = new Set<string>();
          if (opts?.excludeId) resetExclude.add(opts.excludeId);
          queue = buildFeedQueue({
            state: currentState,
            language,
            mode,
            genreId,
            excludeCardIds: resetExclude,
          });
        }
      }

      return queue;
    },
    [genreId, language, mode],
  );

  const [ids, setIds] = useState<string[]>(() => {
    // If the pinned card belongs to another language, make sure it is not
    // immediately duplicated when the queue is built.
    const queue = buildQueue({ includePinned: true });
    const uniqueIds = Array.from(new Set(queue.map((c) => c.id)));
    return uniqueIds;
  });
  const [index, setIndex] = useState(0);

  // The pinned card is only used for the very first queue (initial render).
  useEffect(() => {
    if (pinnedRef.current) pinnedUsedRef.current = true;
  }, []);

  const idsRef = useRef(ids);
  const indexRef = useRef(index);
  idsRef.current = ids;
  indexRef.current = index;

  const cards = useMemo(
    () => ids.map((id) => getCard(id)).filter((c): c is ReadingCard => Boolean(c)),
    [ids],
  );
  const current = cards[index];

  // Mark as seen + record in reading history once a card is actually shown.
  const currentId = current?.id;
  const currentLanguage = current?.language;
  useEffect(() => {
    if (!currentId || !currentLanguage) return;
    sessionSeenByLanguage[currentLanguage].add(currentId);
    recordCardView(currentId);
  }, [currentId, currentLanguage, recordCardView]);

  const next = useCallback(() => {
    const currentIds = idsRef.current;
    const currentIndex = indexRef.current;
    if (currentIndex < currentIds.length - 1) {
      const nextIndex = currentIndex + 1;
      indexRef.current = nextIndex;
      setIndex(nextIndex);
      return;
    }

    const currentCardId = currentIds[currentIndex];
    const more = buildQueue({ excludeId: currentCardId });
    const existing = new Set(currentIds);
    const newIds = more.map((c) => c.id).filter((id) => !existing.has(id));
    if (newIds.length === 0) return;

    const merged = [...currentIds, ...newIds];
    idsRef.current = merged;
    setIds(merged);
    const nextIndex = currentIndex + 1;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
  }, [buildQueue]);

  const prev = useCallback(() => {
    const currentIndex = indexRef.current;
    if (currentIndex <= 0) return;
    const prevIndex = currentIndex - 1;
    indexRef.current = prevIndex;
    setIndex(prevIndex);
  }, []);

  const goToIndex = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(target, idsRef.current.length - 1));
    indexRef.current = clamped;
    setIndex(clamped);
  }, []);

  const refresh = useCallback(() => {
    const queue = buildQueue({ includePinned: false, excludeId: idsRef.current[indexRef.current] });
    const fresh = queue.map((c) => c.id);
    if (fresh.length === 0) return;
    idsRef.current = fresh;
    indexRef.current = 0;
    setIds(fresh);
    setIndex(0);
  }, [buildQueue]);

  return {
    cards,
    current,
    index,
    total: cards.length,
    next,
    prev,
    goToIndex,
    refresh,
    hasNext: index < cards.length - 1 || cards.length > 0,
    hasPrev: index > 0,
  };
}
