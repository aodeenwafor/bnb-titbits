import type { Resource, ResourceType } from '@/lib/types';
import { slugify } from '@/lib/utils';

/**
 * Compact seed definition. Each tuple is [title, type, blurb?, minutes?].
 * `buildResources` expands these into full Resource records with slugs,
 * sort order, generated content, and demo download payloads. New content is
 * added by editing these arrays only — the rendering code never changes.
 */
type Def = [title: string, type: ResourceType, blurb?: string, minutes?: number];

const gettingStarted: Def[] = [
  ['Should You Start a Short-Term Rental?', 'lesson', 'Honestly assess whether hosting fits your goals, time, and property.', 8],
  ['Startup Budget', 'lesson', 'Every line item you need to fund before your first booking.', 7],
  ['Licensing', 'lesson', 'Permits, registrations, and local rules you must satisfy to operate legally.', 9],
  ['Insurance', 'lesson', 'Coverage types that protect a short-term rental — and the gaps to avoid.', 8],
  ['Choosing a Property', 'lesson', 'Location, layout, and amenities that drive bookings and revenue.', 10],
  ['Preparing Your Space', 'lesson', 'Turn a home into a guest-ready, five-star listing.', 9],
  ['Photography Tips', 'lesson', 'Capture photos that make guests click "book" — no pro gear required.', 7],
  ['Writing Listings', 'lesson', 'Titles and descriptions that convert browsers into bookings.', 8],
  ['Pricing Basics', 'lesson', 'Set nightly rates, minimum stays, and fees with confidence.', 9],
];

const propertySetup: Def[] = [
  ['Bedroom Checklist', 'checklist', 'Everything a comfortable, hotel-quality bedroom needs.'],
  ['Bathroom Checklist', 'checklist', 'Stock the bathroom guests expect to walk into.'],
  ['Kitchen Inventory', 'checklist', 'A complete list of cookware, utensils, and staples.'],
  ['Living Room Checklist', 'checklist', 'Seating, entertainment, and comfort essentials.'],
  ['Laundry Supplies', 'checklist', 'Keep linens fresh with the right supplies on hand.'],
  ['Cleaning Supplies', 'checklist', 'The turnover cleaning kit every host should stock.'],
  ['Outdoor Spaces', 'checklist', 'Patios, balconies, and yards that add booking appeal.'],
  ['Safety Equipment', 'checklist', 'Detectors, extinguishers, and signage guests rely on.'],
  ['Emergency Kit', 'checklist', 'First aid and emergency items for guest peace of mind.'],
  ['Wi-Fi Setup', 'pdf', 'Reliable internet and a clean way to share the password.'],
  ['Streaming Devices', 'pdf', 'Set up guest-friendly TV and streaming without your logins.'],
  ['Guest Welcome Basket', 'checklist', 'Small touches that earn big five-star reviews.'],
  ['Smart Home Devices', 'pdf', 'Locks, thermostats, and sensors worth automating.'],
  ['Maintenance Schedule', 'excel', 'A recurring plan that prevents costly surprises.'],
];

const guestManagement: Def[] = [
  ['Guest Screening', 'lesson', 'Spot great guests and filter risky bookings before they happen.', 7],
  ['Guest Messaging', 'word', 'A full message sequence from inquiry to post-stay.'],
  ['Booking Confirmation', 'word', 'A warm, informative confirmation template.'],
  ['Check-in Instructions', 'word', 'Clear arrival details that cut down on questions.'],
  ['House Rules', 'pdf', 'Fair, enforceable rules that protect your property.'],
  ['Checkout Instructions', 'word', 'Simple checkout steps guests actually follow.'],
  ['Handling Complaints', 'lesson', 'Turn problems into loyal guests and better reviews.', 6],
  ['Managing Reviews', 'lesson', 'Earn five stars and respond to less-than-perfect ones.', 7],
  ['Review Templates', 'word', 'Ready-to-send guest review templates for every scenario.'],
  ['Damage Claims', 'form', 'Document and file damage claims the right way.'],
  ['Cancellation Policies', 'pdf', 'Choose and communicate a policy that fits your risk.'],
];

const operations: Def[] = [
  ['Cleaning SOP', 'pdf', 'A repeatable standard operating procedure for spotless turnovers.'],
  ['Turnover Checklist', 'checklist', 'Never miss a step between guests.'],
  ['Maintenance Checklist', 'checklist', 'Routine checks that keep your property in top shape.'],
  ['Inventory Tracking', 'excel', 'Track supplies and reorder before you run out.'],
  ['Vendor Contacts', 'excel', 'A single place for cleaners, handymen, and emergency pros.'],
  ['Seasonal Maintenance', 'checklist', 'Quarterly tasks to protect your investment year-round.'],
  ['Inspection Forms', 'form', 'Standardized pre- and post-stay inspection forms.'],
  ['Emergency Procedures', 'pdf', 'Step-by-step responses for the situations that matter.'],
];

const safety: Def[] = [
  ['Guest Red Flags', 'lesson', 'Warning signs to watch for in inquiries and bookings.', 6],
  ['Party Prevention', 'lesson', 'Practical tactics that stop unauthorized parties.', 7],
  ['Chargeback Scams', 'lesson', 'Recognize and defend against payment fraud.', 6],
  ['Identity Verification', 'pdf', 'Verify guests without violating their privacy.'],
  ['Security Cameras', 'pdf', 'Where cameras are allowed — and where they never are.'],
  ['Noise Monitoring', 'pdf', 'Privacy-safe noise sensors that prevent problems.'],
  ['Emergency Contacts', 'form', 'A printable emergency contact sheet for your property.'],
  ['Fire Safety', 'checklist', 'Detectors, extinguishers, exits, and escape plans.'],
  ['Insurance Claims', 'lesson', 'File a claim that actually gets paid.', 6],
  ['Incident Reports', 'form', 'Document incidents thoroughly and consistently.'],
];

