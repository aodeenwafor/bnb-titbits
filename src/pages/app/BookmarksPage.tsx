import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/ResourceCard';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getAllResources } from '@/services/content';
import { useUserData } from '@/contexts/UserDataContext';
import type { Resource } from '@/lib/types';

export function BookmarksPage() {
  const { data, loading } = useAsync(() => getAllResources(), []);
  const { bookmarks } = useUserData();
  const navigate = useNavigate();

  const saved = useMemo(() => {
    if (!data) return [];
    const map = new Map<string, Resource>(data.map((r) => [r.id, r]));
    return [...bookmarks].map((id) => map.get(id)).filter((r): r is Resource => Boolean(r));
  }, [data, bookmarks]);

  if (loading) return <LoadingScreen />;

  return (
    <div>
      <PageHeader
        title="Bookmarks"
        description="Everything you’ve saved, synced to your account."
        icon={<Bookmark className="h-5 w-5" />}
      />
      {saved.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bookmark className="h-7 w-7" />}
          title="No bookmarks yet"
          description="Tap the bookmark icon on any resource to save it here."
          action={
            <button onClick={() => navigate('/app/category/getting-started')} className="btn-primary">
              Browse resources
            </button>
          }
        />
      )}
    </div>
  );
}
