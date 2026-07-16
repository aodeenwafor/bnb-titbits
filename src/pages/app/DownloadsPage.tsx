import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/ResourceCard';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getDownloadables } from '@/services/content';
import { cn, resourceTypeLabel } from '@/lib/utils';
import type { ResourceType } from '@/lib/types';

const FILTERS: (ResourceType | 'all')[] = ['all', 'pdf', 'excel', 'word', 'checklist', 'form', 'canva'];

export function DownloadsPage() {
  const { data, loading } = useAsync(() => getDownloadables(), []);
  const [filter, setFilter] = useState<ResourceType | 'all'>('all');

  const filtered = useMemo(
    () => (data ?? []).filter((r) => filter === 'all' || r.type === filter),
    [data, filter],
  );

  if (loading || !data) return <LoadingScreen />;

  const available = FILTERS.filter((f) => f === 'all' || data.some((r) => r.type === f));

  return (
    <div>
      <PageHeader
        title="Downloads"
        description="Templates, checklists, and printables — yours to keep and customize."
        icon={<Download className="h-5 w-5" />}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {available.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
              filter === f
                ? 'bg-navy-800 text-white dark:bg-gold-400 dark:text-navy-950'
                : 'bg-white text-navy-600 hover:bg-navy-100 dark:bg-navy-900 dark:text-navy-300 dark:hover:bg-navy-800',
            )}
          >
            {f === 'all' ? 'All' : resourceTypeLabel(f)}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nothing here yet" description="Try a different filter." />
      )}
    </div>
  );
}
