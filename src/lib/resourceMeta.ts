import type { ResourceType } from './types';

/** Icon + accent styling per resource type, used by cards and badges. */
export const RESOURCE_META: Record<ResourceType, { icon: string; badge: string }> = {
  lesson: { icon: 'BookOpen', badge: 'bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200' },
  video: { icon: 'PlayCircle', badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-200' },
  pdf: { icon: 'FileText', badge: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200' },
  excel: { icon: 'Sheet', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200' },
  word: { icon: 'FileType2', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-200' },
  checklist: { icon: 'ListChecks', badge: 'bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-200' },
  form: { icon: 'ClipboardList', badge: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200' },
  canva: { icon: 'Palette', badge: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-200' },
  calculator: { icon: 'Calculator', badge: 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-200' },
  link: { icon: 'ExternalLink', badge: 'bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200' },
};
