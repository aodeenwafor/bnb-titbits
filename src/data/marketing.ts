/** Static marketing content for the landing page. */

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const FEATURES: Feature[] = [
  {
    icon: 'ClipboardCheck',
    title: 'Actionable Checklists',
    description: 'Room-by-room setup, turnovers, safety, and maintenance — nothing slips through the cracks.',
  },
  {
    icon: 'FileText',
    title: 'Done-For-You Templates',
    description: 'Messages, house rules, and forms you can copy, edit, and reuse for every guest.',
  },
  {
    icon: 'GraduationCap',
    title: 'Step-by-Step Guides',
    description: 'From licensing to pricing, learn what experienced hosts wish they knew on day one.',
  },
  {
    icon: 'Calculator',
    title: 'Built-In Calculators',
    description: 'Startup costs, revenue, occupancy, and ROI — run the numbers before you commit.',
  },
  {
    icon: 'PlayCircle',
    title: 'Video Library',
    description: 'Watch concise tutorials with progress tracking, organized by topic.',
  },
  {
    icon: 'Download',
    title: 'Downloadable Resources',
    description: 'PDFs, spreadsheets, and printables you own for life — updated as the industry changes.',
  },
];

export interface Step {
  title: string;
  description: string;
}

export const HOW_IT_WORKS: Step[] = [
  {
    title: 'Buy Lifetime Access',
    description: 'One simple payment. No subscriptions, no upsells, no expiry.',
  },
  {
    title: 'Explore the Library',
    description: 'Jump into guides, checklists, templates, videos, and calculators from your dashboard.',
  },
  {
    title: 'Launch & Grow',
    description: 'Put the resources to work, track your progress, and run a rental that guests love.',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Maya R.',
    role: 'First-time host, Austin',
    quote:
      'I went from overwhelmed to booked in three weeks. The setup checklists alone were worth the price.',
    rating: 5,
  },
  {
    name: 'Daniel K.',
    role: 'Two-property host, Denver',
    quote:
      'The turnover SOP and messaging templates saved me hours every single week. My reviews jumped, too.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    role: 'Property manager',
    quote:
      'I onboard new units using BNB Titbits as my playbook. Everything my team needs is in one place.',
    rating: 5,
  },
  {
    name: 'Tom & Elena',
    role: 'Vacation rental investors',
    quote:
      'The ROI and revenue calculators helped us pass on a bad deal and jump on a great one. Clarity, finally.',
    rating: 5,
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Is this really a one-time payment?',
    answer:
      'Yes. You pay once and get lifetime access to everything, including future updates and newly added resources — no subscription.',
  },
  {
    question: 'Who is BNB Titbits for?',
    answer:
      'First-time hosts, experienced hosts wanting to improve operations, property managers, and short-term rental investors.',
  },
  {
    question: 'Do I need any hosting experience?',
    answer:
      'Not at all. The Getting Started track walks you through every decision, and advanced material is there when you are ready.',
  },
  {
    question: 'Can I download the templates and checklists?',
    answer:
      'Absolutely. Downloadable PDFs, spreadsheets, and printables are yours to keep and customize for your property.',
  },
  {
    question: 'Is this affiliated with any booking platform?',
    answer:
      'No. BNB Titbits is independent. We focus on the short-term rental industry generally and never use any platform’s branding.',
  },
  {
    question: 'What if I have questions?',
    answer:
      'Reach out any time — our team is here to help you get the most from your membership.',
  },
];
