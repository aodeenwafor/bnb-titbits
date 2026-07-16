import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/ResourceCard';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { searchResources } from '@/services/content';

export function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data, loading } = useAsync(() => searchResources(query), [query]);

  return (
    <div>
      <PageHeader
        title="Search"
        description={query ? `Results for “${query}”` : 'Search topics, downloads, videos, and templates.'}
        icon={<Search className="h-5 w-5" />}
      />
      {loading ? (
        <LoadingScreen />
      ) : !query ? (
        <EmptyState icon={<Search className="h-7 w-7" />} title="Start typing to search" description="Use the search bar above to find anything in BNB Titbits." />
      ) : data && data.length ? (
        <>
          <p className="mb-4 text-sm text-navy-500 dark:text-navy-400">
            {data.length} result{data.length === 1 ? '' : 's'}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.map(({ resource }) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          icon={<Search className="h-7 w-7" />}
          title="No matches found"
          description={`We couldn't find anything for “${query}”. Try a different term.`}
        />
      )}
    </div>
  );
}
