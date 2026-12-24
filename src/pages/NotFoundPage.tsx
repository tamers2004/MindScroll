import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { useApp } from '../store/AppContext';

export function NotFoundPage() {
  const { t } = useApp();

  return (
    <div className="page-shell flex min-h-[60dvh] items-center justify-center">
      <div className="mx-auto max-w-md rounded-3xl border border-line/80 bg-surface p-8 text-center shadow-card sm:p-10">
        <p className="font-display text-6xl font-black leading-none text-accent/80">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold leading-tight text-ink">
          {t('notFoundTitle')}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t('notFoundBody')}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            {t('goToFeed')}
          </Link>
          <Link to="/discover" className="btn-secondary">
            <Compass className="h-4 w-4" aria-hidden="true" />
            {t('discoverTitle')}
          </Link>
        </div>
      </div>
    </div>
  );
}
