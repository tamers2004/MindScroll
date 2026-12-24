import { Link } from 'react-router-dom';
import { ScrollText } from 'lucide-react';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  const content = (
    <>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink shadow-soft">
        <ScrollText className="h-5 w-5" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="font-display text-xl font-bold tracking-tight text-ink">MindScroll</span>
      )}
    </>
  );

  if (compact) {
    return (
      <Link to="/" aria-label="MindScroll" className={`inline-flex items-center ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 rounded-xl outline-offset-4 ${className}`}
      aria-label="MindScroll — Home"
    >
      {content}
    </Link>
  );
}
