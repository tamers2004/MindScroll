import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  AppState,
  Difficulty,
  Language,
  ReadingCard,
  ThemePreference,
} from '../types';
import { getCard } from '../content/cards';
import { addDays, toDateKey } from '../lib/dates';
import {
  clearAppState,
  createDefaultState,
  exportAppState,
  loadAppState,
  saveAppState,
  MAX_HISTORY,
} from '../lib/storage';
import {
  directionFor,
  translate,
  type TranslateFn,
} from '../lib/i18n';

interface ToastMessage {
  id: number;
  text: string;
}

export interface OnboardingChoices {
  language: Language;
  followedGenreIds: string[];
  dailyGoal: number;
  difficulty: Difficulty;
}

export interface AppContextValue {
  state: AppState;
  language: Language;
  dir: 'rtl' | 'ltr';
  resolvedTheme: 'light' | 'dark';
  t: TranslateFn;
  toast: ToastMessage | null;
  notify: (text: string) => void;
  dismissToast: () => void;
  completeOnboarding: (choices: OnboardingChoices) => void;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemePreference) => void;
  setDailyGoal: (goal: number) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  toggleFollowGenre: (genreId: string) => void;
  setFollowedGenres: (genreIds: string[]) => void;
  toggleSavedCard: (cardId: string) => void;
  toggleSavedBook: (bookId: string) => void;
  markLearned: (cardId: string) => void;
  recordCardView: (cardId: string) => void;
  setCardFeedback: (card: ReadingCard, feedback: 'more' | 'less') => void;
  restartOnboarding: () => void;
  resetAllData: () => void;
  exportData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const MAX_TAGS = 40;

