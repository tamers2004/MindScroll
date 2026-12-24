import { NavLink } from 'react-router-dom';
import { Compass, Home, Library, ShieldCheck, TrendingUp, UserRound } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { toDateKey } from '../../lib/dates';
import { Logo } from './Logo';
import { ProgressRing } from '../common/ProgressRing';

const NAV_ITEMS = [
  { to: '/', labelKey: 'navHome', icon: Home, end: true },
  { to: '/discover', labelKey: 'navDiscover', icon: Compass, end: false },
  { to: '/library', labelKey: 'navLibrary', icon: Library, end: false },
  { to: '/progress', labelKey: 'progress', icon: TrendingUp, end: false },
  { to: '/settings', labelKey: 'navProfile', icon: UserRound, end: false },
] as const;

export function Sidebar() {
  const { t, state } = useApp();
  const today = toDateKey();
  const done = state.dailyActivity[today]?.completed ?? 0;
  const goal = state.dailyGoal;

  return (
    <aside className="fixed inset-y-0 start-0 z-30 hidden w-[var(--sidebar-w)] flex-col border-e border-line/80 bg-surface/85 px-4 py-5 backdrop-blur-md md:flex">
      <div className="px-2 pt-1">
        <Logo />
        <p className="mt-2 ps-0.5 text-[11px] leading-relaxed text-muted">{t('tagline')}</p>
      </div>

      <nav aria-label={t('mainNavigation')} className="mt-7 flex-1">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ to, labelKey, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-muted hover:bg-raised hover:text-ink'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t(labelKey)}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-3">
        <NavLink
          to="/progress"
          className="block rounded-2xl border border-line/80 bg-raised p-3.5 transition hover:border-accent/40"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t('today')}
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                {t('todayProgress', { done, goal })}
              </p>
            </div>
            <div className="relative flex shrink-0 items-center justify-center">
              <ProgressRing value={done} max={goal} size={44} stroke={4} />
              <span className="absolute text-[11px] font-bold text-ink">{done}</span>
            </div>
          </div>
        </NavLink>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {t('localProfileHeading')} · {t('appName')}
        </p>
      </div>
    </aside>
  );
}
