import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Landmark,
  Lightbulb,
  Quote,
  ScrollText,
  type LucideIcon,
} from 'lucide-react';
import type { CardType, ReadingCard } from '../../types';
import { getBook, bookAuthor, bookTitle } from '../../content/books';
import { getGenre } from '../../content/genres';
import { useApp } from '../../store/AppContext';
import { contentLanguageName, directionFor } from '../../lib/i18n';

const TYPE_ICONS: Record<CardType, LucideIcon> = {
  'book-insight': BookOpen,
  'public-domain-passage': ScrollText,
  'concept-explained': Lightbulb,
  'historical-context': Landmark,
  'quote-explanation': Quote,
  'think-about-it': HelpCircle,
};

interface CardListItemProps {
  card: ReadingCard;
  /** Where the "Read" button should go. Defaults to opening the card in the feed. */
  to?: string;
  metaLabel?: string;
  showSaveToggle?: boolean;
  className?: string;
}

export function CardListItem({
  card,
  to,
  metaLabel,
  showSaveToggle = false,
  className = '',
}: CardListItemProps) {
  const { t, language, state, toggleSavedCard, notify } = useApp();
  const book = card.bookId ? getBook(card.bookId) : undefined;
  const genre = getGenre(card.genreIds[0]);
  const isSaved = state.savedCardIds.includes(card.id);
  const isLearned = state.completedCardIds.includes(card.id);
  const TypeIcon = TYPE_ICONS[card.type] ?? Lightbulb;
  const cardDir = directionFor(card.language);
  const genreName = genre ? (language === 'he' ? genre.nameHe : genre.nameEn) : '';

  const handleSave = () => {
    toggleSavedCard(card.id);
    notify(isSaved ? t('removedSaveToast') : t('savedToast'));
  };

  return (
    <article
      className={`rounded-2xl border border-line/80 bg-surface p-4 shadow-soft transition-colors hover:border-accent/30 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent"
          aria-hidden="true"
        >
          <TypeIcon className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-muted">
            <span className="rounded-full bg-raised px-2 py-0.5 text-ink/80">{t(`type_${card.type}`)}</span>
            <span className="rounded-full border border-line px-2 py-0.5">
              {contentLanguageName(card.language)}
            </span>
            {metaLabel && <span>{metaLabel}</span>}
            {isLearned && (
              <span className="inline-flex items-center gap-1 font-semibold text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('learned')}
              </span>
            )}
          </div>

          <div dir={cardDir} lang={card.language} className="mt-2">
            <h3 className="font-display text-lg font-bold leading-snug text-ink text-balance">
              {card.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{card.takeaway}</p>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            {book && (
              <span className="font-medium text-ink/75">
                {bookTitle(book, card.language)} · {bookAuthor(book, card.language)}
              </span>
            )}
            {genreName && !book && <span>{genreName}</span>}
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t('minutesShort', { n: card.estimatedMinutes })}
            </span>
            <span>· {t(`difficulty_${card.difficulty}`)}</span>
          </div>

          <div className="mt-3.5 flex items-center justify-end gap-2">
            {showSaveToggle && (
              <button
                type="button"
                onClick={handleSave}
                aria-label={isSaved ? t('unsaveCardAria') : t('saveCardAria')}
                aria-pressed={isSaved}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:bg-raised active:scale-95"
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'text-accent' : ''}`}
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            )}
            <Link
              to={to ?? `/?card=${encodeURIComponent(card.id)}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-accent-soft px-4 py-2 text-xs font-semibold text-accent transition hover:brightness-95 active:scale-95"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {t('readInFeed')}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
