import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard, FolderTree, Users, CreditCard, Megaphone, LogOut } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Content', to: '/admin/content', icon: FolderTree },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard },
  { label: 'Announcements', to: '/admin/announcements', icon: Megaphone },
];

export function AdminLayout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-navy-100 dark:bg-navy-950">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-navy-200 bg-white dark:border-navy-800 dark:bg-navy-900 lg:flex">
        <div className="flex h-16 items-center border-b border-navy-100 px-4 dark:border-navy-800">
          <Logo />
        </div>
        <div className="px-4 pt-4">
          <span className="badge bg-gold-100 text-gold-700 dark:bg-gold-900/30 dark:text-gold-300">
            Admin Console
          </span>
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-navy-800 text-white dark:bg-gold-400 dark:text-navy-950'
                    : 'text-navy-600 hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800',
                )
              }
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-1 border-t border-navy-100 p-3 dark:border-navy-800">
          <Link to="/app" className="btn-ghost w-full justify-start">
            <ArrowLeft className="h-4 w-4" /> Back to app
          </Link>
          <button
            onClick={async () => {
              await signOut();
              navigate('/');
            }}
            className="btn-ghost w-full justify-start"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy-200 bg-white/80 px-4 backdrop-blur-md dark:border-navy-800 dark:bg-navy-900/80 sm:px-6">
          <div className="flex items-center gap-3 lg:hidden">
            <Logo />
          </div>
          <div className="hidden lg:block">
            <h1 className="font-display text-lg font-bold text-navy-900 dark:text-white">
              Admin
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/app" className="btn-outline lg:hidden">
              <ArrowLeft className="h-4 w-4" /> App
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Mobile admin tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-navy-200 bg-white px-3 py-2 dark:border-navy-800 dark:bg-navy-900 lg:hidden">
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium',
                  isActive
                    ? 'bg-navy-800 text-white dark:bg-gold-400 dark:text-navy-950'
                    : 'text-navy-600 dark:text-navy-300',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <main className="container-page py-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
