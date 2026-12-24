import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, PenLine, Plus } from 'lucide-react';
import { getGenreBySlug } from '../content/genres';
import { getBooksForGenre, getCardsForGenre } from '../content/cards';
import { useApp } from '../store/AppContext';
import { GenreIcon } from '../components/common/GenreIcon';
import { BookCard } from '../components/books/BookCard';
import { CardListItem } from '../components/cards/CardListItem';
import { booksCountLabel, cardsCountLabel } from '../lib/labels';

export function GenrePage() {
  const { slug } = useParams<{ slug: string }>();
  const {
    t,
    language,
    dir,
    state,
    toggleFollowGenre,
    toggleSavedBook,
    notify,
  } = useApp();

  const genre = slug ? getGenreBySlug(slug) : undefined;

  if (!genre) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-md rounded-3xl border border-dashed border-line bg-surface p-8 text-center shadow-soft">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-raised text-muted">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">{t('genreNotFound')}</h1>
          <Link to="/discover" className="btn-primary mt-5">
            {t('exploreDiscover')}
          </Link>
        </div>
      </div>
    );
  }

  const name = language === 'he' ? genre.nameHe : genre.nameEn;
  const description = language === 'he' ? genre.descriptionHe : genre.descriptionEn;
  const books = getBooksForGenre(genre.id);
  const cards = getCardsForGenre(genre.id, language);
  const following = state.followedGenreIds.includes(genre.id);
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const handleToggleFollow = () => {
    toggleFollowGenre(genre.id);
    notify(following ? t('unfollowedToast', { genre: name }) : t('followedToast', { genre: name }));
  };

  const handleToggleBook = (bookId: string) => {
    const saved = state.savedBookIds.includes(bookId);
    toggleSavedBook(bookId);
    notify(saved ? t('bookUnsavedToast') : t('bookSavedToast'));
  };

  return (
    <div className="page-shell">
      <Link
        to="/discover"
        className="btn-ghost -ms-2 mb-3 min-h-10 px-3 text-xs"
      >
        <BackIcon className="h-4 w-4" aria-hidden="true" />
        {t('discoverTitle')}
      </Link>

      <header
        className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface p-6 shadow-card sm:p-8"
        style={{
          backgroundImage: `radial-gradient(ellipse 65% 90% at 0% 0%, ${genre.color}24, transparent 70%)`,
        }}
      >
        <span
          className="absolute inset-x-0 top-0 h-1"
          style={{ backgroundColor: genre.color }}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 max-w-2xl">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-soft"
              style={{ backgroundColor: `${genre.color}22`, color: genre.color }}
              aria-hidden="true"
            >
              <GenreIcon icon={genre.icon} className="h-7 w-7" />
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {name}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
            <p className="mt-3 text-xs font-medium text-muted">
              {cardsCountLabel(t, cards.length)} · {booksCountLabel(t, books.length)}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleFollow}
              aria-pressed={following}
              aria-label={following ? t('unfollowGenreAria', { genre: name }) : t('followGenreAria', { genre: name })}
              className={following ? 'btn-secondary !border-accent !bg-accent-soft !text-accent' : 'btn-primary'}
            >
              {following ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
              {following ? t('following') : t('follow')}
            </button>
            <Link
              to={`/?genre=${encodeURIComponent(genre.slug)}`}
              aria-label={t('openGenreFeed', { genre: name })}
              className="btn-secondary"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {t('readInFeed')}
            </Link>
          </div>
        </div>
      </header>

      <section className="mt-10" aria-labelledby="genre-books">
        <h2 id="genre-books" className="section-title">
          {t('genreBooks', { genre: name })}
        </h2>
        {books.length === 0 ? (
          <p className="mt-3 text-sm text-muted">{t('searchNoResults', { query: name })}</p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isSaved={state.savedBookIds.includes(book.id)}
                onToggleSave={() => handleToggleBook(book.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-12" aria-labelledby="genre-cards">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="genre-cards" className="section-title flex items-center gap-2">
            <PenLine className="h-5 w-5 text-accent" aria-hidden="true" />
            {t('genreReadingCards', { genre: name })}
          </h2>
          <span className="text-xs text-muted">{t('contentLanguageNote')}</span>
        </div>

        {cards.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted">
            {t('genreNoCards')}
          </div>
        ) : (
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {cards.map((card) => (
              <CardListItem key={card.id} card={card} showSaveToggle />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
