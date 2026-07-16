import type { Announcement } from '@/lib/types';

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New: Seasonal Maintenance checklist added',
    body: 'We just added a quarterly Seasonal Maintenance checklist under Operations to help you protect your property year-round.',
    created_at: '2026-06-28T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: 'Video library expanded',
    body: 'Five new tutorial videos are live, including "A Faster Turnover Routine" and "Pricing for Your Season."',
    created_at: '2026-06-10T09:00:00Z',
  },
  {
    id: 'ann-3',
    title: 'Welcome to BNB Titbits',
    body: 'Thanks for joining! Start with the Getting Started track, then explore the checklists and calculators. Your access never expires.',
    created_at: '2026-05-01T09:00:00Z',
  },
];
