import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Compass,
  Flame,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { getCard } from '../content/cards';
import { getGenre } from '../content/genres';
import type { ReadingCard } from '../types';
import { useApp } from '../store/AppContext';
import {
  computeStreak,
  formatShortDate,
  formatWeekday,
  lastNDays,
  parseDateKey,
  toDateKey,
} from '../lib/dates';
import { ProgressRing } from '../components/common/ProgressRing';
import { GenreIcon } from '../components/common/GenreIcon';
import { CardListItem } from '../components/cards/CardListItem';
import { cardsCountLabel } from '../lib/labels';

export function ProgressPage() {
  const { t, language, state } = useApp();

  const todayKey = toDateKey();
  const done = state.dailyActivity[todayKey]?.completed ?? 0;
  const goal = state.dailyGoal;
  const remaining = Math.max(0, goal - done);
  const pct = Math.min(100, Math.round((done / Math.max(1, goal)) * 100));
  const reached = done >= goal;

  const streak = useMemo(() => computeStreak(state.dailyActivity), [state.dailyActivity]);
  const totalLearned = state.completedCardIds.length;

  const week = useMemo(() => {
    const keys = lastNDays(7);
    return keys.map((key) => ({
      key,
      date: parseDateKey(key),
      count: state.dailyActivity[key]?.completed ?? 0,
      isToday: key === todayKey,
    }));
  }, [state.dailyActivity, todayKey]);

  const weekMax = Math.max(goal, ...week.map((d) => d.count), 1);
  const weekTotal = week.reduce((sum, d) => sum + d.count, 0);

  const followedGenres = useMemo(
    () =>
      state.followedGenreIds
        .map((id) => getGenre(id))
        .filter((g): g is NonNullable<typeof g> => Boolean(g)),
    [state.followedGenreIds],
  );

  const completedCards = useMemo(
    () =>
      state.completedCardIds
        .map((id) => getCard(id))
        .filter((c): c is ReadingCard => Boolean(c)),
    [state.completedCardIds],
  );

  const recentlySaved = useMemo(
    () =>
      state.savedCardIds
        .slice(-4)
        .reverse()
        .map((id) => getCard(id))
        .filter((c): c is ReadingCard => Boolean(c)),
    [state.savedCardIds],
  );

  return (
    <div className="page-shell">
      <header className="max-w-2xl">
        <h1 className="page-title flex items-center gap-2.5">
          <TrendingUp className="h-7 w-7 text-accent" aria-hidden="true" />
          {t('progressTitle')}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-muted">{t('progressSubtitle')}</p>
      </header>

      {/* Today */}
      <section
        aria-labelledby="today-heading"
        className="mt-6 overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-card"
      >
        <div className="paper-glow p-5 sm:p-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                <ProgressRing value={done} max={goal} size={128} stroke={9} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-3xl font-black leading-none text-ink">{done}</span>
                  <span dir="ltr" className="mt-1 text-xs font-medium text-muted">/ {goal}</span>
                </div>
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('todayHeading')}
                </p>
                <h2 id="today-heading" className="mt-1 font-display text-2xl font-bold leading-tight text-ink">
                  {t('todayProgress', { done, goal })}
                </h2>
                <p
                  className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    reached ? 'bg-accent-soft text-accent' : 'bg-raised text-muted'
                  }`}
                >
                  {reached && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  {reached ? t('goalReached') : t('remainingToGoal', { count: remaining })}
                </p>
                <p className="mt-2 text-xs text-muted">{pct}%</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link to="/" className="btn-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {t('navHome')}
              </Link>
              <Link to="/discover" className="btn-secondary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                {t('discoverTitle')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stat cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-line/80 bg-surface p-4 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <Target className="h-4 w-4 text-accent" aria-hidden="true" />
            {t('dailyGoalLabel')}
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">
            {t('goalCards', { count: goal })}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {t('goalMinutes', { count: Math.max(5, Math.round(goal * 1.2)) })}
          </p>
        </div>

        <div className="rounded-2xl border border-line/80 bg-surface p-4 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <Flame className="h-4 w-4 text-gold" aria-hidden="true" />
            {t('currentStreak')}
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">
            {streak > 0 ? t('streakDays', { count: streak }) : t('streakEmpty')}
          </p>
        </div>

        <div className="rounded-2xl border border-line/80 bg-surface p-4 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
            {t('totalLearned')}
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">{totalLearned}</p>
          <p className="mt-0.5 text-xs text-muted">{cardsCountLabel(t, totalLearned)}</p>
        </div>
      </div>

      {/* Last 7 days */}
      <section aria-labelledby="week-heading" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="week-heading" className="section-title">
            {t('lastSevenDays')}
          </h2>
          <p className="text-xs font-medium text-muted">{weekTotal === 1 ? t('weeklyTotalOne') : t('weeklyTotal', { count: weekTotal })}</p>
        </div>

        <div className="mt-6 flex h-44 items-end gap-2 sm:gap-4" role="list">
          {week.map((day) => {
            const heightPct = day.count > 0 ? Math.max(10, Math.round((day.count / weekMax) * 100)) : 4;
            return (
              <div key={day.key} role="listitem" className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                <span className={`text-[11px] font-bold tabular-nums ${day.isToday ? 'text-accent' : 'text-ink/75'}`}>
                  {day.count}
                </span>
                <div
                  role="img"
                  aria-label={t('dayCompletedAria', {
                    date: formatShortDate(day.date, language),
                    count: day.count,
                  })}
                  title={`${formatShortDate(day.date, language)}: ${day.count}`}
                  className={`w-full max-w-[42px] rounded-t-lg transition-all duration-500 ${
                    day.isToday
                      ? 'bg-accent'
                      : day.count > 0
                        ? 'bg-accent/45'
                        : 'bg-line'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
                <span
                  className={`text-[10px] font-medium sm:text-[11px] ${
                    day.isToday ? 'font-bold text-accent' : 'text-muted'
                  }`}
                >
                  {formatWeekday(day.key, language)}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Favourite genres */}
        <section aria-labelledby="favorite-heading" className="rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
          <h2 id="favorite-heading" className="section-title">
            {t('favoriteGenres')}
          </h2>
          <p className="mt-1 text-xs text-muted">{t('favoriteGenresNote')}</p>

          {followedGenres.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line bg-raised/60 p-5 text-center">
              <p className="text-sm leading-relaxed text-muted">{t('noFavoriteGenres')}</p>
              <Link to="/discover" className="btn-secondary mt-4">
                {t('exploreDiscover')}
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-2">
              {followedGenres.map((genre) => {
                const learnedInGenre = completedCards.filter((c) => c.genreIds.includes(genre.id)).length;
                const name = language === 'he' ? genre.nameHe : genre.nameEn;
                return (
                  <li key={genre.id}>
                    <Link
                      to={`/genre/${genre.slug}`}
                      className="flex items-center gap-3 rounded-2xl border border-line/70 bg-raised/50 p-3 transition hover:border-accent/40 hover:bg-surface"
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${genre.color}1f`, color: genre.color }}
                        aria-hidden="true"
                      >
                        <GenreIcon icon={genre.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-ink">{name}</span>
                        <span className="text-xs text-muted">
                          {cardsCountLabel(t, learnedInGenre)}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Recently saved */}
        <section aria-labelledby="saved-heading" className="rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 id="saved-heading" className="section-title flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-accent" aria-hidden="true" />
              {t('recentlySaved')}
            </h2>
            <Link to="/library?tab=saved-cards" className="btn-ghost min-h-9 px-3 text-xs">
              {t('viewAll')}
            </Link>
          </div>

          {recentlySaved.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line bg-raised/60 p-5 text-center text-sm text-muted">
              {t('noRecentlySaved')}
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {recentlySaved.map((card) => (
                <CardListItem key={card.id} card={card} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
