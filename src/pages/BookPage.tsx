import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { getBook, bookAuthor, bookTitle } from '../content/books';
import { getCardsForBook, getRelatedBooks } from '../content/cards';
import { useApp } from '../store/AppContext';
import { contentLanguageName, directionFor } from '../lib/i18n';
import { formatYear } from '../lib/dates';
import { BookCover } from '../components/books/BookCover';
import { cardsCountLabel } from '../lib/labels';
import { BookCard } from '../components/books/BookCard';
import { CardListItem } from '../components/cards/CardListItem';

export function BookPage() {
  const { id } = useParams<{ id: string }>();
  const {
    t,
    language,
    dir,
    state,
    toggleSavedBook,
    notify,
  } = useApp();

  const book = id ? getBook(id) : undefined;

  if (!book) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-md rounded-3xl border border-dashed border-line bg-surface p-8 text-center shadow-soft">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-raised text-muted">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">{t('bookNotFound')}</h1>
          <Link to="/library" className="btn-primary mt-5">
            {t('libraryTitle')}
          </Link>
        </div>
      </div>
    );
  }

  const title = bookTitle(book, language);
  const author = bookAuthor(book, language);
  const description = language === 'he' ? book.descriptionHe : book.descriptionEn;
  const whyItMatters = language === 'he' ? book.whyItMattersHe : book.whyItMattersEn;
  const themes = language === 'he' ? book.themesHe : book.themesEn;
  const isSaved = state.savedBookIds.includes(book.id);
  const cards = getCardsForBook(book.id, language);
  const completedCount = cards.filter((c) => state.completedCardIds.includes(c.id)).length;
  const progressPct = cards.length > 0 ? Math.round((completedCount / cards.length) * 100) : 0;
  const relatedBooks = getRelatedBooks(book.id, 4);
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const bookLanguageDir = directionFor(language);

  const publishedLabel = book.publicationYear
    ? t('publication', {
        year: formatYear(book.publicationYear, (y) => t('publishedBce', { year: y })),
      })
    : '';

  const handleToggleSave = () => {
    toggleSavedBook(book.id);
    notify(isSaved ? t('bookUnsavedToast') : t('bookSavedToast'));
  };

  return (
    <div className="page-shell">
      <Link to="/discover" className="btn-ghost -ms-2 mb-3 min-h-10 px-3 text-xs">
        <BackIcon className="h-4 w-4" aria-hidden="true" />
        {t('discoverTitle')}
      </Link>

      <header
        dir={bookLanguageDir}
        lang={language}
        className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface p-5 shadow-card sm:p-8"
      >
        <div className="paper-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="mx-auto w-40 shrink-0 sm:mx-0 sm:w-48">
            <BookCover book={book} language={language} size="lg" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  book.isPublicDomain
                    ? 'bg-accent-soft text-accent'
                    : 'bg-raised text-muted ring-1 ring-line'
                }`}
              >
                {book.isPublicDomain ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {book.isPublicDomain ? t('publicDomainLabel') : t('modernWorkLabel')}
              </span>
              {publishedLabel && (
                <span className="rounded-full border border-line px-2.5 py-1 text-muted">
                  {publishedLabel}
                </span>
              )}
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-base font-medium text-muted">{author}</p>

            <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/85">{description}</p>

            {themes.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t('keyThemes')}>
                {themes.map((theme) => (
                  <li
                    key={theme}
                    className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink/80"
                  >
                    {theme}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleSave}
                aria-pressed={isSaved}
                className={isSaved ? 'btn-secondary !border-accent !bg-accent-soft !text-accent' : 'btn-primary'}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isSaved ? t('bookSaved') : t('saveBook')}
              </button>
              {cards.length > 0 && (
                <Link to={`/?card=${encodeURIComponent(cards[0].id)}`} className="btn-secondary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {t('readInFeed')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <section
        dir={bookLanguageDir}
        lang={language}
        aria-labelledby="book-why"
        className="mt-6 rounded-3xl border border-accent/20 bg-accent-soft/60 p-5 sm:p-6"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          {t('whyItMatters')}
        </div>
        <p className="mt-2.5 text-base leading-relaxed text-ink">{whyItMatters}</p>
      </section>

      {/* Reading progress in the current interface language */}
      <section className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            {t('readingProgress')}
          </h2>
          <span className="rounded-full bg-raised px-2.5 py-1 text-xs font-semibold text-muted">
            {contentLanguageName(language)}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted">
          {t('bookProgress', {
            done: completedCount,
            total: cards.length,
            language: contentLanguageName(language),
          })}
        </p>
        <div
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-line/70"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={cards.length}
          aria-valuenow={completedCount}
          aria-label={t('readingProgress')}
        >
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {cards.length > 0 && completedCount === 0 && (
          <p className="mt-2.5 text-xs text-muted">
            {t('bookProgressNone', { language: contentLanguageName(language) })}
          </p>
        )}
      </section>

      <section
        dir={bookLanguageDir}
        lang={language}
        className="mt-10"
        aria-labelledby="book-cards"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="book-cards" className="section-title">
            {t('relatedCardsHeading')}
          </h2>
          <span className="text-xs text-muted">
            {cardsCountLabel(t, cards.length)}
          </span>
        </div>
        {cards.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted">
            {t('noCardsInLanguage')}
          </div>
        ) : (
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {cards.map((card) => (
              <CardListItem key={card.id} card={card} showSaveToggle />
            ))}
          </div>
        )}
      </section>

      {relatedBooks.length > 0 && (
        <section className="mt-12" aria-labelledby="book-related">
          <h2 id="book-related" className="section-title">
            {t('relatedBooksHeading')}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
            {relatedBooks.map((related) => (
              <BookCard
                key={related.id}
                book={related}
                isSaved={state.savedBookIds.includes(related.id)}
                onToggleSave={() => {
                  const saved = state.savedBookIds.includes(related.id);
                  toggleSavedBook(related.id);
                  notify(saved ? t('bookUnsavedToast') : t('bookSavedToast'));
                }}
              />
            ))}
          </div>
        </section>
      )}

      {!book.isPublicDomain && (
        <p className="mt-10 flex items-start gap-2 rounded-2xl border border-line bg-raised p-4 text-xs leading-relaxed text-muted">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {t('modernWorkLabel')}
        </p>
      )}
    </div>
  );
}
