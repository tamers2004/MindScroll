import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Flame,
  PenLine,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { GENRES } from '../content/genres';
import { BOOKS, bookAuthor, bookTitle } from '../content/books';
import {
  getBooksForGenre,
  getCardsByLanguage,
  getCardsForGenre,
  getCardsForBook,
  searchContent,
} from '../content/cards';
import { TRENDING_THEMES } from '../content/themes';
import { useApp } from '../store/AppContext';
import { BookCard } from '../components/books/BookCard';
import { CardListItem } from '../components/cards/CardListItem';
import { GenreTile } from '../components/genres/GenreTile';
import { booksCountLabel } from '../lib/labels';

export function DiscoverPage() {
  const { t, language, state, toggleFollowGenre, toggleSavedBook, notify } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const trimmed = query.trim();

  const setQuery = (next: string) => {
    if (next) setSearchParams({ q: next }, { replace: true });
    else setSearchParams({}, { replace: true });
  };

  const cards = useMemo(() => getCardsByLanguage(language), [language]);
  const recentCards = useMemo(() => [...cards].reverse().slice(0, 4), [cards]);

  const results = useMemo(
    () => (trimmed ? searchContent(trimmed, language) : null),
    [trimmed, language],
  );

  const popularBooks = useMemo(
    () =>
      [...BOOKS]
        .map((book) => ({ book, score: getCardsForBook(book.id).length }))
        .sort((a, b) => b.score - a.score || a.book.titleEn.localeCompare(b.book.titleEn))
        .slice(0, 6)
        .map((x) => x.book),
    [],
  );

  const authors = useMemo(() => {
    const map = new Map<string, { key: string; name: string; count: number }>();
    for (const book of BOOKS) {
      const name = language === 'he' && book.authorHe ? book.authorHe : book.authorEn;
      const existing = map.get(book.authorEn);
      if (existing) existing.count += 1;
      else map.set(book.authorEn, { key: book.authorEn, name, count: 1 });
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [language]);

  const recentlyAdded = useMemo(() => BOOKS.slice(-4).reverse(), []);

  const handleToggleFollow = (genreId: string, genreName: string) => {
    const following = state.followedGenreIds.includes(genreId);
    toggleFollowGenre(genreId);
    notify(following ? t('unfollowedToast', { genre: genreName }) : t('followedToast', { genre: genreName }));
  };

  const handleToggleBook = (bookId: string) => {
    const saved = state.savedBookIds.includes(bookId);
    toggleSavedBook(bookId);
    notify(saved ? t('bookUnsavedToast') : t('bookSavedToast'));
  };

  const genreName = (id: string) => {
    const g = GENRES.find((x) => x.id === id);
    return g ? (language === 'he' ? g.nameHe : g.nameEn) : id;
  };

  const hasResults = Boolean(
    results && (results.books.length > 0 || results.genres.length > 0 || results.cards.length > 0),
  );

  return (
    <div className="page-shell">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-soft">
          <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {t('appName')}
        </p>
        <h1 className="page-title mt-3">{t('discoverTitle')}</h1>
        <p className="mt-2 text-base leading-relaxed text-muted">{t('discoverSubtitle')}</p>
      </header>

      {/* Search */}
      <div className="mt-6">
        <label htmlFor="discover-search" className="sr-only">
          {t('searchLabel')}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="discover-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            autoComplete="off"
            className="h-14 w-full rounded-2xl border border-line bg-surface py-3.5 pe-12 ps-12 text-base text-ink shadow-soft outline-none transition placeholder:text-muted/80 focus:border-accent focus:ring-2 focus:ring-accent/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('clearSearch')}
              className="absolute end-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-raised hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {results ? (
        <section className="mt-8" aria-live="polite">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="section-title">
              {t('searchResultsTitle')}
            </h2>
            <p className="text-sm text-muted">“{trimmed}”</p>
          </div>

          {!hasResults ? (
            <div className="mt-5 rounded-3xl border border-dashed border-line bg-surface p-8 text-center shadow-soft">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-raised text-muted">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
                {t('searchNoResults', { query: trimmed })}
              </p>
              <button type="button" onClick={() => setQuery('')} className="btn-secondary mt-5">
                {t('clearSearch')}
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-9">
              {results.genres.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                    <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                    {t('genresHeading')}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {results.genres.map((genre) => (
                      <GenreTile
                        key={genre.id}
                        genre={genre}
                        followed={state.followedGenreIds.includes(genre.id)}
                        onToggleFollow={() =>
                          handleToggleFollow(genre.id, language === 'he' ? genre.nameHe : genre.nameEn)
                        }
                        cardCount={getCardsForGenre(genre.id, language).length}
                        bookCount={getBooksForGenre(genre.id).length}
                      />
                    ))}
                  </div>
                </div>
              )}

              {results.books.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink">
                    <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                    {t('popularBooks')}
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {results.books.map((book) => (
                      <BookCard
                        key={book.id}
                        book={book}
                        isSaved={state.savedBookIds.includes(book.id)}
                        onToggleSave={() => handleToggleBook(book.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {results.cards.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                    <PenLine className="h-4 w-4 text-accent" aria-hidden="true" />
                    {t('searchCardsHeading')}
                    <span className="rounded-full bg-raised px-2 py-0.5 text-[11px] font-semibold text-muted">
                      {results.cards.length}
                    </span>
                  </h3>
                  <div className="grid gap-3 lg:grid-cols-2">
                    {results.cards.map((card) => (
                      <CardListItem key={card.id} card={card} showSaveToggle />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      ) : (
        <div className="mt-8 space-y-12">
          {/* Genres */}
          <section aria-labelledby="discover-genres">
            <div className="flex items-end justify-between gap-3">
              <h2 id="discover-genres" className="section-title">
                {t('genresHeading')}
              </h2>
              <span className="hidden items-center gap-1.5 text-xs text-muted sm:inline-flex">
                {t('contentLanguageNote')}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GENRES.map((genre) => {
                const name = language === 'he' ? genre.nameHe : genre.nameEn;
                return (
                  <GenreTile
                    key={genre.id}
                    genre={genre}
                    followed={state.followedGenreIds.includes(genre.id)}
                    onToggleFollow={() => handleToggleFollow(genre.id, name)}
                    cardCount={getCardsForGenre(genre.id, language).length}
                    bookCount={getBooksForGenre(genre.id).length}
                  />
                );
              })}
            </div>
          </section>

          {/* Trending themes */}
          <section aria-labelledby="discover-themes">
            <div className="flex items-end justify-between gap-3">
              <h2 id="discover-themes" className="section-title flex items-center gap-2">
                <Flame className="h-5 w-5 text-gold" aria-hidden="true" />
                {t('trendingThemes')}
              </h2>
              <span className="text-xs text-muted">{t('trendingThemesNote')}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {TRENDING_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setQuery(theme.query)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-soft transition hover:border-accent/50 hover:bg-accent-soft hover:text-accent active:scale-[0.97]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {language === 'he' ? theme.labelHe : theme.labelEn}
                </button>
              ))}
            </div>
          </section>

          {/* Popular books */}
          <section aria-labelledby="discover-popular">
            <div className="flex items-end justify-between gap-3">
              <h2 id="discover-popular" className="section-title">
                {t('popularBooks')}
              </h2>
              <span className="text-xs text-muted">
                {booksCountLabel(t, popularBooks.length)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {popularBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isSaved={state.savedBookIds.includes(book.id)}
                  onToggleSave={() => handleToggleBook(book.id)}
                />
              ))}
            </div>
          </section>

          {/* Authors */}
          <section aria-labelledby="discover-authors">
            <h2 id="discover-authors" className="section-title flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" aria-hidden="true" />
              {t('authorsHeading')}
            </h2>
            <div className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2 no-scrollbar">
              {authors.map((author) => (
                <button
                  key={author.key}
                  type="button"
                  onClick={() => setQuery(author.key)}
                  className="group flex w-44 shrink-0 snap-start flex-col items-start rounded-2xl border border-line/80 bg-surface p-4 text-start shadow-soft transition hover:border-accent/40 hover:shadow-card active:scale-[0.98]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft font-display text-lg font-bold text-accent">
                    {Array.from(author.name.replace(/[^\p{L}\p{N}\s]/gu, '').trim())[0] ?? 'A'}
                  </span>
                  <span className="mt-3 line-clamp-2 font-display text-base font-bold leading-snug text-ink transition group-hover:text-accent">
                    {author.name}
                  </span>
                  <span className="mt-1 text-xs text-muted">
                    {booksCountLabel(t, author.count)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Recently added */}
          <section aria-labelledby="discover-recent">
            <div className="flex items-end justify-between gap-3">
              <h2 id="discover-recent" className="section-title">
                {t('recentlyAdded')}
              </h2>
              <span className="text-xs text-muted">
                {booksCountLabel(t, recentlyAdded.length)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {recentlyAdded.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isSaved={state.savedBookIds.includes(book.id)}
                  onToggleSave={() => handleToggleBook(book.id)}
                />
              ))}
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              {recentCards.map((card) => {
                const book = card.bookId ? BOOKS.find((b) => b.id === card.bookId) : undefined;
                return (
                  <CardListItem
                    key={card.id}
                    card={card}
                    metaLabel={
                      book
                        ? `${bookTitle(book, language)} · ${bookAuthor(book, language)}`
                        : genreName(card.genreIds[0])
                    }
                    showSaveToggle
                  />
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
