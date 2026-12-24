import type { CardType, Difficulty, Language, ReadingCard } from '../types';
import { BOOKS, bookAuthor, bookTitle } from './books';
import { CARD_SEEDS } from './cardSeeds';
import { GENRES } from './genres';
import { enCardCopy } from './readingCards.en';
import { heCardCopy } from './readingCards.he';

function buildCards(): ReadingCard[] {
  const cards: ReadingCard[] = [];
  const copies = { en: enCardCopy, he: heCardCopy } as const;

  for (const seed of CARD_SEEDS) {
    for (const language of ['en', 'he'] as const) {
      const copy = copies[language][seed.key];
      if (!copy) {
        if (import.meta.env.DEV) {
          console.warn(`[MindScroll] Missing ${language} copy for card "${seed.key}"`);
        }
        continue;
      }
      cards.push({
        ...seed,
        ...copy,
        id: `${language}-${seed.key}`,
        translationKey: seed.key,
        language,
      });
    }
  }
  return cards;
}

export const READING_CARDS: ReadingCard[] = buildCards();

export const CARDS_BY_ID: Record<string, ReadingCard> = Object.fromEntries(
  READING_CARDS.map((c) => [c.id, c]),
);

export const CARDS_BY_KEY: Record<string, ReadingCard> = Object.fromEntries(
  READING_CARDS.map((c) => [`${c.language}:${c.translationKey}`, c]),
);

export function getCard(id: string): ReadingCard | undefined {
  return CARDS_BY_ID[id];
}

export function getCardsByLanguage(language: Language): ReadingCard[] {
  return READING_CARDS.filter((c) => c.language === language);
}

export function getCardsForBook(bookId: string, language?: Language): ReadingCard[] {
  return READING_CARDS.filter(
    (c) => c.bookId === bookId && (!language || c.language === language),
  );
}

export function getCardsForGenre(genreId: string, language?: Language): ReadingCard[] {
  return READING_CARDS.filter(
    (c) => c.genreIds.includes(genreId) && (!language || c.language === language),
  );
}

export function getBooksForGenre(genreId: string) {
  return BOOKS.filter((b) => b.genreIds.includes(genreId));
}

export function getRelatedCards(card: ReadingCard, limit = 4): ReadingCard[] {
  const scored = READING_CARDS.filter(
    (c) => c.language === card.language && c.id !== card.id,
  ).map((c) => {
    let score = 0;
    if (card.bookId && c.bookId === card.bookId) score += 5;
    for (const g of c.genreIds) if (card.genreIds.includes(g)) score += 3;
    for (const t of c.tags) if (card.tags.includes(t)) score += 2;
    return { c, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.c.id.localeCompare(b.c.id))
    .slice(0, limit)
    .map((s) => s.c);
}

export function getRelatedBooks(bookId: string, limit = 4) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return [];
  return BOOKS.filter((b) => b.id !== bookId)
    .map((b) => {
      const shared = b.genreIds.filter((g) => book.genreIds.includes(g)).length;
      return { book: b, shared };
    })
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.book.titleEn.localeCompare(b.book.titleEn))
    .slice(0, limit)
    .map((x) => x.book);
}

/** Number of GENRES/BOOKS/CARD topics; helper for Discover and dashboard. */
export function getContentStats() {
  return {
    genres: GENRES.length,
    books: BOOKS.length,
    cards: READING_CARDS.length,
    topics: CARD_SEEDS.length,
  };
}

export interface SearchResult {
  books: ReturnType<typeof BOOKS.filter>;
  genres: typeof GENRES;
  cards: ReadingCard[];
}

export function searchContent(query: string, language: Language): SearchResult {
  const q = query.trim().toLowerCase();
  if (!q) return { books: [], genres: [], cards: [] };

  const books = BOOKS.filter((b) => {
    const author = language === 'he' && b.authorHe ? b.authorHe : b.authorEn;
    const genreNames = b.genreIds
      .map((id) => {
        const g = GENRES.find((x) => x.id === id);
        return g ? `${g.nameEn} ${g.nameHe}` : '';
      })
      .join(' ');
    return [b.titleEn, b.titleHe ?? '', b.authorEn, b.authorHe ?? '', b.descriptionEn, b.descriptionHe, author, genreNames]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const genres = GENRES.filter((g) =>
    [g.nameEn, g.nameHe, g.descriptionEn, g.descriptionHe].join(' ').toLowerCase().includes(q),
  );

  const cards = READING_CARDS.filter((c) => c.language === language).filter((c) => {
    const book = c.bookId ? BOOKS.find((b) => b.id === c.bookId) : undefined;
    const bookText = book ? `${bookTitle(book, language)} ${bookAuthor(book, language)} ${book.titleEn} ${book.authorEn}` : '';
    return [c.title, c.body, c.takeaway, c.tags.join(' '), bookText]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  return { books, genres, cards };
}

/** Development-time content integrity check. Never throws. */
export function validateContent(): string[] {
  const errors: string[] = [];
  const genreIds = new Set(GENRES.map((g) => g.id));
  const bookIds = new Set(BOOKS.map((b) => b.id));
  const seenIds = new Set<string>();
  const seenKeys = new Set<string>();

  for (const seed of CARD_SEEDS) {
    if (seenKeys.has(seed.key)) errors.push(`Duplicate card key: ${seed.key}`);
    seenKeys.add(seed.key);
    if (!enCardCopy[seed.key]) errors.push(`Missing English copy: ${seed.key}`);
    if (!heCardCopy[seed.key]) errors.push(`Missing Hebrew copy: ${seed.key}`);
    if (seed.bookId && !bookIds.has(seed.bookId)) {
      errors.push(`Card ${seed.key} references unknown book ${seed.bookId}`);
    }
    for (const g of seed.genreIds) {
      if (!genreIds.has(g)) errors.push(`Card ${seed.key} references unknown genre ${g}`);
    }
  }
  for (const book of BOOKS) {
    for (const g of book.genreIds) {
      if (!genreIds.has(g)) errors.push(`Book ${book.id} references unknown genre ${g}`);
    }
  }
  for (const card of READING_CARDS) {
    if (seenIds.has(card.id)) errors.push(`Duplicate card id: ${card.id}`);
    seenIds.add(card.id);
  }
  if (errors.length && import.meta.env.DEV) {
    console.warn('[MindScroll] Content validation issues:', errors);
  }
  return errors;
}

export const CARD_TYPES: CardType[] = [
  'book-insight',
  'public-domain-passage',
  'concept-explained',
  'historical-context',
  'quote-explanation',
  'think-about-it',
];

export const DIFFICULTIES: Difficulty[] = ['easy', 'standard', 'deep'];
