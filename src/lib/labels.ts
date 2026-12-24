import type { TranslateFn } from './i18n';

/** Count labels with correct singular forms. */
export function cardsCountLabel(t: TranslateFn, count: number): string {
  return count === 1 ? t('cardCountOne') : t('cardsCount', { count });
}

export function booksCountLabel(t: TranslateFn, count: number): string {
  return count === 1 ? t('bookCountOne') : t('booksCount', { count });
}
