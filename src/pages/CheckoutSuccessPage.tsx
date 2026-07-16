import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, PartyPopper } from 'lucide-react';
import { LoadingScreen } from '@/components/ui/Spinner';
import { useAuth } from '@/contexts/AuthContext';
import { confirmSession, stripeReady } from '@/services/stripe';

export function CheckoutSuccessPage() {
  const [params] = useSearchParams();
  const { refresh, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [verifying, setVerifying] = useState(stripeReady);

  useEffect(() => {
    let active = true;
    (async () => {
      if (stripeReady) {
        const sessionId = params.get('session_id');
        if (sessionId) await confirmSession(sessionId);
      }
      await refresh();
      if (active) setVerifying(false);
    })();
    return () => {
      active = false;
    };
  }, [params, refresh]);

  if (verifying) return <LoadingScreen label="Confirming your payment…" />;

  return (
    <div className="container-page flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <div className="w-full max-w-md text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gold-100 text-gold-600 dark:bg-gold-900/30">
          <PartyPopper className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-bold text-navy-900 dark:text-white">
          You’re in! 🎉
        </h1>
        <p className="mt-3 text-navy-500 dark:text-navy-400">
          Your lifetime access is active. Everything you need to launch and run a successful
          short-term rental is now unlocked.
        </p>
        {isAuthenticated ? (
          <button onClick={() => navigate('/app')} className="btn-gold mt-8 px-7 py-3 text-base">
            Go to Dashboard <ArrowRight className="h-5 w-5" />
          </button>
        ) : (
          <Link to="/login" className="btn-gold mt-8 px-7 py-3 text-base">
            Log in to continue <ArrowRight className="h-5 w-5" />
          </Link>
        )}
      </div>
    </div>
  );
}
