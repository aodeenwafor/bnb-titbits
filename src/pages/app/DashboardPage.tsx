import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, Download, Sparkles, TrendingUp } from 'lucide-react';
import { ResourceCard } from '@/components/ResourceCard';
import { Icon } from '@/components/ui/Icon';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import { useUserData } from '@/contexts/UserDataContext';
import { useAsync } from '@/hooks/useAsync';
import {
  getAllResources,
  getRecentResources,
  getPopularResources,
  CATEGORIES,
} from '@/services/content';
import type { Resource } from '@/lib/types';

export function DashboardPage() {
  const { profile } = useAuth();
  const { bookmarks, completed, downloads } = useUserData();
  const navigate = useNavigate();

  const { data, loading } = useAsync(
    async () => ({
      all: await getAllResources(),
      recent: await getRecentResources(4),
      popular: await getPopularResources(4),
    }),
    [],
  );

  const byId = useMemo(() => {
    const map = new Map<string, Resource>();
    data?.all.forEach((r) => map.set(r.id, r));
    return map;
  }, [data]);

  if (loading || !data) return <LoadingScreen />;

  const total = data.all.length;
  const done = completed.size;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const bookmarked = [...bookmarks].map((id) => byId.get(id)).filter((r): r is Resource => Boolean(r));
  const downloaded = [...downloads].map((id) => byId.get(id)).filter((r): r is Resource => Boolean(r));

  const firstName = profile?.full_name?.split(' ')[0] ?? 'there';
  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      {/* Welcome + progress */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-gold-300">{greeting},</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold">{firstName} 👋</h1>
            <p className="mt-2 max-w-md text-sm text-navy-200">
              Pick up where you left off, or explore something new. Your lifetime access never expires.
            </p>
          </div>
          <div className="w-full max-w-xs shrink-0">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-navy-200">Your progress</span>
              <span className="font-bold text-gold-300">{pct}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gold-400 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-navy-300">
              {done} of {total} resources completed
            </p>
          </div>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon={<TrendingUp className="h-5 w-5" />} label="Completed" value={done} />
        <StatTile icon={<Bookmark className="h-5 w-5" />} label="Bookmarks" value={bookmarks.size} to="/app/bookmarks" />
        <StatTile icon={<Download className="h-5 w-5" />} label="Downloads" value={downloads.size} to="/app/downloads" />
        <StatTile icon={<Sparkles className="h-5 w-5" />} label="Categories" value={CATEGORIES.length} />
      </div>

      {/* Browse categories */}
      <section>
        <SectionTitle title="Browse by category" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/app/category/${c.slug}`}
              className="card group flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400 dark:bg-gold-400 dark:text-navy-950">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-navy-900 dark:text-white">{c.title}</p>
                <p className="truncate text-xs text-navy-500 dark:text-navy-400">{c.description}</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-navy-300 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Recently added */}
      <ResourceRow title="Recently added" seeAll="/app/downloads" resources={data.recent} />

      {/* Popular */}
      <ResourceRow title="Popular resources" resources={data.popular} />

      {/* Bookmarks preview */}
      <section>
        <SectionTitle title="Your bookmarks" seeAll={bookmarked.length ? '/app/bookmarks' : undefined} />
        {bookmarked.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bookmarked.slice(0, 4).map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Bookmark className="h-7 w-7" />}
            title="No bookmarks yet"
            description="Tap the bookmark icon on any resource to save it here for quick access."
            action={
              <button onClick={() => navigate('/app/category/getting-started')} className="btn-primary">
                Explore resources
              </button>
            }
          />
        )}
      </section>

      {downloaded.length > 0 && (
        <ResourceRow title="Recent downloads" seeAll="/app/downloads" resources={downloaded.slice(0, 4)} />
      )}
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function StatTile({
  icon,
  label,
  value,
  to,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  to?: string;
}) {
  const inner = (
    <div className="card flex items-center gap-4 p-4">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-gold-300">
        {icon}
      </span>
      <div>
        <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">{value}</p>
        <p className="text-xs font-medium text-navy-500 dark:text-navy-400">{label}</p>
      </div>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}

function SectionTitle({ title, seeAll }: { title: string; seeAll?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-display text-xl font-bold text-navy-900 dark:text-white">{title}</h2>
      {seeAll && (
        <Link to={seeAll} className="text-sm font-medium text-gold-600 hover:text-gold-500">
          See all →
        </Link>
      )}
    </div>
  );
}

function ResourceRow({
  title,
  resources,
  seeAll,
}: {
  title: string;
  resources: Resource[];
  seeAll?: string;
}) {
  if (!resources.length) return null;
  return (
    <section>
      <SectionTitle title={title} seeAll={seeAll} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {resources.map((r) => (
          <ResourceCard key={r.id} resource={r} />
        ))}
      </div>
    </section>
  );
}
