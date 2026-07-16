import * as Lucide from 'lucide-react';
import type { LucideProps } from 'lucide-react';

/**
 * Resolve a lucide-react icon by name so icons can be stored as plain strings
 * in content data. Falls back to a neutral dot icon for unknown names.
 */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = (Lucide as unknown as Record<string, React.ComponentType<LucideProps>>)[name];
  const Fallback = Lucide.Circle;
  const Resolved = Cmp ?? Fallback;
  return <Resolved {...props} />;
}
