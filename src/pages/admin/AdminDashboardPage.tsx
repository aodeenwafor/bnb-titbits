import { Link } from 'react-router-dom';
import { Users, DollarSign, Download, FileStack, TrendingUp } from 'lucide-react';
import { LoadingScreen } from '@/components/ui/Spinner';
import { useAsync } from '@/hooks/useAsync';
import { getStats } from '@/services/admin';
import { formatPrice } from '@/lib/utils';

export function AdminDashboardPage() {
  const { data, loading } = useAsync(() => getStats(), []);
  if (loading || !data) return <LoadingScreen />;

  const maxCount = Math.max(...data.popular.map((p) => p.count), 1);

  const tiles = [
    { icon: <Users className="h-5 w-5" />, label: 'Members', value: data.members },
    { icon: <DollarSign className="h-5 w-5" />, label: 'Revenue', value: formatPrice(data.revenue) },
    { icon: <Download className="h-5 w-5" />, label: 'Downloads', value: data.totalDownloads.toLocaleString() },
    { icon: <FileStack className="h-5 w-5" />, label: 'Resources', value: data.totalResources },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Overview</h1>
        <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
          Platform performance at a glance.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="card flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-800 text-gold-400 dark:bg-gold-400 dark:text-navy-950">
              {t.icon}
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">{t.value}</p>
              <p className="text-xs font-medium text-navy-500 dark:text-navy-400">{t.label}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="card p-6">
        <div className="mb-5 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-gold-500" />
          <h2 className="font-semibold text-navy-900 dark:text-white">Most popular resources</h2>
        </div>
        <div className="space-y-3">
          {data.popular.map((p) => (
            <div key={p.resource.id} className="flex items-center gap-4">
              <div className="w-48 shrink-0 truncate">
                <Link
                  to={`/app/resource/${p.resource.category_slug}/${p.resource.slug}`}
                  className="text-sm font-medium text-navy-800 hover:text-gold-600 dark:text-navy-200"
                >
                  {p.resource.title}
                </Link>
              </div>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-navy-100 dark:bg-navy-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-navy-600 to-gold-400"
                  style={{ width: `${(p.count / maxCount) * 100}%` }}
                />
              </div>
              <span className="w-16 shrink-0 text-right text-sm font-semibold text-navy-500 dark:text-navy-400">
                {p.count}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/admin/content" className="card p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft-lg">
          <FileStack className="h-6 w-6 text-gold-500" />
          <h3 className="mt-3 font-semibold text-navy-900 dark:text-white">Manage content</h3>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
            Add categories, create lessons, upload templates and videos.
          </p>
        </Link>
        <Link to="/admin/announcements" className="card p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft-lg">
          <Users className="h-6 w-6 text-gold-500" />
          <h3 className="mt-3 font-semibold text-navy-900 dark:text-white">Send an announcement</h3>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
            Broadcast platform updates to every member.
          </p>
        </Link>
      </div>
    </div>
  );
}
