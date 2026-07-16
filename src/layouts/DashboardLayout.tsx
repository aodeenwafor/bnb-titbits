import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Search, Shield, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { DASHBOARD_NAV } from '@/config/nav';
import { useAuth } from '@/contexts/AuthContext';
import { cn, initials } from '@/lib/utils';
import { isDemoMode } from '@/lib/config';

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { profile, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/app/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-navy-50 dark:bg-navy-950">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-navy-100 bg-white transition-transform dark:border-navy-800 dark:bg-navy-900 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-navy-100 px-4 dark:border-navy-800">
          <Logo />
          <button
            className="btn-ghost px-2 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {DASHBOARD_NAV.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
                  {section.heading}
                </p>
              )}
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-navy-800 text-white dark:bg-gold-400 dark:text-navy-950'
                            : 'text-navy-600 hover:bg-navy-100 hover:text-navy-900 dark:text-navy-300 dark:hover:bg-navy-800 dark:hover:text-white',
                        )
                      }
                    >
                      <Icon name={item.icon} className="h-4.5 w-4.5" />
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {isAdmin && (
            <div>
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
                Admin
              </p>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-gold-50 px-3 py-2 text-sm font-medium text-gold-700 hover:bg-gold-100 dark:bg-gold-900/20 dark:text-gold-300"
              >
                <Shield className="h-4.5 w-4.5" /> Admin Panel
              </Link>
            </div>
          )}
        </nav>

        <div className="border-t border-navy-100 p-3 dark:border-navy-800">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white dark:bg-gold-400 dark:text-navy-950">
              {initials(profile?.full_name ?? 'You')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-navy-900 dark:text-white">
                {profile?.full_name}
              </p>
              <p className="truncate text-xs text-navy-400">{profile?.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="btn-ghost px-2"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main column */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-navy-100 bg-navy-50/80 backdrop-blur-md dark:border-navy-800 dark:bg-navy-950/80">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button
              className="btn-outline px-2.5 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <form onSubmit={onSearch} className="relative flex-1 max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics, downloads, videos, templates…"
                className="input pl-9"
                aria-label="Search"
              />
            </form>
            <ThemeToggle />
          </div>
          {isDemoMode && (
            <div className="bg-gold-400/90 px-4 py-1 text-center text-[11px] font-semibold text-navy-950">
              Demo mode — data is stored locally in your browser. Connect Supabase & Stripe to go live.
            </div>
          )}
        </header>

        <main className="container-page py-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
