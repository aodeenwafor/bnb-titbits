import { Link, Navigate, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Circle, Clock, Download } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { LoadingScreen } from '@/components/ui/Spinner';
import { MarkdownView } from '@/components/MarkdownView';
import { BookmarkButton } from '@/components/BookmarkButton';
import { Icon } from '@/components/ui/Icon';
import { CalculatorEmbed } from '@/components/calculators/CalculatorEmbed';
import { useAsync } from '@/hooks/useAsync';
import { getResourceBySlug } from '@/services/content';
import { categoryBySlug } from '@/data/categories';
import { useUserData } from '@/contexts/UserDataContext';
import { useToast } from '@/contexts/ToastContext';
import { downloadResource } from '@/lib/download';
import { RESOURCE_META } from '@/lib/resourceMeta';
import { cn, resourceTypeLabel } from '@/lib/utils';

export function ResourcePage() {
  const { categorySlug = '', slug = '' } = useParams();
  const { data, loading } = useAsync(
    () => getResourceBySlug(categorySlug, slug),
    [categorySlug, slug],
  );
  const { isCompleted, toggleCompleted, markDownloaded } = useUserData();
  const { toast } = useToast();

  if (loading) return <LoadingScreen />;
  if (!data) return <Navigate to="/404" replace />;

  const category = categoryBySlug(data.category_slug);
  const completed = isCompleted(data.id);
  const meta = RESOURCE_META[data.type];
  const downloadable = ['pdf', 'excel', 'word', 'checklist', 'form', 'canva'].includes(data.type);

  const onDownload = async () => {
    downloadResource(data);
    await markDownloaded(data.id);
    toast(`Downloading ${data.title}`, 'success');
  };

  const onToggleComplete = async () => {
    await toggleCompleted(data.id);
    toast(completed ? 'Marked as not done' : 'Marked as complete!', 'success');
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1 text-sm text-navy-400">
        <Link to="/app" className="hover:text-navy-700 dark:hover:text-navy-200">Dashboard</Link>
        {category && (
          <>
            <ChevronRight className="h-4 w-4" />
            <Link to={`/app/category/${category.slug}`} className="hover:text-navy-700 dark:hover:text-navy-200">
              {category.title}
            </Link>
          </>
        )}
        <ChevronRight className="h-4 w-4" />
        <span className="truncate text-navy-600 dark:text-navy-300">{data.title}</span>
      </nav>

      <PageHeader
        title={data.title}
        description={data.description}
        icon={<Icon name={meta.icon} className="h-5 w-5" />}
        actions={
          <>
            <BookmarkButton resourceId={data.id} withLabel />
            <button
              onClick={onToggleComplete}
              className={cn(completed ? 'btn-primary' : 'btn-outline')}
            >
              {completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
              {completed ? 'Completed' : 'Mark done'}
            </button>
          </>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className={cn('badge', meta.badge)}>{resourceTypeLabel(data.type)}</span>
        {data.file_type && (
          <span className="badge bg-navy-100 text-navy-600 dark:bg-navy-800 dark:text-navy-300">
            {data.file_type}
          </span>
        )}
        {data.duration && (
          <span className="inline-flex items-center gap-1 text-xs text-navy-400">
            <Clock className="h-3.5 w-3.5" /> {data.duration} min
          </span>
        )}
      </div>

      {/* Body */}
      {data.type === 'calculator' ? (
        <div className="space-y-6">
          <div className="card p-6">
            <MarkdownView markdown={data.content ?? ''} />
          </div>
          <CalculatorEmbed slug={data.slug} />
        </div>
      ) : data.type === 'video' ? (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl bg-black shadow-soft">
            <video controls className="aspect-video w-full" poster="" src={data.file_url}>
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="card p-6">
            <MarkdownView markdown={`## About this video\n\n${data.description}`} />
          </div>
        </div>
      ) : (
        <article className="card p-6 sm:p-8">
          <MarkdownView markdown={data.content ?? data.description} />
          {downloadable && (
            <div className="mt-8 flex flex-col items-start gap-3 rounded-xl border border-navy-100 bg-navy-50 p-5 dark:border-navy-800 dark:bg-navy-950 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-navy-900 dark:text-white">Download this resource</p>
                <p className="text-sm text-navy-500 dark:text-navy-400">
                  {data.file_type} · yours to keep and customize
                </p>
              </div>
              <button onClick={onDownload} className="btn-gold shrink-0">
                <Download className="h-4 w-4" /> Download {data.file_type}
              </button>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
