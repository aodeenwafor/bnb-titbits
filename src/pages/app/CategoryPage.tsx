import { useParams, Navigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { ResourceCard } from '@/components/ResourceCard';
import { LoadingScreen } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAsync } from '@/hooks/useAsync';
import { getResourcesByCategory } from '@/services/content';
import { categoryBySlug } from '@/data/categories';

export function CategoryPage() {
  const { slug = '' } = useParams();
  const category = categoryBySlug(slug);
  const { data, loading } = useAsync(() => getResourcesByCategory(slug), [slug]);

  if (!category) return <Navigate to="/404" replace />;
  if (loading || !data) return <LoadingScreen />;

  return (
    <div>
      <PageHeader
        title={category.title}
        description={category.description}
        icon={<Icon name={category.icon} className="h-5 w-5" />}
      />
      {data.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <EmptyState title="No resources yet" description="Content for this category is coming soon." />
      )}
    </div>
  );
}
