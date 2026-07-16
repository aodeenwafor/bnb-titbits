import { Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getCalculators } from '@/services/content';
import { resourcePath } from '@/components/ResourceCard';
import { gradientForString, cn } from '@/lib/utils';
import { Icon } from '@/components/ui/Icon';

export function ToolsPage() {
  const { data, loading } = useAsync(() => getCalculators(), []);
  if (loading || !data) return <LoadingScreen />;

  return (
    <div>
      <PageHeader
        title="Tools & Calculators"
        description="Run the numbers before you commit. Everything calculates instantly, right here."
        icon={<Wrench className="h-5 w-5" />}
      />
      {data.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((r) => (
            <Link
              key={r.id}
              to={resourcePath(r)}
              className="card group flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
            >
              <div className={cn('flex h-24 items-center justify-center bg-gradient-to-br', gradientForString(r.title))}>
                <Icon name="Calculator" className="h-9 w-9 text-white/90" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-navy-900 dark:text-white">{r.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-navy-500 dark:text-navy-400">{r.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-600 group-hover:text-gold-500">
                  Open calculator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No tools yet" />
      )}
    </div>
  );
}
