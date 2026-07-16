import { Megaphone } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getAnnouncements } from '@/services/announcements';
import { formatDate } from '@/lib/utils';

export function AnnouncementsPage() {
  const { data, loading } = useAsync(() => getAnnouncements(), []);
  if (loading || !data) return <LoadingScreen />;

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Announcements"
        description="Product updates and newly added content."
        icon={<Megaphone className="h-5 w-5" />}
      />
      {data.length ? (
        <div className="space-y-4">
          {data.map((a) => (
            <article key={a.id} className="card p-6">
              <div className="mb-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-gold-400" />
                <time className="text-xs font-medium text-navy-400">{formatDate(a.created_at)}</time>
              </div>
              <h3 className="font-semibold text-navy-900 dark:text-white">{a.title}</h3>
              <p className="mt-1.5 text-sm text-navy-600 dark:text-navy-300">{a.body}</p>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No announcements" description="Check back soon for updates." />
      )}
    </div>
  );
}
