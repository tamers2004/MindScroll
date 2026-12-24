import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  Download,
  Languages,
  Monitor,
  Moon,
  RotateCcw,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  UserRound,
} from 'lucide-react';
import type { Difficulty, Language, ThemePreference } from '../types';
import { GENRES } from '../content/genres';
import { DAILY_GOAL_OPTIONS } from '../lib/storage';
import { useApp } from '../store/AppContext';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { GenreIcon } from '../components/common/GenreIcon';

const THEME_OPTIONS: { id: ThemePreference; labelKey: 'themeLight' | 'themeDark' | 'themeSystem'; icon: typeof Sun }[] = [
  { id: 'light', labelKey: 'themeLight', icon: Sun },
  { id: 'dark', labelKey: 'themeDark', icon: Moon },
  { id: 'system', labelKey: 'themeSystem', icon: Monitor },
];

const DIFFICULTY_OPTIONS: { id: Difficulty; labelKey: 'difficulty_easy' | 'difficulty_standard' | 'difficulty_deep'; descKey: 'difficultyEasyDesc' | 'difficultyStandardDesc' | 'difficultyDeepDesc' }[] = [
  { id: 'easy', labelKey: 'difficulty_easy', descKey: 'difficultyEasyDesc' },
  { id: 'standard', labelKey: 'difficulty_standard', descKey: 'difficultyStandardDesc' },
  { id: 'deep', labelKey: 'difficulty_deep', descKey: 'difficultyDeepDesc' },
];

