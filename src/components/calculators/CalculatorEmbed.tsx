import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { CALCULATORS } from './calcConfigs';
import { EmptyState } from '@/components/ui/EmptyState';
import { cn } from '@/lib/utils';

export function CalculatorEmbed({ slug }: { slug: string }) {
  const config = CALCULATORS[slug];
  const [values, setValues] = useState<Record<string, number>>(() =>
    config ? Object.fromEntries(config.fields.map((f) => [f.key, f.default])) : {},
  );

  const results = useMemo(
    () => (config ? config.compute(values) : []),
    [config, values],
  );

  if (!config) {
    return (
      <EmptyState
        icon={<Calculator className="h-7 w-7" />}
        title="Calculator coming soon"
        description="This interactive tool is being prepared."
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Inputs */}
      <div className="card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-400">Inputs</h3>
        <div className="space-y-4">
          {config.fields.map((f) => (
            <div key={f.key}>
              <label className="label" htmlFor={f.key}>{f.label}</label>
              <div className="relative">
                {f.prefix && (
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-navy-400">
                    {f.prefix}
                  </span>
                )}
                <input
                  id={f.key}
                  type="number"
                  inputMode="decimal"
                  step={f.step ?? 'any'}
                  className={cn('input', f.prefix && 'pl-7', f.suffix && 'pr-16')}
                  value={Number.isNaN(values[f.key]) ? '' : values[f.key]}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [f.key]: parseFloat(e.target.value) || 0 }))
                  }
                />
                {f.suffix && (
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-navy-400">
                    {f.suffix}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="card flex flex-col bg-navy-900 p-6 text-white dark:bg-navy-950">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">Results</h3>
        <div className="space-y-3">
          {results.map((r) => (
            <div
              key={r.label}
              className={cn(
                'rounded-xl px-4 py-3',
                r.highlight ? 'bg-gold-400 text-navy-950' : 'bg-white/5',
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className={cn('text-sm font-medium', r.highlight ? 'text-navy-900' : 'text-navy-200')}>
                  {r.label}
                </span>
                <span className={cn('font-display text-xl font-extrabold', !r.highlight && 'text-white')}>
                  {r.value}
                </span>
              </div>
              {r.hint && (
                <p className={cn('mt-1 text-xs', r.highlight ? 'text-navy-800' : 'text-navy-400')}>
                  {r.hint}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-auto pt-4 text-xs text-navy-400">
          Estimates only. Calculations run entirely in your browser.
        </p>
      </div>
    </div>
  );
}
