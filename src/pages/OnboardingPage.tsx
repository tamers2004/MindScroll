import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Gauge,
  Globe2,
  HeartHandshake,
  Languages,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Difficulty, Language } from '../types';
import { GENRES } from '../content/genres';
import { getCardsForGenre } from '../content/cards';
import { useApp } from '../store/AppContext';
import { GenreIcon } from '../components/common/GenreIcon';
import { Logo } from '../components/layout/Logo';
import { directionFor } from '../lib/i18n';
import { DAILY_GOAL_OPTIONS } from '../lib/storage';
import { cardsCountLabel } from '../lib/labels';

const TOTAL_STEPS = 5;

const DIFFICULTY_META: Record<
  Difficulty,
  { descKey: 'difficultyEasyDesc' | 'difficultyStandardDesc' | 'difficultyDeepDesc'; minutes: string }
> = {
  easy: { descKey: 'difficultyEasyDesc', minutes: '1–2' },
  standard: { descKey: 'difficultyStandardDesc', minutes: '2–3' },
  deep: { descKey: 'difficultyDeepDesc', minutes: '4+' },
};

export function OnboardingPage() {
  const { t, state, language, setLanguage, completeOnboarding } = useApp();
  const navigate = useNavigate();
  const dir = directionFor(language);

  const [step, setStep] = useState(0);
  const [chosenLanguage, setChosenLanguage] = useState<Language>(state.language);
  const [followed, setFollowed] = useState<string[]>(() =>
    state.followedGenreIds.length > 0 ? [...state.followedGenreIds] : [],
  );
  const [goal, setGoal] = useState<number>(() =>
    (DAILY_GOAL_OPTIONS as readonly number[]).includes(state.dailyGoal) ? state.dailyGoal : 10,
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(state.difficulty);
  const [interestError, setInterestError] = useState(false);

  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const bullets = useMemo(
    () => [t('welcomeBullet1'), t('welcomeBullet2'), t('welcomeBullet3')],
    [t],
  );

  if (state.onboarded) {
    return <Navigate to="/" replace />;
  }

  const selectLanguage = (next: Language) => {
    setChosenLanguage(next);
    // Live preview: the whole onboarding experience switches direction at once.
    if (next !== language) setLanguage(next);
  };

  const toggleGenre = (genreId: string) => {
    setInterestError(false);
    setFollowed((prev) =>
      prev.includes(genreId) ? prev.filter((id) => id !== genreId) : [...prev, genreId],
    );
  };

  const canContinue = step === 2 ? followed.length >= 3 : true;

  const goBack = () => {
    if (step === 0) return;
    setStep((s) => Math.max(0, s - 1));
  };

  const goNext = () => {
    if (step === 2 && followed.length < 3) {
      setInterestError(true);
      return;
    }
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
      return;
    }
    completeOnboarding({
      language: chosenLanguage,
      followedGenreIds: followed.slice(0, GENRES.length),
      dailyGoal: goal,
      difficulty,
    });
    navigate('/', { replace: true });
  };

  return (
    <div className="paper-glow relative flex min-h-dvh flex-col bg-bg">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-8 pt-5 sm:px-6 sm:pb-12 sm:pt-8">
        <header className="flex items-center justify-between gap-3">
          <Logo />
          <span className="text-xs font-medium text-muted">
            {t('onboardingStep', { current: step + 1, total: TOTAL_STEPS })}
          </span>
        </header>

        {/* Progress dots */}
        <div
          className="mt-5 flex items-center gap-1.5"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step + 1}
          aria-label={t('onboardingStep', { current: step + 1, total: TOTAL_STEPS })}
        >
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                i <= step ? 'bg-accent' : 'bg-line'
              }`}
            />
          ))}
        </div>

        <main className="flex flex-1 flex-col justify-center py-7 sm:py-10">
          {step === 0 && (
            <section className="animate-rise-in">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-ink shadow-card">
                <ScrollText className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-soft">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {t('appName')}
              </p>
              <h1 className="mt-4 font-display text-4xl font-black leading-[1.1] tracking-tight text-ink sm:text-5xl">
                {t('welcomeTitle')}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {t('welcomeBody')}
              </p>

              <ul className="mt-7 space-y-3">
                {bullets.map((text, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-2xl border border-line/80 bg-surface p-3.5 shadow-soft">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-ink">{text}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-accent/20 bg-accent-soft/60 p-4 text-sm leading-relaxed text-ink">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {t('welcomePrivacy')}
              </p>
            </section>
          )}

          {step === 1 && (
            <section className="animate-rise-in">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Languages className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {t('chooseLanguageTitle')}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{t('chooseLanguageBody')}</p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2" role="group" aria-label={t('languageLabel')}>
                <button
                  type="button"
                  onClick={() => selectLanguage('en')}
                  aria-pressed={chosenLanguage === 'en'}
                  className={`flex items-center gap-4 rounded-3xl border p-5 text-start transition active:scale-[0.99] ${
                    chosenLanguage === 'en'
                      ? 'border-accent bg-accent-soft/70 shadow-card'
                      : 'border-line bg-surface hover:border-accent/40 hover:bg-raised'
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface font-display text-xl font-black text-ink shadow-soft">
                    Aa
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-bold text-ink" lang="en" dir="ltr">
                      English
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">Left to right</span>
                  </span>
                  {chosenLanguage === 'en' && <Check className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />}
                </button>

                <button
                  type="button"
                  onClick={() => selectLanguage('he')}
                  aria-pressed={chosenLanguage === 'he'}
                  className={`flex items-center gap-4 rounded-3xl border p-5 text-start transition active:scale-[0.99] ${
                    chosenLanguage === 'he'
                      ? 'border-accent bg-accent-soft/70 shadow-card'
                      : 'border-line bg-surface hover:border-accent/40 hover:bg-raised'
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface font-display text-xl font-black text-ink shadow-soft" lang="he" dir="rtl">
                    אא
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-bold text-ink" lang="he" dir="rtl">
                      עברית
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">מימין לשמאל</span>
                  </span>
                  {chosenLanguage === 'he' && <Check className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />}
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                {t('onboardingEditLater')}
              </p>
            </section>
          )}

          {step === 2 && (
            <section className="animate-rise-in">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {t('interestsTitle')}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{t('interestsBody')}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    followed.length >= 3
                      ? 'bg-accent-soft text-accent'
                      : 'bg-raised text-muted'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {followed.length} / 3
                </span>
                {interestError && (
                  <span role="alert" className="text-xs font-semibold text-danger">
                    {t('interestsError')}
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="group" aria-label={t('interestsTitle')}>
                {GENRES.map((genre) => {
                  const active = followed.includes(genre.id);
                  const name = language === 'he' ? genre.nameHe : genre.nameEn;
                  const count = getCardsForGenre(genre.id, language).length;
                  return (
                    <button
                      key={genre.id}
                      type="button"
                      onClick={() => toggleGenre(genre.id)}
                      aria-pressed={active}
                      className={`relative flex min-h-[92px] flex-col items-start gap-2 rounded-2xl border p-3.5 text-start transition active:scale-[0.98] ${
                        active
                          ? 'border-accent bg-accent-soft/70 shadow-soft'
                          : 'border-line bg-surface hover:border-accent/40 hover:bg-raised'
                      }`}
                    >
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${genre.color}1f`, color: genre.color }}
                        aria-hidden="true"
                      >
                        <GenreIcon icon={genre.icon} className="h-5 w-5" />
                      </span>
                      <span className="pe-6 text-sm font-semibold leading-snug text-ink">{name}</span>
                      <span className="text-[11px] text-muted">{cardsCountLabel(t, count)}</span>
                      <span
                        className={`absolute end-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full border transition ${
                          active
                            ? 'border-accent bg-accent text-accent-ink'
                            : 'border-line bg-surface text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="animate-rise-in">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {t('goalTitle')}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{t('goalBody')}</p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3" role="group" aria-label={t('dailyGoalLabel')}>
                {DAILY_GOAL_OPTIONS.map((option) => {
                  const active = goal === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setGoal(option)}
                      aria-pressed={active}
                      className={`relative rounded-3xl border p-5 text-start transition active:scale-[0.98] ${
                        active
                          ? 'border-accent bg-accent-soft/70 shadow-card'
                          : 'border-line bg-surface hover:border-accent/40 hover:bg-raised'
                      }`}
                    >
                      <span className="font-display text-4xl font-black leading-none text-ink">{option}</span>
                      <span className="mt-2 block text-sm font-semibold text-ink">
                        {t('goalCards', { count: option })}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('goalMinutes', { count: Math.max(5, Math.round(option * 1.2)) })}
                      </span>
                      {active && (
                        <span className="absolute end-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-ink">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 4 && (
            <section className="animate-rise-in">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Gauge className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {t('difficultyTitle')}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{t('difficultyBody')}</p>

              <div className="mt-7 grid gap-3" role="group" aria-label={t('difficultyLabel')}>
                {(['easy', 'standard', 'deep'] as Difficulty[]).map((level) => {
                  const active = difficulty === level;
                  const meta = DIFFICULTY_META[level];
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      aria-pressed={active}
                      className={`flex items-center gap-4 rounded-3xl border p-4 text-start transition active:scale-[0.99] sm:p-5 ${
                        active
                          ? 'border-accent bg-accent-soft/70 shadow-card'
                          : 'border-line bg-surface hover:border-accent/40 hover:bg-raised'
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                          active ? 'bg-accent text-accent-ink' : 'bg-raised text-ink'
                        }`}
                        aria-hidden="true"
                      >
                        <BookOpen className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-lg font-bold text-ink">
                            {t(`difficulty_${level}`)}
                          </span>
                          <span className="text-[11px] font-medium text-muted">{meta.minutes} min</span>
                        </span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                          {t(meta.descKey)}
                        </span>
                      </span>
                      {active && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted shadow-soft">
                <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {t('onboardingEditLater')}
              </p>
            </section>
          )}
        </main>

        <footer className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="btn-secondary disabled:invisible"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            {t('onboardingBack')}
          </button>

          {step === 0 ? (
            <button type="button" onClick={goNext} className="btn-primary px-6">
              {t('getStarted')}
              <ForwardIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : step === TOTAL_STEPS - 1 ? (
            <button type="button" onClick={goNext} className="btn-primary px-6">
              {t('onboardingFinish')}
              <ForwardIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!canContinue}
              className="btn-primary px-6"
            >
              {t('onboardingNext')}
              {dir === 'rtl' ? (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