export function SettingsPage() {
  const {
    t,
    language,
    state,
    setTheme,
    setLanguage,
    setDailyGoal,
    setDifficulty,
    toggleFollowGenre,
    restartOnboarding,
    resetAllData,
    exportData,
    notify,
  } = useApp();
  const navigate = useNavigate();
  const [confirmReset, setConfirmReset] = useState(false);

  const handleRestartOnboarding = () => {
    restartOnboarding();
    navigate('/onboarding');
  };

  const handleConfirmReset = () => {
    setConfirmReset(false);
    resetAllData();
    notify(t('resetDone'));
    navigate('/', { replace: true });
  };

  const languageOptions: { id: Language; label: string; sample: string }[] = [
    { id: 'en', label: t('languageEnglish'), sample: 'Aa' },
    { id: 'he', label: t('languageHebrew'), sample: 'אא' },
  ];

  return (
    <div className="page-shell max-w-4xl">
      <header className="max-w-2xl">
        <h1 className="page-title flex items-center gap-2.5">
          <Settings2 className="h-7 w-7 text-accent" aria-hidden="true" />
          {t('settingsTitle')}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-muted">{t('settingsSubtitle')}</p>
      </header>

      {/* Local profile */}
      <section className="mt-6 rounded-3xl border border-accent/20 bg-accent-soft/60 p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-ink shadow-soft">
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-ink">{t('localProfileHeading')}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{t('localProfileNote')}</p>
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section aria-labelledby="settings-appearance" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <h2 id="settings-appearance" className="section-title flex items-center gap-2">
          <Sun className="h-5 w-5 text-accent" aria-hidden="true" />
          {t('appearanceHeading')}
        </h2>

        <div className="mt-4">
          <p className="text-sm font-semibold text-ink">{t('themeLabel')}</p>
          <div
            className="mt-2.5 grid grid-cols-3 gap-2 rounded-2xl border border-line/80 bg-raised p-1.5"
            role="group"
            aria-label={t('themeLabel')}
          >
            {THEME_OPTIONS.map(({ id, labelKey, icon: Icon }) => {
              const active = state.theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTheme(id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-surface text-ink shadow-soft ring-1 ring-line'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-accent' : ''}`} aria-hidden="true" />
                  {t(labelKey)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Language */}
      <section aria-labelledby="settings-language" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <h2 id="settings-language" className="section-title flex items-center gap-2">
          <Languages className="h-5 w-5 text-accent" aria-hidden="true" />
          {t('interfaceLanguageHeading')}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{t('languageNote')}</p>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2" role="group" aria-label={t('interfaceLanguageHeading')}>
          {languageOptions.map((option) => {
            const active = language === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setLanguage(option.id)}
                aria-pressed={active}
                lang={option.id}
                dir={option.id === 'he' ? 'rtl' : 'ltr'}
                className={`flex min-h-14 items-center gap-3 rounded-2xl border p-3.5 text-start transition active:scale-[0.99] ${
                  active
                    ? 'border-accent bg-accent-soft/70 shadow-soft'
                    : 'border-line bg-raised/50 hover:border-accent/40 hover:bg-raised'
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface font-display text-base font-bold text-ink shadow-soft">
                  {option.sample}
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-ink">{option.label}</span>
                {active && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Learning preferences */}
      <section aria-labelledby="settings-learning" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <h2 id="settings-learning" className="section-title flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-accent" aria-hidden="true" />
          {t('learningHeading')}
        </h2>

        {/* Daily goal */}
        <div className="mt-5">
          <p id="goal-label" className="text-sm font-semibold text-ink">
            {t('dailyGoalLabel')}
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3" role="group" aria-labelledby="goal-label">
            {DAILY_GOAL_OPTIONS.map((option) => {
              const active = state.dailyGoal === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDailyGoal(option)}
                  aria-pressed={active}
                  className={`flex min-h-14 items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-start transition active:scale-[0.99] ${
                    active
                      ? 'border-accent bg-accent-soft/70 shadow-soft'
                      : 'border-line bg-raised/50 hover:border-accent/40 hover:bg-raised'
                  }`}
                >
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {t('goalCards', { count: option })}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {t('goalMinutes', { count: Math.max(5, Math.round(option * 1.2)) })}
                    </span>
                  </span>
                  {active && <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div className="mt-6">
          <p id="difficulty-label" className="text-sm font-semibold text-ink">
            {t('difficultyLabel')}
          </p>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3" role="group" aria-labelledby="difficulty-label">
            {DIFFICULTY_OPTIONS.map((option) => {
              const active = state.difficulty === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDifficulty(option.id)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-4 text-start transition active:scale-[0.99] ${
                    active
                      ? 'border-accent bg-accent-soft/70 shadow-soft'
                      : 'border-line bg-raised/50 hover:border-accent/40 hover:bg-raised'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-ink">
                      {t(option.labelKey)}
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {t(option.descKey)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Followed genres */}
      <section aria-labelledby="settings-genres" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <h2 id="settings-genres" className="section-title flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
          {t('followedGenresHeading')}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{t('followedGenresNote')}</p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('followedGenresHeading')}>
          {GENRES.map((genre) => {
            const active = state.followedGenreIds.includes(genre.id);
            const name = language === 'he' ? genre.nameHe : genre.nameEn;
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => toggleFollowGenre(genre.id)}
                aria-pressed={active}
                aria-label={active ? t('unfollowGenreAria', { genre: name }) : t('followGenreAria', { genre: name })}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition active:scale-[0.97] ${
                  active
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-line bg-raised/50 text-muted hover:border-accent/40 hover:text-ink'
                }`}
              >
                <span style={{ color: active ? undefined : genre.color }} aria-hidden="true">
                  <GenreIcon icon={genre.icon} className="h-3.5 w-3.5" />
                </span>
                {name}
                {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Data */}
      <section aria-labelledby="settings-data" className="mt-6 rounded-3xl border border-line/80 bg-surface p-5 shadow-soft sm:p-6">
        <h2 id="settings-data" className="section-title flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
          {t('dataHeading')}
        </h2>

        <div className="mt-4 grid gap-3">
          <div className="flex flex-col gap-3 rounded-2xl border border-line/70 bg-raised/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{t('exportNote')}</p>
            </div>
            <button type="button" onClick={exportData} className="btn-secondary shrink-0">
              <Download className="h-4 w-4" aria-hidden="true" />
              {t('exportData')}
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-line/70 bg-raised/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{t('restartOnboarding')}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{t('restartNote')}</p>
            </div>
            <button type="button" onClick={handleRestartOnboarding} className="btn-secondary shrink-0">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t('restartOnboarding')}
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-danger/25 bg-danger/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{t('resetData')}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{t('resetNote')}</p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn-secondary shrink-0 !border-danger/40 !text-danger hover:!bg-danger/10"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {t('resetData')}
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">{t('dataPrivacyFootnote')}</p>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title={t('resetDialogTitle')}
        body={t('resetDialogBody')}
        confirmLabel={t('resetDialogConfirm')}
        cancelLabel={t('cancel')}
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}
