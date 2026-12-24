import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Compass,
  Filter,
  History,
  Library as LibraryIcon,
} from 'lucide-react';
import type { HistoryEntry, Language, ReadingCard } from '../types';
import { getCard } from '../content/cards';
import { BOOKS } from '../content/books';
import { GENRES } from '../content/genres';
import { useApp } from '../store/AppContext';
import { relativeHistoryLabel } from '../lib/dates';
import { CardListItem } from '../components/cards/CardListItem';
import { BookCard } from '../components/books/BookCard';
import { booksCountLabel, cardsCountLabel } from '../lib/labels';

type LibraryTab = 'saved-cards' | 'saved-books' | 'completed' | 'history';

const TABS: { id: LibraryTab; labelKey: 'tabSavedCards' | 'tabSavedBooks' | 'tabCompleted' | 'tabHistory'; icon: typeof Bookmark }[] = [
  { id: 'saved-cards', labelKey: 'tabSavedCards', icon: Bookmark },
  { id: 'saved-books', labelKey: 'tabSavedBooks', icon: BookOpen },
  { id: 'completed', labelKey: 'tabCompleted', icon: CheckCircle2 },
  { id: 'history', labelKey: 'tabHistory', icon: History },
];

interface EmptyCopy {
  titleKey: 'savedCardsEmptyTitle' | 'savedBooksEmptyTitle' | 'completedEmptyTitle' | 'historyEmptyTitle';
  bodyKey: 'savedCardsEmptyBody' | 'savedBooksEmptyBody' | 'completedEmptyBody' | 'historyEmptyBody';
}

const EMPTY_COPY: Record<LibraryTab, EmptyCopy> = {
  'saved-cards': { titleKey: 'savedCardsEmptyTitle', bodyKey: 'savedCardsEmptyBody' },
  'saved-books': { titleKey: 'savedBooksEmptyTitle', bodyKey: 'savedBooksEmptyBody' },
  completed: { titleKey: 'completedEmptyTitle', bodyKey: 'completedEmptyBody' },
  history: { titleKey: 'historyEmptyTitle', bodyKey: 'historyEmptyBody' },
};

interface HistoryItem {
  card: ReadingCard;
  entry: HistoryEntry;
}

