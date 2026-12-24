import { Outlet } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { ToastViewport } from './ToastViewport';

export function AppShell() {
  const { t } = useApp();

  return (
    <div className="min-h-dvh bg-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink focus:shadow-lift"
      >
        {t('skipToContent')}
      </a>
      <Sidebar />
      <main id="main-content" className="min-h-dvh md:ps-[var(--sidebar-w)]">
        <Outlet />
      </main>
      <MobileNav />
      <ToastViewport />
    </div>
  );
}
