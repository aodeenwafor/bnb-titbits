import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { BRAND } from '@/lib/config';

export function Logo({
  to = '/',
  className,
  showTagline = false,
  inverted = false,
}: {
  to?: string;
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-2.5', className)}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-800 shadow-soft transition-transform group-hover:scale-105 dark:bg-gold-400">
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
          <path
            d="M16 40V22l16-9 16 9v18a3 3 0 0 1-3 3H33v-11h-2v11H19a3 3 0 0 1-3-3Z"
            className="fill-gold-400 dark:fill-navy-950"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-lg font-extrabold tracking-tight',
            inverted ? 'text-white' : 'text-navy-900 dark:text-white',
          )}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[11px] font-medium text-gold-500">{BRAND.tagline}</span>
        )}
      </span>
    </Link>
  );
}
