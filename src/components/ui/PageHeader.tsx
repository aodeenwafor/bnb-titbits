import type { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  actions,
  icon,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        {icon && (
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400 dark:bg-gold-400 dark:text-navy-950">
            {icon}
          </span>
        )}
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-navy-900 dark:text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{description}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
