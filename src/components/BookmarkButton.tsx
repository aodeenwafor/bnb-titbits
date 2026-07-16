import { Bookmark } from 'lucide-react';
import { useUserData } from '@/contexts/UserDataContext';
import { useToast } from '@/contexts/ToastContext';
import { cn } from '@/lib/utils';

export function BookmarkButton({
  resourceId,
  className,
  withLabel = false,
}: {
  resourceId: string;
  className?: string;
  withLabel?: boolean;
}) {
  const { isBookmarked, toggleBookmark } = useUserData();
  const { toast } = useToast();
  const active = isBookmarked(resourceId);

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleBookmark(resourceId);
    toast(active ? 'Removed from bookmarks' : 'Saved to bookmarks', 'success');
  };

  if (withLabel) {
    return (
      <button onClick={onClick} className={cn('btn-outline', className)}>
        <Bookmark className={cn('h-4 w-4', active && 'fill-gold-400 text-gold-500')} />
        {active ? 'Bookmarked' : 'Bookmark'}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      aria-label={active ? 'Remove bookmark' : 'Add bookmark'}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-xl border transition-colors',
        active
          ? 'border-gold-300 bg-gold-50 text-gold-600 dark:border-gold-700 dark:bg-gold-900/30'
          : 'border-navy-200 bg-white text-navy-500 hover:text-navy-800 dark:border-navy-700 dark:bg-navy-900 dark:text-navy-400 dark:hover:text-navy-100',
        className,
      )}
    >
      <Bookmark className={cn('h-4 w-4', active && 'fill-gold-400')} />
    </button>
  );
}
