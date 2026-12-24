import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import type { Book } from '../../types';
import { bookAuthor, bookTitle } from '../../content/books';
import { useApp } from '../../store/AppContext';
import { BookCover } from './BookCover';

interface BookCardProps {
  book: Book;
  onToggleSave?: () => void;
  isSaved?: boolean;
  className?: string;
}

export function BookCard({ book, onToggleSave, isSaved = false, className = '' }: BookCardProps) {
  const { language, t } = useApp();
  const title = bookTitle(book, language);
  const author = bookAuthor(book, language);

  return (
    <div className={`group relative flex h-full flex-col ${className}`}>
      {onToggleSave && (
        <button
          type="button"
          onClick={onToggleSave}
          aria-label={isSaved ? t('bookSaved') : t('saveBook')}
          aria-pressed={isSaved}
          className="absolute end-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/55 active:scale-95"
        >
          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      )}
      <Link
        to={`/book/${book.id}`}
        className="flex h-full flex-col rounded-2xl outline-offset-4"
      >
        <div className="transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lift rounded-xl">
          <BookCover book={book} language={language} size="md" />
        </div>
        <div className="mt-2.5 px-0.5">
          <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
            {title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted">{author}</p>
        </div>
      </Link>
    </div>
  );
}
