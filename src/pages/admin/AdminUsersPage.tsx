import { LoadingScreen } from '@/components/ui/Spinner';
import { useAsync } from '@/hooks/useAsync';
import { getUsers } from '@/services/admin';
import { formatDate, initials } from '@/lib/utils';

export function AdminUsersPage() {
  const { data, loading } = useAsync(() => getUsers(), []);
  if (loading || !data) return <LoadingScreen />;

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Users</h1>
        <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
          {data.length} registered {data.length === 1 ? 'account' : 'accounts'}.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50 text-xs uppercase tracking-wider text-navy-400 dark:border-navy-800 dark:bg-navy-950">
              <tr>
                <th className="px-5 py-3 font-semibold">Member</th>
                <th className="px-5 py-3 font-semibold">Access</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 dark:divide-navy-800">
              {data.map((u) => (
                <tr key={u.id} className="hover:bg-navy-50/60 dark:hover:bg-navy-800/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white dark:bg-gold-400 dark:text-navy-950">
                        {initials(u.full_name)}
                      </span>
                      <div>
                        <p className="font-medium text-navy-900 dark:text-white">{u.full_name}</p>
                        <p className="text-xs text-navy-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    {u.has_lifetime_access ? (
                      <span className="badge bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        Lifetime
                      </span>
                    ) : (
                      <span className="badge bg-navy-100 text-navy-500 dark:bg-navy-800 dark:text-navy-400">
                        Free
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {u.is_admin ? (
                      <span className="badge bg-gold-100 text-gold-700 dark:bg-gold-900/30 dark:text-gold-300">
                        Admin
                      </span>
                    ) : (
                      <span className="text-navy-500 dark:text-navy-400">Member</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-navy-500 dark:text-navy-400">{formatDate(u.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