function getSystemTheme(): 'light' | 'dark' {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(() => getSystemTheme());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimer = useRef<number | null>(null);

  const language = state.language;
  const dir = directionFor(language);
  const resolvedTheme = state.theme === 'system' ? systemTheme : state.theme;

  // Persist every change safely.
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sync <html lang/dir> for CSS logical properties + screen readers.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  // Theme class + browser UI color.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.style.colorScheme = resolvedTheme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolvedTheme === 'dark' ? '#141310' : '#F6F3EE');
  }, [resolvedTheme]);

  // Track OS theme when the preference is "system".
  useEffect(() => {
    if (state.theme !== 'system') return;
    let mql: MediaQueryList;
    const handler = (event: MediaQueryListEvent) => setSystemTheme(event.matches ? 'dark' : 'light');
    try {
      mql = window.matchMedia('(prefers-color-scheme: dark)');
      mql.addEventListener('change', handler);
    } catch {
      return;
    }
    return () => mql.removeEventListener('change', handler);
  }, [state.theme]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const t = useCallback<TranslateFn>(
    (key, vars) => translate(language, key, vars),
    [language],
  );

  const notify = useCallback((text: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), text });
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const completeOnboarding = useCallback((choices: OnboardingChoices) => {
    setState((prev) => ({
      ...prev,
      onboarded: true,
      language: choices.language,
      followedGenreIds: Array.from(new Set(choices.followedGenreIds)),
      dailyGoal: choices.dailyGoal,
      difficulty: choices.difficulty,
    }));
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setState((prev) => ({ ...prev, language: next }));
  }, []);

  const setTheme = useCallback((theme: ThemePreference) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setDailyGoal = useCallback((goal: number) => {
    setState((prev) => ({ ...prev, dailyGoal: goal }));
  }, []);

  const setDifficulty = useCallback((difficulty: Difficulty) => {
    setState((prev) => ({ ...prev, difficulty }));
  }, []);

  const toggleFollowGenre = useCallback((genreId: string) => {
    setState((prev) => {
      const followed = prev.followedGenreIds.includes(genreId)
        ? prev.followedGenreIds.filter((id) => id !== genreId)
        : [...prev.followedGenreIds, genreId];
      return { ...prev, followedGenreIds: followed };
    });
  }, []);

  const setFollowedGenres = useCallback((genreIds: string[]) => {
    setState((prev) => ({ ...prev, followedGenreIds: Array.from(new Set(genreIds)) }));
  }, []);

  const toggleSavedCard = useCallback((cardId: string) => {
    setState((prev) => {
      const exists = prev.savedCardIds.includes(cardId);
      return {
        ...prev,
        savedCardIds: exists
          ? prev.savedCardIds.filter((id) => id !== cardId)
          : [...prev.savedCardIds, cardId],
      };
    });
  }, []);

  const toggleSavedBook = useCallback((bookId: string) => {
    setState((prev) => {
      const exists = prev.savedBookIds.includes(bookId);
      return {
        ...prev,
        savedBookIds: exists
          ? prev.savedBookIds.filter((id) => id !== bookId)
          : [...prev.savedBookIds, bookId],
      };
    });
  }, []);

  const markLearned = useCallback((cardId: string) => {
    setState((prev) => {
      if (prev.completedCardIds.includes(cardId)) return prev;
      const today = toDateKey();
      const day = prev.dailyActivity[today] ?? { completed: 0, cardIds: [] };
      const nextDayCardIds = day.cardIds.includes(cardId) ? day.cardIds : [...day.cardIds, cardId];
      return {
        ...prev,
        completedCardIds: [...prev.completedCardIds, cardId],
        dailyActivity: {
          ...prev.dailyActivity,
          [today]: { completed: nextDayCardIds.length, cardIds: nextDayCardIds },
        },
      };
    });
  }, []);

  const recordCardView = useCallback((cardId: string) => {
    if (!getCard(cardId)) return;
    setState((prev) => {
      if (prev.history[0]?.cardId === cardId) return prev;
      const entry = { cardId, viewedAt: new Date().toISOString() };
      const rest = prev.history.filter((h) => h.cardId !== cardId);
      return { ...prev, history: [entry, ...rest].slice(0, MAX_HISTORY) };
    });
  }, []);

  const setCardFeedback = useCallback((card: ReadingCard, feedback: 'more' | 'less') => {
    setState((prev) => {
      const likedSet = new Set(prev.likedTags);
      const dislikedSet = new Set(prev.dislikedTags);
      if (feedback === 'more') {
        for (const tag of card.tags) {
          likedSet.add(tag);
          dislikedSet.delete(tag);
        }
      } else {
        for (const tag of card.tags) {
          dislikedSet.add(tag);
          likedSet.delete(tag);
        }
      }
      return {
        ...prev,
        likedTags: Array.from(likedSet).slice(-MAX_TAGS),
        dislikedTags: Array.from(dislikedSet).slice(-MAX_TAGS),
        cardFeedback: { ...prev.cardFeedback, [card.translationKey]: feedback },
      };
    });
  }, []);

  const restartOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboarded: false }));
  }, []);

  const resetAllData = useCallback(() => {
    clearAppState();
    setState(createDefaultState());
  }, []);

  const exportData = useCallback(() => {
    const ok = exportAppState(state);
    if (ok) notify(translate(state.language, 'exportDone'));
  }, [state, notify]);

  // Keep yesterday's streak alive even if the app stays open across midnight —
  // completed counts are read live from dailyActivity when pages render.

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      language,
      dir,
      resolvedTheme,
      t,
      toast,
      notify,
      dismissToast,
      completeOnboarding,
      setLanguage,
      setTheme,
      setDailyGoal,
      setDifficulty,
      toggleFollowGenre,
      setFollowedGenres,
      toggleSavedCard,
      toggleSavedBook,
      markLearned,
      recordCardView,
      setCardFeedback,
      restartOnboarding,
      resetAllData,
      exportData,
    }),
    [
      state,
      language,
      dir,
      resolvedTheme,
      t,
      toast,
      notify,
      dismissToast,
      completeOnboarding,
      setLanguage,
      setTheme,
      setDailyGoal,
      setDifficulty,
      toggleFollowGenre,
      setFollowedGenres,
      toggleSavedCard,
      toggleSavedBook,
      markLearned,
      recordCardView,
      setCardFeedback,
      restartOnboarding,
      resetAllData,
      exportData,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

// Re-exported for convenience in pages that compute today's activity.
export { toDateKey, addDays };
