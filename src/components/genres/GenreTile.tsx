import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import type { Genre } from '../../types';
import { useApp } from '../../store/AppContext';
import { GenreIcon } from '../common/GenreIcon';
import { booksCountLabel, cardsCountLabel } from '../../lib/labels';

interface GenreTileProps {
  genre: Genre;
  followed: boolean;
  onToggleFollow: () => void;
  cardCount: number;
  bookCount: number;
}

export function GenreTile({ genre, followed, onToggleFollow, cardCount, bookCount }: GenreTileProps) {
  const { language, t } = useApp();
  const name = language === 'he' ? genre.nameHe : genre.nameEn;
  const description = language === 'he' ? genre.descriptionHe : genre.descriptionEn;

  return (
    <div className="flex flex-col rounded-2xl border border-line/80 bg-surface p-4 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-card">
      <Link to={`/genre/${genre.slug}`} className="group flex items-start gap-3 rounded-xl outline-offset-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${genre.color}1f`, color: genre.color }}
          aria-hidden="true"
        >
          <GenreIcon icon={genre.icon} className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent">
            {name}
          </span>
          <span className="mt-1 block text-sm leading-snug text-muted line-clamp-2">{description}</span>
        </span>
      </Link>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-line/60 pt-3">
        <span className="text-xs text-muted">
          {cardsCountLabel(t, cardCount)} · {booksCountLabel(t, bookCount)}
        </span>
        <button
          type="button"
          onClick={onToggleFollow}
          aria-pressed={followed}
          aria-label={followed ? t('unfollowGenreAria', { genre: name }) : t('followGenreAria', { genre: name })}
          className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-3 text-xs font-semibold transition active:scale-95 ${
            followed
              ? 'border-transparent bg-accent-soft text-accent'
              : 'border-line bg-surface text-ink hover:bg-raised'
          }`}
        >
          {followed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
          {followed ? t('following') : t('follow')}
        </button>
      </div>
    </div>
  );
}
