import { NavLink } from 'react-router-dom';
import { Compass, Home, Library, UserRound } from 'lucide-react';
import { useApp } from '../../store/AppContext';

const MOBILE_ITEMS = [
  { to: '/', labelKey: 'navHome', icon: Home, end: true },
  { to: '/discover', labelKey: 'navDiscover', icon: Compass, end: false },
  { to: '/library', labelKey: 'navLibrary', icon: Library, end: false },
  { to: '/settings', labelKey: 'navProfile', icon: UserRound, end: false },
] as const;

export function MobileNav() {
  const { t } = useApp();

  return (
    <nav
      aria-label={t('bottomNavigation')}
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-surface/95 backdrop-blur-md md:hidden"
    >
      <ul className="grid h-[var(--bottom-nav-h)] grid-cols-4">
        {MOBILE_ITEMS.map(({ to, labelKey, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex h-full flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition ${
                      isActive ? 'bg-accent-soft' : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{t(labelKey)}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
