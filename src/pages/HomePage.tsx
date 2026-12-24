import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Flame, RefreshCw, X } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { useFeed } from '../hooks/useFeed';
import { FeedStage } from '../components/feed/FeedStage';
import { ProgressRing } from '../components/common/ProgressRing';
import { getGenreBySlug } from '../content/genres';
import { computeStreak, toDateKey } from '../lib/dates';

type FeedMode = 'for-you' | 'following';

function EmptyFeed({
  followingEmpty,
  onFollowGenres,
}: {
  followingEmpty: boolean;
  onFollowGenres?: () => void;
}) {
  const { t } = useApp();
  return (
    <div className="flex h-full w-full max-w-[720px] flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-surface/70 px-6 py-10 text-center shadow-soft">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <BookOpen className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">
        {followingEmpty ? t('feedEmptyFollowingTitle') : t('feedEmptyTitle')}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {followingEmpty ? t('feedEmptyFollowingBody') : t('feedEmptyBody')}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        <Link to="/discover" className="btn-primary" onClick={onFollowGenres}>
          {followingEmpty ? t('followSomeGenres') : t('exploreDiscover')}
        </Link>
        <button type="button" className="btn-secondary" onClick={() => window.location.reload()}>
          {t('refreshFeed')}
        </button>
      </div>
    </div>
  );
}

interface HomeFeedViewProps {
  mode: FeedMode;
  genreId?: string;
  initialCardId?: string;
  followingEmpty: boolean;
}

function HomeFeedView({ mode, genreId, initialCardId, followingEmpty }: HomeFeedViewProps) {
  const feed = useFeed({
    mode: genreId ? 'for-you' : mode,
    genreId,
    initialCardId,
  });

  if (feed.cards.length === 0) {
    return <EmptyFeed followingEmpty={followingEmpty} />;
  }

  return <FeedStage feed={feed} />;
}

export function HomePage() {
  const { t, state, language, notify } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mode, setMode] = useState<FeedMode>('for-you');
  const [refreshTick, setRefreshTick] = useState(0);

  const cardParam = searchParams.get('card') ?? undefined;
  const genreSlug = searchParams.get('genre') ?? undefined;
  const genre = genreSlug ? getGenreBySlug(genreSlug) : undefined;
  const effectiveCardId = refreshTick === 0 ? cardParam : undefined;

  const today = toDateKey();
  const done = state.dailyActivity[today]?.completed ?? 0;
  const goal = state.dailyGoal;
  const streak = useMemo(() => computeStreak(state.dailyActivity), [state.dailyActivity]);
  const followingEmpty = state.followedGenreIds.length === 0;

  const genreName = genre ? (language === 'he' ? genre.nameHe : genre.nameEn) : '';
  const activeMode: FeedMode = genre ? 'for-you' : mode;
  const feedKey = `${language}|${activeMode}|${genre?.id ?? 'all'}|${effectiveCardId ?? ''}|${refreshTick}`;

  const changeMode = (nextMode: FeedMode) => {
    if (activeMode === nextMode) return;
    setMode(nextMode);
    if (searchParams.has('card')) {
      // Switching feed mode returns to the regular feed instead of re-pinning
      // the card that was opened from a link.
      const next = new URLSearchParams(searchParams);
      next.delete('card');
      setSearchParams(next, { replace: true });
    }
  };

  const handleRefresh = () => {
    if (effectiveCardId) {
      // When replaying a card link, refresh returns to the normal feed.
      const next = new URLSearchParams(searchParams);
      next.delete('card');
      setSearchParams(next, { replace: true });
    } else {
      setRefreshTick((n) => n + 1);
    }
    notify(t('feedRefreshed'));
  };

  return (
    <div className="feed-viewport paper-glow flex flex-col overflow-hidden bg-bg">
      <header className="shrink-0 px-3 pt-3 sm:px-5 md:px-8 md:pt-5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/progress"
            aria-label={t('viewProgress')}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/80 bg-surface py-1.5 pe-3.5 ps-2 shadow-soft transition hover:border-accent/40"
          >
            <span className="relative flex items-center justify-center">
              <ProgressRing value={done} max={goal} size={34} stroke={3.5} />
              <span className="absolute text-[9px] font-bold text-ink">{done}</span>
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold leading-tight text-ink">
                {t('todayProgress', { done, goal })}
              </span>
              <span className="flex items-center gap-1 text-[10px] leading-tight text-muted">
                {streak > 0 && <Flame className="h-3 w-3 text-gold" aria-hidden="true" />}
                {streak > 0 ? t('streakDays', { count: streak }) : t('streakEmpty')}
              </span>
            </span>
          </Link>

          <div className="hidden flex-1 justify-center md:flex">
            {!genre && (
              <div
                className="inline-flex rounded-full border border-line/80 bg-surface p-1 shadow-soft"
                role="group"
                aria-label={t('feedModeLabel')}
              >
                <button
                  type="button"
                  onClick={() => changeMode('for-you')}
                  aria-pressed={mode === 'for-you'}
                  className={`min-h-9 rounded-full px-4 text-xs font-semibold transition ${
                    mode === 'for-you'
                      ? 'bg-accent text-accent-ink shadow-soft'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t('forYou')}
                </button>
                <button
                  type="button"
                  onClick={() => changeMode('following')}
                  aria-pressed={mode === 'following'}
                  className={`min-h-9 rounded-full px-4 text-xs font-semibold transition ${
                    mode === 'following'
                      ? 'bg-accent text-accent-ink shadow-soft'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t('feedFollowing')}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            aria-label={t('refreshFeed')}
            title={t('refreshFeed')}
            className="icon-btn"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!genre && (
          <div className="mt-1.5 flex justify-center md:hidden">
            <div
              className="inline-flex rounded-full border border-line/80 bg-surface p-1 shadow-soft"
              role="group"
              aria-label={t('feedModeLabel')}
            >
              <button
                type="button"
                onClick={() => changeMode('for-you')}
                aria-pressed={mode === 'for-you'}
                className={`min-h-9 rounded-full px-4 text-xs font-semibold transition ${
                  mode === 'for-you'
                    ? 'bg-accent text-accent-ink shadow-soft'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t('forYou')}
              </button>
              <button
                type="button"
                onClick={() => changeMode('following')}
                aria-pressed={mode === 'following'}
                className={`min-h-9 rounded-full px-4 text-xs font-semibold transition ${
                  mode === 'following'
                    ? 'bg-accent text-accent-ink shadow-soft'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t('feedFollowing')}
              </button>
            </div>
          </div>
        )}

        {genre && (
          <div className="mt-2 flex items-center justify-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-line/80 bg-surface py-1 pe-1 ps-3 shadow-soft">
              <Link
                to={`/genre/${genre.slug}`}
                className="text-xs font-semibold text-ink hover:text-accent"
              >
                {t('genreFeed', { genre: genreName })}
              </Link>
              <Link
                to="/"
                aria-label={t('close')}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-raised hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className="mt-1 flex min-h-0 flex-1 items-stretch justify-center px-2 pb-2 sm:px-4 md:mt-2 md:px-16 md:pb-5 lg:px-20">
        <HomeFeedView
          key={feedKey}
          mode={activeMode}
          genreId={genre?.id}
          initialCardId={effectiveCardId}
          followingEmpty={followingEmpty}
        />
      </div>
    </div>
  );
}
