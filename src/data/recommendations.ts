/**
 * Curated "Resources" — recommended tools and gear, grouped by section. These
 * are informational link cards, kept separate from downloadable content. Adding
 * a recommendation is a pure data edit.
 */
export interface Recommendation {
  id: string;
  name: string;
  blurb: string;
  group: string;
}

export const RECOMMENDATION_GROUPS = [
  'Recommended Software',
  'Recommended Equipment',
  'Cleaning Supplies',
  'Linens',
  'Smart Locks',
  'Security Devices',
  'Guest Communication Tools',
  'Pricing Tools',
] as const;

const raw: Array<[name: string, group: (typeof RECOMMENDATION_GROUPS)[number], blurb: string]> = [
  ['Channel Manager', 'Recommended Software', 'Sync your calendar and rates across every booking site.'],
  ['Accounting Software', 'Recommended Software', 'Track income and expenses and simplify tax time.'],
  ['Cleaning Scheduler', 'Recommended Software', 'Auto-assign turnovers to your cleaning team.'],
  ['DSLR or Mirrorless Camera', 'Recommended Equipment', 'For crisp, wide listing photos that stand out.'],
  ['Wide-Angle Lens', 'Recommended Equipment', 'Make rooms look bright, open, and true to size.'],
  ['Cordless Vacuum', 'Recommended Equipment', 'Fast, cord-free cleaning between guests.'],
  ['Microfiber Cloth Set', 'Cleaning Supplies', 'Streak-free surfaces and glass every time.'],
  ['Multi-Surface Disinfectant', 'Cleaning Supplies', 'Safe, effective cleaning across the property.'],
  ['Laundry Detergent (Bulk)', 'Cleaning Supplies', 'Cost-effective, guest-friendly, low-scent.'],
  ['Hotel-Quality Sheet Sets', 'Linens', 'Durable white sheets that survive frequent washing.'],
  ['Down-Alternative Duvets', 'Linens', 'Cozy, hypoallergenic, and easy to clean.'],
  ['Quick-Dry Towels', 'Linens', 'Plush towels that turn over fast between guests.'],
  ['Keypad Smart Lock', 'Smart Locks', 'Unique codes per guest — no keys to hand off.'],
  ['Wi-Fi Deadbolt', 'Smart Locks', 'Lock, unlock, and monitor access remotely.'],
  ['Exterior Video Doorbell', 'Security Devices', 'See arrivals and deter package theft.'],
  ['Noise Sensor', 'Security Devices', 'Privacy-safe alerts before noise becomes a complaint.'],
  ['Outdoor Camera (Exterior Only)', 'Security Devices', 'Monitor entrances where local rules allow.'],
  ['Unified Inbox App', 'Guest Communication Tools', 'Answer every guest message from one place.'],
  ['Automated Messaging', 'Guest Communication Tools', 'Send timely check-in and checkout messages.'],
  ['Dynamic Pricing Tool', 'Pricing Tools', 'Adjust nightly rates automatically by demand.'],
  ['Market Data Dashboard', 'Pricing Tools', 'Benchmark your rates against local comparables.'],
];

export const RECOMMENDATIONS: Recommendation[] = raw.map(([name, group, blurb], i) => ({
  id: `rec-${i}`,
  name,
  group,
  blurb,
}));
