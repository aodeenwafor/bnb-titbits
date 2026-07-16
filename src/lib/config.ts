/**
 * Centralised runtime configuration.
 *
 * The app is designed to run with zero external services configured. When the
 * Supabase / Stripe environment variables are absent we transparently fall back
 * to DEMO MODE — bundled seed content plus a mock, in-memory auth session — so
 * every screen is fully explorable out of the box. Provide the variables in
 * `.env` to switch to the real backend.
 */

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? '';
export const STRIPE_LIFETIME_PRICE_ID = import.meta.env.VITE_STRIPE_LIFETIME_PRICE_ID ?? '';

/** True when a real Supabase backend is configured. */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** True when Stripe Checkout is wired up. */
export const isStripeConfigured = Boolean(STRIPE_PUBLISHABLE_KEY);

/**
 * DEMO MODE is active whenever there is no real backend. In this mode the app
 * serves seed content and simulates auth + payment so the product can be
 * evaluated without any accounts.
 */
export const isDemoMode = !isSupabaseConfigured;

export const BRAND = {
  name: 'BNB Titbits',
  tagline: 'Small Tips. Big Bookings.',
  price: 149,
  currency: 'USD',
  currencySymbol: '$',
  supportEmail: 'support@bnbtitbits.com',
} as const;
