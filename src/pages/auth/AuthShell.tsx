import type { ReactNode } from 'react';
import { isDemoMode } from '@/lib/config';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="container-page flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-navy-500 dark:text-navy-400">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
        {footer && <div className="mt-5 text-center text-sm text-navy-500 dark:text-navy-400">{footer}</div>}
        {isDemoMode && (
          <div className="mt-5 rounded-xl border border-gold-200 bg-gold-50 p-3 text-center text-xs text-gold-800 dark:border-gold-800 dark:bg-gold-900/20 dark:text-gold-200">
            <strong>Demo mode:</strong> use any email & password to sign in. Try{' '}
            <code className="rounded bg-gold-100 px-1 dark:bg-gold-900/40">admin@bnbtitbits.com</code>{' '}
            for the admin console.
          </div>
        )}
      </div>
    </div>
  );
}
