import { X } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export function ToastViewport() {
  const { toast, dismissToast, t } = useApp();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--bottom-nav-h)+env(safe-area-inset-bottom,0px)+0.75rem)] z-50 flex justify-center px-4 md:bottom-6">
      <div
        key={toast.id}
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex max-w-sm animate-rise-in items-center gap-2 rounded-full border border-line bg-ink py-2 ps-4 pe-2 text-sm font-medium text-bg shadow-lift"
      >
        <span className="leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={dismissToast}
          aria-label={t('close')}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full opacity-80 transition hover:bg-white/10 hover:opacity-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
