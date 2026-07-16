import { supabase } from '@/lib/supabase';
import {
  STRIPE_LIFETIME_PRICE_ID,
  isStripeConfigured,
  isSupabaseConfigured,
} from '@/lib/config';

/**
 * Stripe Checkout integration.
 *
 * Real mode: invokes the `create-checkout-session` Supabase Edge Function
 * (see supabase/functions), which creates a one-time Checkout Session on the
 * server using the secret key and returns its hosted URL. A companion
 * `stripe-webhook` function grants lifetime access when payment completes.
 *
 * Demo mode: no network calls — the caller simulates a successful payment and
 * provisions access locally.
 */

export interface CheckoutParams {
  email: string;
  fullName?: string;
}

export const stripeReady = isStripeConfigured && isSupabaseConfigured;

/**
 * Begin checkout. In real mode this returns the hosted Checkout URL to redirect
 * to. In demo mode it returns null and the caller handles the simulated flow.
 */
export async function createCheckoutSession(params: CheckoutParams): Promise<string | null> {
  if (!stripeReady || !supabase) return null;

  const { data, error } = await supabase.functions.invoke('create-checkout-session', {
    body: {
      priceId: STRIPE_LIFETIME_PRICE_ID,
      email: params.email,
      fullName: params.fullName,
      successUrl: `${window.location.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${window.location.origin}/checkout`,
    },
  });

  if (error) throw new Error(error.message);
  return (data as { url?: string })?.url ?? null;
}

/**
 * Confirm a completed session on return from Stripe (real mode). The webhook is
 * the source of truth for access; this is a best-effort confirmation for UX.
 */
export async function confirmSession(sessionId: string): Promise<boolean> {
  if (!stripeReady || !supabase) return true;
  const { data, error } = await supabase.functions.invoke('confirm-checkout-session', {
    body: { sessionId },
  });
  if (error) return false;
  return Boolean((data as { paid?: boolean })?.paid);
}
