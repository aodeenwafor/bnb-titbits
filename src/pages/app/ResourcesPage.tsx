import { Sparkles, ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { RECOMMENDATIONS, RECOMMENDATION_GROUPS } from '@/data/recommendations';

export function ResourcesPage() {
  return (
    <div>
      <PageHeader
        title="Recommended Resources"
        description="Host-tested software, equipment, and supplies we recommend."
        icon={<Sparkles className="h-5 w-5" />}
      />
      <div className="space-y-10">
        {RECOMMENDATION_GROUPS.map((group) => {
          const items = RECOMMENDATIONS.filter((r) => r.group === group);
          if (!items.length) return null;
          return (
            <section key={group}>
              <h2 className="mb-4 font-display text-lg font-bold text-navy-900 dark:text-white">
                {group}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <div key={item.id} className="card flex flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-navy-900 dark:text-white">{item.name}</h3>
                      <ExternalLink className="h-4 w-4 shrink-0 text-navy-300" />
                    </div>
                    <p className="mt-1.5 text-sm text-navy-500 dark:text-navy-400">{item.blurb}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
