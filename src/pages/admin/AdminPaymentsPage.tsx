import { LoadingScreen } from '@/components/ui/Spinner';
import { useAsync } from '@/hooks/useAsync';
import { getPayments } from '@/services/admin';
import { formatDate, formatPrice } from '@/lib/utils';

export function AdminPaymentsPage() {
  const { data, loading } = useAsync(() => getPayments(), []);
  if (loading || !data) return <LoadingScreen />;

  const total = data.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Payments</h1>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{data.length} transactions</p>
        </div>
        <div className="card px-5 py-3">
          <p className="text-xs font-medium text-navy-400">Total revenue</p>
          <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">
            {formatPrice(total)}
          </p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50 text-xs uppercase tracking-wider text-navy-400 dark:border-navy-800 dark:bg-navy-950">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Amount</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 dark:divide-navy-800">
              {data.map((p) => (
                <tr key={p.id} className="hover:bg-navy-50/60 dark:hover:bg-navy-800/40">
                  <td className="px-5 py-3 font-medium text-navy-900 dark:text-white">{p.email}</td>
                  <td className="px-5 py-3 font-semibold text-navy-900 dark:text-white">
                    {formatPrice(p.amount, p.currency)}
                  </td>
                  <td className="px-5 py-3">
                    <span className="badge bg-emerald-100 capitalize text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-navy-500 dark:text-navy-400">{formatDate(p.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
