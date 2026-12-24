import type { CSSProperties } from 'react';
import type { Book, Language } from '../../types';
import { bookAuthor, bookTitle } from '../../content/books';

interface Palette {
  from: string;
  to: string;
  ink: string;
}

const PALETTES: Record<string, Palette> = {
  crimson: { from: '#7f1d1d', to: '#2f0808', ink: '#fde8e4' },
  slate: { from: '#334155', to: '#0f172a', ink: '#e2e8f0' },
  olive: { from: '#4d5b24', to: '#1f260e', ink: '#eef2d8' },
  sand: { from: '#d6b98c', to: '#8b6c42', ink: '#2a2014' },
  jade: { from: '#0f766e', to: '#04332f', ink: '#d7fbf5' },
  indigo: { from: '#4338ca', to: '#1e1b4b', ink: '#e4e2ff' },
  plum: { from: '#7e22ce', to: '#3b0764', ink: '#f3e8ff' },
  forest: { from: '#166534', to: '#052e16', ink: '#dcfce7' },
  ocean: { from: '#0369a1', to: '#082f49', ink: '#e0f2fe' },
  clay: { from: '#c2410c', to: '#6b250c', ink: '#ffedd5' },
  rose: { from: '#be123c', to: '#4c0519', ink: '#ffe4e6' },
  ink: { from: '#27272a', to: '#09090b', ink: '#f4f4f5' },
  aegean: { from: '#1e40af', to: '#172554', ink: '#dbeafe' },
  brass: { from: '#a16207', to: '#3b1c05', ink: '#fef3c7' },
  terracotta: { from: '#b45309', to: '#6b2f0b', ink: '#ffedd5' },
  sumi: { from: '#3f3f46', to: '#141416', ink: '#f4f4f5' },
  sunrise: { from: '#d97706', to: '#7c2d12', ink: '#fff7ed' },
  mint: { from: '#0d9488', to: '#134e4a', ink: '#ccfbf1' },
  storm: { from: '#475569', to: '#1e293b', ink: '#e2e8f0' },
  fern: { from: '#15803d', to: '#14532d', ink: '#dcfce7' },
  bronze: { from: '#92400e', to: '#3b1503', ink: '#ffedd5' },
  bamboo: { from: '#4d7c0f', to: '#2f440c', ink: '#ecfccb' },
  violet: { from: '#6d28d9', to: '#2e1065', ink: '#ede9fe' },
  parchment: { from: '#e7d8b8', to: '#a98f66', ink: '#2b2113' },
};

const FALLBACK: Palette = { from: '#0f766e', to: '#083344', ink: '#ecfeff' };

function initialsFor(title: string): string {
  const words = title
    .replace(/[^\p{L}\p{N}\s:]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['the', 'a', 'an', 'of', 'on', 'and', 'to', 'in'].includes(w.toLowerCase()));
  const picked = words.slice(0, 2).map((w) => Array.from(w)[0] ?? '');
  return picked.join('').toUpperCase() || 'M';
}

interface BookCoverProps {
  book: Book;
  language: Language;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

/** Designed CSS cover placeholder — no copyrighted cover art is bundled. */
export function BookCover({ book, language, size = 'md', className = '' }: BookCoverProps) {
  const palette = PALETTES[book.coverKey] ?? FALLBACK;
  const title = bookTitle(book, language);
  const author = bookAuthor(book, language);
  const initials = initialsFor(title);
  const style: CSSProperties = {
    backgroundImage: `linear-gradient(145deg, ${palette.from} 0%, ${palette.to} 100%)`,
    color: palette.ink,
  };

  const sizeClass = {
    xs: 'h-12 w-9 rounded-md text-[11px]',
    sm: 'h-20 w-14 rounded-lg p-1.5 text-[10px]',
    md: 'aspect-[3/4] w-full rounded-xl p-3',
    lg: 'aspect-[3/4] w-full rounded-2xl p-5',
  }[size];

  const showText = size !== 'xs' && size !== 'sm';
  const titleClass =
    size === 'lg'
      ? 'font-display text-2xl font-bold leading-[1.12] tracking-tight'
      : 'font-display text-[15px] font-bold leading-[1.15] tracking-tight sm:text-base';
  const authorClass =
    size === 'lg'
      ? 'text-[11px] font-medium uppercase tracking-[0.16em] opacity-80'
      : 'text-[9px] font-medium uppercase tracking-[0.12em] opacity-75';

  return (
    <div
      className={`relative shrink-0 select-none overflow-hidden shadow-soft ring-1 ring-black/10 ${sizeClass} ${className}`}
      style={style}
      role="img"
      aria-label={`${title} — ${author}`}
    >
      {/* Decorative geometry */}
      <span className="pointer-events-none absolute -end-6 -top-6 h-24 w-24 rounded-full border border-current opacity-20" aria-hidden="true" />
      <span className="pointer-events-none absolute -end-2 -top-2 h-16 w-16 rounded-full border border-current opacity-15" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-8 -start-8 h-28 w-28 rounded-full bg-current opacity-[0.06]" aria-hidden="true" />
      <span
        className="pointer-events-none absolute inset-y-0 start-1.5 w-px bg-current opacity-20"
        aria-hidden="true"
      />

      {showText ? (
        <div className="relative flex h-full flex-col justify-between ps-2.5">
          <span className="text-[8px] font-semibold uppercase tracking-[0.2em] opacity-65">
            {initials}
          </span>
          <div>
            <div className={titleClass}>{title}</div>
            <div className={`mt-2 ${authorClass}`}>{author}</div>
          </div>
        </div>
      ) : (
        <span className="relative flex h-full w-full items-center justify-center font-display text-[13px] font-bold tracking-tight">
          {initials}
        </span>
      )}
    </div>
  );
}
