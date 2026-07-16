import { clsx, type ClassValue } from 'clsx';
import { BRAND } from './config';

/** Merge conditional class names. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatPrice(amount: number, currency: string = BRAND.currency): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Human label for a resource type. */
export function resourceTypeLabel(type: string): string {
  const map: Record<string, string> = {
    lesson: 'Lesson',
    pdf: 'PDF',
    excel: 'Excel',
    word: 'Word',
    checklist: 'Checklist',
    form: 'Form',
    canva: 'Canva',
    video: 'Video',
    calculator: 'Calculator',
    link: 'Resource',
  };
  return map[type] ?? type;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Deterministic pastel-ish gradient for cards lacking a preview image. */
export function gradientForString(input: string): string {
  const gradients = [
    'from-navy-700 to-navy-900',
    'from-navy-600 to-navy-800',
    'from-gold-500 to-navy-800',
    'from-navy-800 to-gold-700',
    'from-navy-500 to-navy-700',
    'from-gold-600 to-navy-900',
  ];
  let hash = 0;
  for (let i = 0; i < input.length; i++) hash = input.charCodeAt(i) + ((hash << 5) - hash);
  return gradients[Math.abs(hash) % gradients.length];
}
