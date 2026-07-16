import { Link } from 'react-router-dom';
import { Clock, Download, CheckCircle2 } from 'lucide-react';
import type { Resource } from '@/lib/types';
import { Icon } from './ui/Icon';
import { BookmarkButton } from './BookmarkButton';
import { RESOURCE_META } from '@/lib/resourceMeta';
import { cn, gradientForString, resourceTypeLabel } from '@/lib/utils';
import { useUserData } from '@/contexts/UserDataContext';
import { downloadResource } from '@/lib/download';
import { useToast } from '@/contexts/ToastContext';

/** The route for a resource detail page. Videos use the same viewer route. */
export function resourcePath(r: Resource): string {
  return `/app/resource/${r.category_slug}/${r.slug}`;
}

export function ResourceCard({ resource }: { resource: Resource }) {
  const meta = RESOURCE_META[resource.type];
  const { isCompleted, markDownloaded } = useUserData();
  const { toast } = useToast();
  const completed = isCompleted(resource.id);
  const downloadable = ['pdf', 'excel', 'word', 'checklist', 'form', 'canva'].includes(resource.type);

  const onDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    downloadResource(resource);
    await markDownloaded(resource.id);
    toast(`Downloading ${resource.title}`, 'success');
  };

  return (
    <Link
      to={resourcePath(resource)}
      className="card group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg"
    >
      <div
        className={cn(
          'relative flex h-28 items-center justify-center bg-gradient-to-br',
          gradientForString(resource.title),
        )}
      >
        <Icon name={meta.icon} className="h-9 w-9 text-white/90" />
        {resource.type === 'video' && resource.duration && (
          <span className="absolute bottom-2 right-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-white">
            {resource.duration} min
          </span>
        )}
        {completed && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-semibold text-white">
            <CheckCircle2 className="h-3 w-3" /> Done
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className={cn('badge', meta.badge)}>{resourceTypeLabel(resource.type)}</span>
          {resource.duration && resource.type !== 'video' && (
            <span className="inline-flex items-center gap-1 text-xs text-navy-400">
              <Clock className="h-3 w-3" /> {resource.duration} min
            </span>
          )}
        </div>
        <h3 className="font-semibold leading-snug text-navy-900 group-hover:text-navy-700 dark:text-white">
          {resource.title}
        </h3>
        {resource.description && (
          <p className="mt-1 line-clamp-2 text-sm text-navy-500 dark:text-navy-400">
            {resource.description}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between pt-1">
          <BookmarkButton resourceId={resource.id} />
          {downloadable ? (
            <button onClick={onDownload} className="btn-ghost px-3 py-1.5 text-xs">
              <Download className="h-4 w-4" /> Download
            </button>
          ) : (
            <span className="text-xs font-medium text-gold-600 group-hover:text-gold-500">
              Open →
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
