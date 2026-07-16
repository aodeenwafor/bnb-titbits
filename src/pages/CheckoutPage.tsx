import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { createCheckoutSession, stripeReady } from '@/services/stripe';
import { grantLifetimeAccess } from '@/services/auth';
import { BRAND, isDemoMode } from '@/lib/config';
import { formatPrice } from '@/lib/utils';

const INCLUDED = [
  'Every guide, checklist & template',
  'All video tutorials + progress tracking',
  'Financial calculators & trackers',
  'Downloadable PDFs & spreadsheets',
  'Bookmarks synced to your account',
  'All future updates — forever',
];

export function CheckoutPage() {
  const { profile, isAuthenticated, hasAccess, refresh } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      setEmail(profile.email);
      setFullName(profile.full_name);
    }
  }, [profile]);

  useEffect(() => {
    if (hasAccess) navigate('/app', { replace: true });
  }, [hasAccess, navigate]);

  const onPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (stripeReady) {
        const url = await createCheckoutSession({ email, fullName });
        if (url) {
          window.location.href = url;
          return;
        }
        throw new Error('Could not start checkout. Please try again.');
      }
      // Demo mode: simulate a successful one-time payment.
      await new Promise((r) => setTimeout(r, 900));
      await grantLifetimeAccess(email, fullName);
      await refresh();
      toast('Payment successful — lifetime access granted!', 'success');
      navigate('/checkout/success', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        {/* Summary */}
        <div className="card overflow-hidden">
          <div className="bg-navy-900 px-8 py-8 text-white dark:bg-navy-950">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Lifetime Access
            </p>
            <div className="mt-3 flex items-end gap-2">
              <span className="font-display text-5xl font-extrabold">{formatPrice(BRAND.price)}</span>
              <span className="mb-1.5 text-sm text-navy-300">one-time</span>
            </div>
            <p className="mt-2 text-sm text-navy-300">No subscription. Pay once, keep forever.</p>
          </div>
          <div className="p-8">
            <ul className="space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-700 dark:text-navy-200">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment */}
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">
            Complete your purchase
          </h1>
          <p className="mt-1.5 text-sm text-navy-500 dark:text-navy-400">
            {isAuthenticated
              ? 'Unlock your dashboard with a single payment.'
              : 'We’ll create your account automatically after payment.'}
          </p>

          <form onSubmit={onPay} className="card mt-6 space-y-4 p-6">
            {!isAuthenticated && (
              <div>
                <label className="label" htmlFor="name">Full name</label>
                <input
                  id="name"
                  required
                  className="input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jordan Rivera"
                />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                readOnly={isAuthenticated}
                className="input read-only:opacity-70"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            <button type="submit" disabled={loading} className="btn-gold w-full py-3 text-base">
              {loading ? <Spinner /> : <><Lock className="h-4 w-4" /> Pay {formatPrice(BRAND.price)}</>}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-navy-400">
              <ShieldCheck className="h-4 w-4" />
              {stripeReady ? 'Secure checkout powered by Stripe.' : 'Demo checkout — no real charge is made.'}
            </p>
          </form>

          {!isAuthenticated && (
            <p className="mt-4 text-center text-sm text-navy-500 dark:text-navy-400">
              Already purchased?{' '}
              <Link to="/login" className="font-semibold text-gold-600 hover:text-gold-500">
                Log in
              </Link>
            </p>
          )}

          {isDemoMode && (
            <p className="mt-4 rounded-xl border border-gold-200 bg-gold-50 p-3 text-center text-xs text-gold-800 dark:border-gold-800 dark:bg-gold-900/20 dark:text-gold-200">
              Demo mode simulates a successful payment and grants access instantly.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