export function LibraryPage() {
  const { t, language, state, toggleSavedBook, notify } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab: LibraryTab = TABS.some((x) => x.id === tabParam)
    ? (tabParam as LibraryTab)
    : 'saved-cards';

  const [genreFilter, setGenreFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | Language>('all');

  const setTab = (tab: LibraryTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  const savedCards = useMemo(
    () =>
      state.savedCardIds
        .map((id) => getCard(id))
        .filter((c): c is ReadingCard => Boolean(c))
        .reverse(),
    [state.savedCardIds],
  );

  const completedCards = useMemo(
    () =>
      state.completedCardIds
        .map((id) => getCard(id))
        .filter((c): c is ReadingCard => Boolean(c))
        .reverse(),
    [state.completedCardIds],
  );

  const historyItems = useMemo<HistoryItem[]>(
    () =>
      state.history
        .map((entry) => {
          const card = getCard(entry.cardId);
          return card ? { card, entry } : null;
        })
        .filter((x): x is HistoryItem => x !== null),
    [state.history],
  );

  const savedBooks = useMemo(
    () =>
      state.savedBookIds
        .map((id) => BOOKS.find((b) => b.id === id))
        .filter((b): b is (typeof BOOKS)[number] => Boolean(b))
        .reverse(),
    [state.savedBookIds],
  );

  const filterCard = (card: ReadingCard): boolean => {
    if (genreFilter !== 'all' && !card.genreIds.includes(genreFilter)) return false;
    if (languageFilter !== 'all' && card.language !== languageFilter) return false;
    return true;
  };

  const filteredCards = (tab: LibraryTab): ReadingCard[] => {
    if (tab === 'saved-cards') return savedCards.filter(filterCard);
    if (tab === 'completed') return completedCards.filter(filterCard);
    return [];
  };

  const filteredHistory = historyItems.filter((item) => filterCard(item.card));
  const filteredBooks = savedBooks.filter((book) =>
    genreFilter === 'all' ? true : book.genreIds.includes(genreFilter),
  );

  const counts: Record<LibraryTab, number> = {
    'saved-cards': savedCards.length,
    'saved-books': savedBooks.length,
    completed: completedCards.length,
    history: historyItems.length,
  };

  const languageApplies = activeTab !== 'saved-books';
  const shownCount =
    activeTab === 'saved-books'
      ? filteredBooks.length
      : activeTab === 'history'
        ? filteredHistory.length
        : filteredCards(activeTab).length;

  const emptyCopy = EMPTY_COPY[activeTab];

  const handleToggleBook = (bookId: string) => {
    const saved = state.savedBookIds.includes(bookId);
    toggleSavedBook(bookId);
    notify(saved ? t('bookUnsavedToast') : t('bookSavedToast'));
  };

  return (
    <div className="page-shell">
      <header className="max-w-2xl">
        <h1 className="page-title flex items-center gap-2.5">
          <LibraryIcon className="h-7 w-7 text-accent" aria-hidden="true" />
          {t('libraryTitle')}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-muted">{t('librarySubtitle')}</p>
      </header>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={t('libraryTitle')}
        className="mt-6 flex gap-1.5 overflow-x-auto rounded-2xl border border-line/80 bg-surface p-1.5 shadow-soft no-scrollbar"
      >
        {TABS.map(({ id, labelKey, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`library-tab-${id}`}
              aria-selected={active}
              aria-controls="library-panel"
              onClick={() => setTab(id)}
              className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'bg-accent text-accent-ink shadow-soft'
                  : 'text-muted hover:bg-raised hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {t(labelKey)}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                  active ? 'bg-white/20 text-accent-ink' : 'bg-raised text-muted'
                }`}
              >
                {counts[id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <span className="hidden items-center gap-1.5 text-xs font-semibold text-muted sm:inline-flex">
          <Filter className="h-3.5 w-3.5" aria-hidden="true" />
        </span>

        <label className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
          <span className="sr-only">{t('filterGenre')}</span>
          <select
            value={genreFilter}
            onChange={(event) => setGenreFilter(event.target.value)}
            aria-label={t('filterGenre')}
            className="min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm font-medium text-ink shadow-soft outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 sm:w-auto"
          >
            <option value="all">{t('allGenres')}</option>
            {GENRES.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {language === 'he' ? genre.nameHe : genre.nameEn}
              </option>
            ))}
          </select>
        </label>

        {languageApplies && (
          <label className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
            <span className="sr-only">{t('filterLanguage')}</span>
            <select
              value={languageFilter}
              onChange={(event) => setLanguageFilter(event.target.value as 'all' | Language)}
              aria-label={t('filterLanguage')}
              className="min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm font-medium text-ink shadow-soft outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 sm:w-auto"
            >
              <option value="all">{t('allLanguages')}</option>
              <option value="en">{t('englishContent')}</option>
              <option value="he">{t('hebrewContent')}</option>
            </select>
          </label>
        )}

        <span className="text-xs text-muted sm:ms-auto">
          {languageApplies ? cardsCountLabel(t, shownCount) : booksCountLabel(t, shownCount)}
        </span>
      </div>

      {/* Panel */}
      <div
        id="library-panel"
        role="tabpanel"
        aria-labelledby={`library-tab-${activeTab}`}
        className="mt-6"
      >
        {activeTab === 'saved-books' ? (
          filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isSaved={state.savedBookIds.includes(book.id)}
                  onToggleSave={() => handleToggleBook(book.id)}
                />
              ))}
            </div>
          ) : (
            <LibraryEmpty copy={emptyCopy} filtered={savedBooks.length > 0} />
          )
        ) : activeTab === 'history' ? (
          filteredHistory.length > 0 ? (
            <div className="grid gap-3 lg:grid-cols-2">
              {filteredHistory.map(({ card, entry }) => (
                <CardListItem
                  key={`${card.id}-${entry.viewedAt}`}
                  card={card}
                  metaLabel={relativeHistoryLabel(entry.viewedAt, language, {
                    today: t('today'),
                    yesterday: t('yesterday'),
                  })}
                  showSaveToggle
                />
              ))}
            </div>
          ) : (
            <LibraryEmpty copy={emptyCopy} filtered={historyItems.length > 0} />
          )
        ) : (
          (() => {
            const items = filteredCards(activeTab);
            const allCount = activeTab === 'saved-cards' ? savedCards.length : completedCards.length;
            return items.length > 0 ? (
              <div className="grid gap-3 lg:grid-cols-2">
                {items.map((card) => (
                  <CardListItem key={card.id} card={card} showSaveToggle />
                ))}
              </div>
            ) : (
              <LibraryEmpty copy={emptyCopy} filtered={allCount > 0} />
            );
          })()
        )}
      </div>
    </div>
  );
}

function LibraryEmpty({ copy, filtered }: { copy: EmptyCopy; filtered: boolean }) {
  const { t } = useApp();
  return (
    <div className="rounded-3xl border border-dashed border-line bg-surface p-8 text-center shadow-soft sm:p-12">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-raised text-muted">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-xl font-bold text-ink">
        {filtered ? t('libraryFilteredEmptyTitle') : t(copy.titleKey)}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
        {filtered ? t('libraryFilteredEmptyBody') : t(copy.bodyKey)}
      </p>
      <Link to="/discover" className="btn-primary mt-5">
        {t('exploreCta')}
      </Link>
    </div>
  );
}
