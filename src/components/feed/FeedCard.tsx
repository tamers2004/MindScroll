import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  ThumbsDown,
  ThumbsUp,
  X,
  BookMarked,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import type { ReadingCard } from '../../types';
import { getBook, bookAuthor, bookTitle } from '../../content/books';
import { getGenre } from '../../content/genres';
import { useApp } from '../../store/AppContext';
import { contentLanguageName, directionFor } from '../../lib/i18n';
import { GenreIcon } from '../common/GenreIcon';

function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((paragraph, i) => (
          <p key={i} className={className}>
            {paragraph}
          </p>
        ))}
    </>
  );
}

interface QuizBlockProps {
  card: ReadingCard;
}

function QuizBlock({ card }: QuizBlockProps) {
  const { t } = useApp();
  const [selected, setSelected] = useState<number | null>(null);
  const quiz = card.quiz;
  if (!quiz) return null;
  const isCorrect = selected === quiz.correctIndex;

  return (
    <section className="mt-4 rounded-2xl border border-line bg-raised p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <HelpCircle className="h-4 w-4" aria-hidden="true" />
        {t('quickCheck')}
      </div>
      <p className="mt-2.5 font-medium leading-relaxed text-ink">{quiz.question}</p>
      <div className="mt-3 space-y-2" role="group" aria-label={t('quickCheck')}>
        {quiz.options.map((option, i) => {
          const chosen = selected === i;
          const stateClass = chosen
            ? i === quiz.correctIndex
              ? 'border-accent bg-accent-soft text-ink'
              : 'border-danger/60 bg-danger/5 text-ink'
            : 'border-line bg-surface text-ink hover:border-accent/50 hover:bg-accent-soft/40';
          return (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-start text-sm leading-snug transition ${stateClass}`}
            >
              <span>{option}</span>
              {chosen && (
                <span className="shrink-0" aria-hidden="true">
                  {i === quiz.correctIndex ? (
                    <Check className="h-4 w-4 text-accent" />
                  ) : (
                    <X className="h-4 w-4 text-danger" />
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <p
          role="status"
          className={`mt-3 text-sm font-semibold ${isCorrect ? 'text-accent' : 'text-danger'}`}
        >
          {isCorrect ? t('quizCorrect') : t('quizWrong')}
        </p>
      )}
    </section>
  );
}

export interface FeedCardNav {
  index: number;
  total: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

interface FeedCardProps {
  card: ReadingCard;
  onRequestNext: () => void;
  nav?: FeedCardNav;
}

export function FeedCard({ card, onRequestNext, nav }: FeedCardProps) {
  const {
    t,
    language,
    dir: uiDir,
    state,
    toggleSavedCard,
    markLearned,
    setCardFeedback,
    notify,
  } = useApp();
  const [expanded, setExpanded] = useState(false);
  const titleId = useId();
  const deepDiveId = useId();

  const book = card.bookId ? getBook(card.bookId) : undefined;
  const primaryGenre = getGenre(card.genreIds[0]);
  const cardDir = directionFor(card.language);
  const genreName = primaryGenre
    ? language === 'he'
      ? primaryGenre.nameHe
      : primaryGenre.nameEn
    : '';
  const genreColor = primaryGenre?.color ?? '#0F766E';

  const isSaved = state.savedCardIds.includes(card.id);
  const isLearned = state.completedCardIds.includes(card.id);
  const feedback = state.cardFeedback[card.translationKey];

  const handleSave = () => {
    toggleSavedCard(card.id);
    notify(isSaved ? t('removedSaveToast') : t('savedToast'));
  };

  const handleLearned = () => {
    if (isLearned) {
      notify(t('alreadyLearnedToast'));
      return;
    }
    markLearned(card.id);
    notify(t('learnedToast'));
  };

  const handleMore = () => {
    setCardFeedback(card, 'more');
    notify(t('moreToast'));
  };

  const handleLess = () => {
    setCardFeedback(card, 'less');
    notify(t('lessToast'));
    onRequestNext();
  };

  return (
    <article
      dir={cardDir}
      lang={card.language}
      aria-labelledby={titleId}
      className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-card"
    >
      {/* Editorial accent strip + soft genre glow */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1"
        style={{ background: `linear-gradient(90deg, ${genreColor}, ${genreColor}00)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-[0.16]"
        style={{
          background: `radial-gradient(ellipse at 18% 0%, ${genreColor}, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      <header className="relative shrink-0 px-5 pb-3 pe-16 pt-5 sm:px-8 sm:pb-4 sm:pe-20 sm:pt-6 md:px-10 md:pe-24">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
          {primaryGenre && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
              style={{ backgroundColor: `${genreColor}1f`, color: genreColor }}
            >
              <GenreIcon icon={primaryGenre.icon} className="h-3.5 w-3.5" />
              {genreName}
            </span>
          )}
          <span className="rounded-full border border-line/80 bg-raised px-2.5 py-1 text-muted">
            {t(`type_${card.type}`)}
          </span>
          {card.language !== language && (
            <span
              className="rounded-full bg-gold/10 px-2.5 py-1 text-gold"
              title={t('cardLanguage')}
            >
              {contentLanguageName(card.language)}
            </span>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          {book && (
            <Link
              to={`/book/${book.id}`}
              className="inline-flex items-center gap-1.5 rounded font-medium text-ink/80 underline-offset-4 transition hover:text-accent hover:underline"
            >
              <BookMarked className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {bookTitle(book, card.language)} · {bookAuthor(book, card.language)}
            </Link>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t('minutesShort', { n: card.estimatedMinutes })}
          </span>
          <span>· {t(`difficulty_${card.difficulty}`)}</span>
        </div>

        <h2
          id={titleId}
          className="mt-2.5 font-display text-[1.65rem] font-bold leading-[1.15] tracking-tight text-ink text-balance sm:text-[2.05rem] md:text-[2.35rem]"
        >
          {card.title}
        </h2>
      </header>

      {/* Scrollable reading area — padded on the inline-end so the action rail never covers text */}
      <div
        data-feed-scroll
        style={{ touchAction: 'pan-y pinch-zoom' }}
        className="feed-scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pe-16 sm:px-8 sm:pe-20 md:px-10 md:pe-24"
      >
        <div className="space-y-3.5 text-[1.02rem] leading-[1.8] text-ink/90 sm:text-[1.1rem] text-pretty">
          <Paragraphs text={card.body} />
        </div>

        {card.deepDive && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={deepDiveId}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-raised px-4 py-2 text-xs font-semibold text-ink transition hover:border-accent/50 hover:bg-accent-soft active:scale-[0.98]"
            >
              {expanded ? t('showLess') : t('continueReading')}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {expanded && (
              <div
                id={deepDiveId}
                className="mt-3.5 animate-rise-in space-y-3.5 border-s-2 border-accent/40 ps-4 text-[0.98rem] leading-[1.8] text-ink/85"
              >
                <Paragraphs text={card.deepDive} />
              </div>
            )}
          </div>
        )}

        <section className="mt-5 rounded-2xl border border-accent/20 bg-accent-soft/70 p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t('keyTakeaway')}
          </div>
          <p className="mt-1.5 font-medium leading-relaxed text-ink">{card.takeaway}</p>
        </section>

        {card.reflectionQuestion && (
          <section className="mt-3 rounded-2xl border border-line bg-raised p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t('pauseAndReflect')}
            </div>
            <p className="mt-1.5 leading-relaxed text-ink/90">{card.reflectionQuestion}</p>
          </section>
        )}

        {card.quiz && <QuizBlock card={card} />}

        <p className="mt-5 pb-1 text-[11px] leading-relaxed text-muted/90">
          <span className="font-semibold">{t('sourceLabel')}: </span>
          {card.source}
        </p>
      </div>

      {/* Action rail — TikTok-style side actions with text labels + aria states */}
      <aside
        className="absolute end-2 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-2 sm:end-3.5 sm:gap-2.5"
        aria-label={t('readingCard')}
      >
        <button
          type="button"
          onClick={handleSave}
          aria-pressed={isSaved}
          aria-label={isSaved ? t('unsaveCardAria') : t('saveCardAria')}
          className="flex w-[52px] flex-col items-center gap-1"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-soft transition active:scale-90 ${
              isSaved
                ? 'border-transparent bg-accent text-accent-ink'
                : 'border-line bg-surface/95 text-ink hover:border-accent/50 hover:text-accent'
            }`}
          >
            <Bookmark className="h-[19px] w-[19px]" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          </span>
          <span className={`text-[10px] font-medium leading-tight ${isSaved ? 'text-accent' : 'text-muted'}`}>
            {isSaved ? t('saved') : t('save')}
          </span>
        </button>

        <button
          type="button"
          onClick={handleLearned}
          aria-pressed={isLearned}
          aria-label={t('markLearned')}
          className="flex w-[52px] flex-col items-center gap-1"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-soft transition active:scale-90 ${
              isLearned
                ? 'border-transparent bg-accent text-accent-ink'
                : 'border-line bg-surface/95 text-ink hover:border-accent/50 hover:text-accent'
            }`}
          >
            <CheckCircle2 className="h-[19px] w-[19px]" aria-hidden="true" />
          </span>
          <span className={`text-[10px] font-medium leading-tight text-center ${isLearned ? 'text-accent' : 'text-muted'}`}>
            {isLearned ? t('learned') : t('markLearned')}
          </span>
        </button>

        <button
          type="button"
          onClick={handleMore}
          aria-pressed={feedback === 'more'}
          aria-label={t('moreLikeThis')}
          className="flex w-[52px] flex-col items-center gap-1"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-soft transition active:scale-90 ${
              feedback === 'more'
                ? 'border-transparent bg-accent-soft text-accent'
                : 'border-line bg-surface/95 text-ink hover:border-accent/50 hover:text-accent'
            }`}
          >
            <ThumbsUp className="h-[18px] w-[18px]" fill={feedback === 'more' ? 'currentColor' : 'none'} aria-hidden="true" />
          </span>
          <span className={`text-center text-[10px] font-medium leading-tight ${feedback === 'more' ? 'text-accent' : 'text-muted'}`}>
            {t('moreLikeThis')}
          </span>
        </button>

        <button
          type="button"
          onClick={handleLess}
          aria-label={t('lessLikeThis')}
          className="flex w-[52px] flex-col items-center gap-1"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/95 text-ink shadow-soft transition hover:border-accent/50 hover:text-accent active:scale-90">
            <ThumbsDown className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="text-center text-[10px] font-medium leading-tight text-muted">
            {t('lessLikeThis')}
          </span>
        </button>
      </aside>

      <footer
        dir={uiDir}
        lang={language}
        className="flex shrink-0 items-center justify-between gap-3 border-t border-line/60 px-5 py-2.5 pe-16 text-[11px] text-muted sm:px-8 sm:pe-20 md:px-10 md:pe-24"
      >
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <span className="inline-block h-1 w-4 shrink-0 rounded-full bg-accent/50" aria-hidden="true" />
          <span className="truncate">{t('feedHintSwipe')}</span>
          <span className="hidden truncate sm:inline">· {t('feedHintKeys')}</span>
        </span>

        {/* Desktop previous/next controls */}
        {nav && (
          <div className="hidden shrink-0 items-center gap-1.5 md:flex" data-no-swipe>
            <button
              type="button"
              onClick={nav.onPrev}
              disabled={!nav.hasPrev}
              aria-label={t('prevCard')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent/50 hover:bg-raised active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              {uiDir === 'rtl' ? (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <span
              dir="ltr"
              className="min-w-[3rem] text-center text-[11px] font-semibold tabular-nums text-muted"
            >
              {nav.index + 1} / {nav.total}
            </span>
            <button
              type="button"
              onClick={nav.onNext}
              disabled={!nav.hasNext}
              aria-label={t('nextCard')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent/50 hover:bg-raised active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              {uiDir === 'rtl' ? (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </footer>
    </article>
  );
}
