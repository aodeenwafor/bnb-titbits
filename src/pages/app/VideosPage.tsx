import { PlayCircle } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/ResourceCard';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getVideos } from '@/services/content';
import { useUserData } from '@/contexts/UserDataContext';
import { CATEGORIES } from '@/data/categories';

export function VideosPage() {
  const { data, loading } = useAsync(() => getVideos(), []);
  const { completed } = useUserData();

  if (loading || !data) return <LoadingScreen />;

  const watched = data.filter((v) => completed.has(v.id)).length;
  const pct = data.length ? Math.round((watched / data.length) * 100) : 0;

  const grouped = CATEGORIES.map((c) => ({
    category: c,
    videos: data.filter((v) => v.category_slug === c.slug),
  })).filter((g) => g.videos.length > 0);

  return (
    <div>
      <PageHeader
        title="Video Library"
        description="Concise tutorials organized by topic, with progress tracking."
        icon={<PlayCircle className="h-5 w-5" />}
      />

      <div className="card mb-8 flex items-center gap-4 p-4">
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-navy-700 dark:text-navy-200">Watch progress</span>
            <span className="font-bold text-gold-600">{watched} / {data.length}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-navy-100 dark:bg-navy-800">
            <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {grouped.length ? (
        <div className="space-y-10">
          {grouped.map(({ category, videos }) => (
            <section key={category.id}>
              <h2 className="mb-4 font-display text-lg font-bold text-navy-900 dark:text-white">
                {category.title}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {videos.map((v) => (
                  <ResourceCard key={v.id} resource={v} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <EmptyState title="No videos yet" description="Video tutorials are coming soon." />
      )}
    </div>
  );
}