const finance: Def[] = [
  ['Startup Cost Calculator', 'calculator', 'Add up everything it takes to open your doors.'],
  ['Revenue Calculator', 'calculator', 'Project nightly, monthly, and annual revenue.'],
  ['Expense Tracker', 'calculator', 'Categorize and total your operating costs.'],
  ['Monthly Profit Tracker', 'calculator', 'See profit at a glance, month over month.'],
  ['Occupancy Calculator', 'calculator', 'Turn booked nights into an occupancy rate.'],
  ['ROI Calculator', 'calculator', 'Measure the return on your rental investment.'],
  ['Tax Preparation Checklist', 'checklist', 'Gather everything your accountant will ask for.'],
];

const CATEGORY_DEFS: Record<string, { catId: string; defs: Def[] }> = {
  'getting-started': { catId: 'cat-getting-started', defs: gettingStarted },
  'property-setup': { catId: 'cat-property-setup', defs: propertySetup },
  'guest-management': { catId: 'cat-guest-management', defs: guestManagement },
  operations: { catId: 'cat-operations', defs: operations },
  safety: { catId: 'cat-safety', defs: safety },
  finance: { catId: 'cat-finance', defs: finance },
};

// ---------------------------------------------------------------------------
// Content generation
// ---------------------------------------------------------------------------

const DOWNLOADABLE: ResourceType[] = ['pdf', 'excel', 'word', 'checklist', 'form', 'canva'];

const fileTypeFor: Partial<Record<ResourceType, string>> = {
  pdf: 'PDF',
  excel: 'XLSX',
  word: 'DOCX',
  checklist: 'PDF',
  form: 'PDF',
  canva: 'Canva',
};

function buildContent(title: string, type: ResourceType, blurb?: string): string {
  const intro = blurb ? `${blurb}\n\n` : '';
  if (type === 'checklist') {
    return (
      `# ${title}\n\n${intro}Work through every item below. Check them off as you go — ` +
      `and duplicate this list for each property you manage.\n\n` +
      `- [ ] Review the essentials for this area\n` +
      `- [ ] Confirm quantities for your guest capacity\n` +
      `- [ ] Note any items that need reordering\n` +
      `- [ ] Photograph the finished result for your records\n` +
      `- [ ] Add anything specific to your property\n\n` +
      `> Tip: Bookmark this checklist so it is one click away on every turnover.`
    );
  }
  if (type === 'calculator') {
    return (
      `# ${title}\n\n${intro}This interactive tool does the math for you. ` +
      `Enter your numbers and BNB Titbits calculates the result instantly. ` +
      `Nothing is stored on our servers — the calculation runs entirely in your browser.`
    );
  }
  if (DOWNLOADABLE.includes(type)) {
    return (
      `# ${title}\n\n${intro}Download the editable ${fileTypeFor[type] ?? 'file'} template, ` +
      `then customise it for your property. Reuse it for every booking to stay consistent ` +
      `and professional.\n\n**What's inside**\n\n` +
      `- A proven, ready-to-use structure\n` +
      `- Placeholders you simply fill in\n` +
      `- Notes on how top hosts use it`
    );
  }
  // Lessons / articles
  return (
    `# ${title}\n\n${intro}## Why this matters\n\n` +
    `Getting this right early saves time, money, and stress later. Below is the practical, ` +
    `no-fluff version experienced hosts wish they had on day one.\n\n` +
    `## Key points\n\n` +
    `1. Start with the outcome you want, then work backwards.\n` +
    `2. Focus on the few decisions that drive most of the results.\n` +
    `3. Document your process so it is repeatable.\n\n` +
    `## Common mistakes to avoid\n\n` +
    `- Skipping the boring-but-critical legal and safety steps.\n` +
    `- Copying another host without adapting to your market.\n` +
    `- Under-investing in the guest's first impression.\n\n` +
    `## Next steps\n\n` +
    `Pair this lesson with the related checklists and templates in BNB Titbits to put it into action today.`
  );
}

function buildResources(): Resource[] {
  const out: Resource[] = [];
  const baseDate = Date.parse('2026-01-01T00:00:00Z');
  let globalIndex = 0;

  for (const [slug, { catId, defs }] of Object.entries(CATEGORY_DEFS)) {
    defs.forEach(([title, type, blurb, minutes], i) => {
      const resourceSlug = slugify(title);
      const downloadable = DOWNLOADABLE.includes(type);
      out.push({
        id: `res-${slug}-${resourceSlug}`,
        category_id: catId,
        category_slug: slug,
        slug: resourceSlug,
        title,
        description: blurb ?? '',
        type,
        content: buildContent(title, type, blurb),
        file_url: downloadable ? '#generated' : undefined,
        file_type: fileTypeFor[type],
        duration: minutes,
        tags: [slug],
        sort_order: i + 1,
        is_published: true,
        // Stagger created_at so "Recently added" ordering is meaningful.
        created_at: new Date(baseDate + globalIndex++ * 36e5).toISOString(),
      });
    });
  }
  return out;
}

export const RESOURCES: Resource[] = buildResources();
