import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-7xl font-extrabold text-gold-400">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-navy-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-navy-500 dark:text-navy-400">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <Home className="h-4 w-4" /> Back home
      </Link>
    </div>
  );
}
