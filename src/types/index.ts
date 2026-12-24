export type Language = 'en' | 'he';
export type ThemePreference = 'light' | 'dark' | 'system';
export type Difficulty = 'easy' | 'standard' | 'deep';

export type CardType =
  | 'book-insight'
  | 'public-domain-passage'
  | 'concept-explained'
  | 'historical-context'
  | 'quote-explanation'
  | 'think-about-it';

export type GenreIconKey =
  | 'crown'
  | 'brain'
  | 'target'
  | 'scale'
  | 'landmark'
  | 'globe'
  | 'trending-up'
  | 'users'
  | 'atom'
  | 'book-open'
  | 'flag'
  | 'sprout';

export interface Genre {
  id: string;
  slug: string;
  nameEn: string;
  nameHe: string;
  descriptionEn: string;
  descriptionHe: string;
  icon: GenreIconKey;
  color: string;
}

export interface Book {
  id: string;
  titleEn: string;
  titleHe?: string;
  authorEn: string;
  authorHe?: string;
  descriptionEn: string;
  descriptionHe: string;
  whyItMattersEn: string;
  whyItMattersHe: string;
  genreIds: string[];
  publicationYear?: number;
  isPublicDomain: boolean;
  coverKey: string;
  themesEn: string[];
  themesHe: string[];
}

export interface Quiz {
  question: string;
  options: string[];
  correctIndex: number;
}

/** Localized copy for one card in one language. */
export interface CardCopy {
  title: string;
  body: string;
  deepDive?: string;
  takeaway: string;
  reflectionQuestion?: string;
  quiz?: Quiz;
  source: string;
}

/** Language-independent card metadata. */
export interface CardSeed {
  key: string;
  type: CardType;
  bookId?: string;
  genreIds: string[];
  difficulty: Difficulty;
  estimatedMinutes: number;
  tags: string[];
}

export interface ReadingCard extends CardSeed, CardCopy {
  id: string;
  translationKey: string;
  language: Language;
}

export interface HistoryEntry {
  cardId: string;
  viewedAt: string;
}

export interface DayActivity {
  completed: number;
  cardIds: string[];
}

export type CardFeedback = 'more' | 'less';

export interface AppState {
  version: number;
  onboarded: boolean;
  language: Language;
  theme: ThemePreference;
  followedGenreIds: string[];
  dailyGoal: number;
  difficulty: Difficulty;
  savedCardIds: string[];
  savedBookIds: string[];
  completedCardIds: string[];
  likedTags: string[];
  dislikedTags: string[];
  cardFeedback: Record<string, CardFeedback>;
  history: HistoryEntry[];
  dailyActivity: Record<string, DayActivity>;
}

export interface FeedOptions {
  mode: 'for-you' | 'following';
  genreId?: string;
}
