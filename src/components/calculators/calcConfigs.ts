/**
 * Config-driven finance calculators. Each calculator is a set of numeric inputs
 * plus a pure `compute` that returns labelled result rows. Adding a calculator
 * is a data change — the generic <CalculatorEmbed> renders any config.
 */
export interface CalcField {
  key: string;
  label: string;
  default: number;
  prefix?: string;
  suffix?: string;
  step?: number;
}

export interface CalcResult {
  label: string;
  value: string;
  highlight?: boolean;
  hint?: string;
}

export interface CalcConfig {
  fields: CalcField[];
  compute: (v: Record<string, number>) => CalcResult[];
}

const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    isFinite(n) ? n : 0,
  );
const pct = (n: number) => `${(isFinite(n) ? n : 0).toFixed(1)}%`;

export const CALCULATORS: Record<string, CalcConfig> = {
  'startup-cost-calculator': {
    fields: [
      { key: 'furniture', label: 'Furniture', default: 4000, prefix: '$' },
      { key: 'appliances', label: 'Appliances & electronics', default: 2500, prefix: '$' },
      { key: 'decor', label: 'Decor & staging', default: 1500, prefix: '$' },
      { key: 'supplies', label: 'Initial supplies & linens', default: 1200, prefix: '$' },
      { key: 'licensing', label: 'Licensing & permits', default: 500, prefix: '$' },
      { key: 'deposit', label: 'Security deposit / setup', default: 2000, prefix: '$' },
      { key: 'misc', label: 'Miscellaneous', default: 800, prefix: '$' },
    ],
    compute: (v) => {
      const total = v.furniture + v.appliances + v.decor + v.supplies + v.licensing + v.deposit + v.misc;
      return [
        { label: 'Total startup cost', value: money(total), highlight: true },
        { label: 'Recommended cash buffer (15%)', value: money(total * 0.15), hint: 'Set aside for surprises.' },
        { label: 'All-in to open', value: money(total * 1.15) },
      ];
    },
  },

  'revenue-calculator': {
    fields: [
      { key: 'nightlyRate', label: 'Average nightly rate', default: 150, prefix: '$' },
      { key: 'occupancy', label: 'Occupancy', default: 65, suffix: '%' },
      { key: 'cleaningFee', label: 'Cleaning fee per stay', default: 75, prefix: '$' },
      { key: 'avgStay', label: 'Average stay length (nights)', default: 3, suffix: 'nights' },
    ],
    compute: (v) => {
      const nightsPerMonth = 30 * (v.occupancy / 100);
      const staysPerMonth = v.avgStay > 0 ? nightsPerMonth / v.avgStay : 0;
      const monthly = v.nightlyRate * nightsPerMonth + staysPerMonth * v.cleaningFee;
      return [
        { label: 'Booked nights / month', value: nightsPerMonth.toFixed(1) },
        { label: 'Monthly revenue', value: money(monthly), highlight: true },
        { label: 'Annual revenue', value: money(monthly * 12) },
      ];
    },
  },

  'expense-tracker': {
    fields: [
      { key: 'mortgage', label: 'Mortgage / rent', default: 1800, prefix: '$' },
      { key: 'utilities', label: 'Utilities & internet', default: 300, prefix: '$' },
      { key: 'cleaning', label: 'Cleaning', default: 400, prefix: '$' },
      { key: 'supplies', label: 'Supplies & restocking', default: 150, prefix: '$' },
      { key: 'insurance', label: 'Insurance', default: 120, prefix: '$' },
      { key: 'management', label: 'Management & software', default: 200, prefix: '$' },
      { key: 'other', label: 'Other', default: 100, prefix: '$' },
    ],
    compute: (v) => {
      const monthly = v.mortgage + v.utilities + v.cleaning + v.supplies + v.insurance + v.management + v.other;
      return [
        { label: 'Monthly expenses', value: money(monthly), highlight: true },
        { label: 'Annual expenses', value: money(monthly * 12) },
      ];
    },
  },

  'monthly-profit-tracker': {
    fields: [
      { key: 'revenue', label: 'Monthly revenue', default: 4200, prefix: '$' },
      { key: 'expenses', label: 'Monthly expenses', default: 3070, prefix: '$' },
    ],
    compute: (v) => {
      const profit = v.revenue - v.expenses;
      const margin = v.revenue > 0 ? (profit / v.revenue) * 100 : 0;
      return [
        { label: 'Monthly profit', value: money(profit), highlight: true },
        { label: 'Profit margin', value: pct(margin) },
        { label: 'Annualized profit', value: money(profit * 12) },
      ];
    },
  },

  'occupancy-calculator': {
    fields: [
      { key: 'booked', label: 'Booked nights', default: 20, suffix: 'nights' },
      { key: 'available', label: 'Available nights', default: 30, suffix: 'nights' },
    ],
    compute: (v) => {
      const rate = v.available > 0 ? (v.booked / v.available) * 100 : 0;
      return [
        { label: 'Occupancy rate', value: pct(rate), highlight: true },
        { label: 'Vacant nights', value: `${Math.max(v.available - v.booked, 0)}` },
      ];
    },
  },

  'roi-calculator': {
    fields: [
      { key: 'annualProfit', label: 'Annual net profit', default: 13560, prefix: '$' },
      { key: 'investment', label: 'Total investment', default: 60000, prefix: '$' },
    ],
    compute: (v) => {
      const roi = v.investment > 0 ? (v.annualProfit / v.investment) * 100 : 0;
      const payback = v.annualProfit > 0 ? v.investment / v.annualProfit : 0;
      return [
        { label: 'Annual ROI', value: pct(roi), highlight: true },
        { label: 'Payback period', value: `${payback.toFixed(1)} years` },
      ];
    },
  },
};
