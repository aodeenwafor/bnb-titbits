import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { BRAND } from '@/lib/config';

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Pricing', href: '/#pricing' },
];

export function MarketingLayout() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Section anchors (e.g. "/#features") must scroll to the section rather than
  // navigate — otherwise, under hash routing or when the app is opened as a
  // local file, the browser treats the leading "/" as a path and leaves the app.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      // Only intercept in-page section anchors ("#features", "/#pricing").
      // Router links render as "#/login", "#/checkout" — the slash right after
      // "#" excludes them so real navigation is never hijacked.
      const match = href.match(/^\/?#([^/].*)$/);
      if (!match) return;
      e.preventDefault();
      const el = document.getElementById(match[1]);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setOpen(false);
      } else {
        navigate('/');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-navy-50 dark:bg-navy-950">
      <header className="sticky top-0 z-40 border-b border-navy-100/80 bg-navy-50/80 backdrop-blur-md dark:border-navy-800/80 dark:bg-navy-950/80">
        <div className="container-page flex h-16 items-center justify-between">
          <Logo showTagline />
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy-600 transition-colors hover:bg-navy-100 hover:text-navy-900 dark:text-navy-300 dark:hover:bg-navy-800 dark:hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link to="/app" className="btn-primary hidden sm:inline-flex">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost hidden sm:inline-flex">
                  Log in
                </Link>
                <Link to="/checkout" className="btn-gold hidden sm:inline-flex">
                  Buy Access
                </Link>
              </>
            )}
            <button
              className="btn-outline px-2.5 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-navy-100 bg-navy-50 lg:hidden dark:border-navy-800 dark:bg-navy-950">
            <div className="container-page flex flex-col gap-1 py-3">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-navy-700 hover:bg-navy-100 dark:text-navy-200 dark:hover:bg-navy-800"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex gap-2">
                {isAuthenticated ? (
                  <button onClick={() => navigate('/app')} className="btn-primary flex-1">
                    Dashboard
                  </button>
                ) : (
                  <>
                    <button onClick={() => navigate('/login')} className="btn-outline flex-1">
                      Log in
                    </button>
                    <button onClick={() => navigate('/checkout')} className="btn-gold flex-1">
                      Buy Access
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-navy-100 bg-white dark:border-navy-800 dark:bg-navy-900">
        <div className="container-page grid gap-8 py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo showTagline />
            <p className="mt-4 max-w-sm text-sm text-navy-500 dark:text-navy-400">
              The premium knowledge hub for short-term rental hosts. Guides, templates,
              checklists, calculators, and videos — lifetime access, one payment.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-navy-900 dark:text-white">Product</h4>
            <ul className="space-y-2 text-sm text-navy-500 dark:text-navy-400">
              <li><a href="/#features" className="hover:text-navy-900 dark:hover:text-white">Features</a></li>
              <li><a href="/#pricing" className="hover:text-navy-900 dark:hover:text-white">Pricing</a></li>
              <li><a href="/#faq" className="hover:text-navy-900 dark:hover:text-white">FAQ</a></li>
              <li><Link to="/login" className="hover:text-navy-900 dark:hover:text-white">Log in</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-navy-900 dark:text-white">Company</h4>
            <ul className="space-y-2 text-sm text-navy-500 dark:text-navy-400">
              <li><a href={`mailto:${BRAND.supportEmail}`} className="hover:text-navy-900 dark:hover:text-white">Support</a></li>
              <li><span className="cursor-default">Privacy</span></li>
              <li><span className="cursor-default">Terms</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-100 py-6 dark:border-navy-800">
          <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-navy-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <p>Independent resource for the short-term rental industry. Not affiliated with any booking platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
