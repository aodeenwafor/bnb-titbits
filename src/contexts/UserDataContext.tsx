import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from './AuthContext';
import * as userData from '@/services/userData';

/**
 * Reactive per-user state (bookmarks, completed progress, downloads) shared
 * across the member area so toggling a bookmark or completing a lesson updates
 * everywhere instantly.
 */
interface UserDataContextValue {
  bookmarks: Set<string>;
  completed: Set<string>;
  downloads: Set<string>;
  ready: boolean;
  isBookmarked: (resourceId: string) => boolean;
  toggleBookmark: (resourceId: string) => Promise<void>;
  isCompleted: (resourceId: string) => boolean;
  toggleCompleted: (resourceId: string) => Promise<void>;
  markDownloaded: (resourceId: string) => Promise<void>;
}

const UserDataContext = createContext<UserDataContextValue | undefined>(undefined);

export function UserDataProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const userId = profile?.id;

  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [downloads, setDownloads] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!userId) {
      setBookmarks(new Set());
      setCompleted(new Set());
      setDownloads(new Set());
      setReady(false);
      return;
    }
    let active = true;
    (async () => {
      const [b, c, d] = await Promise.all([
        userData.getBookmarks(userId),
        userData.getCompleted(userId),
        userData.getDownloads(userId),
      ]);
      if (!active) return;
      setBookmarks(new Set(b));
      setCompleted(new Set(c));
      setDownloads(new Set(d));
      setReady(true);
    })();
    return () => {
      active = false;
    };
  }, [userId]);

  const toggleBookmark = useCallback(
    async (resourceId: string) => {
      if (!userId) return;
      const added = await userData.toggleBookmark(userId, resourceId);
      setBookmarks((prev) => {
        const next = new Set(prev);
        if (added) next.add(resourceId);
        else next.delete(resourceId);
        return next;
      });
    },
    [userId],
  );

  const toggleCompleted = useCallback(
    async (resourceId: string) => {
      if (!userId) return;
      const willComplete = !completed.has(resourceId);
      await userData.setCompleted(userId, resourceId, willComplete);
      setCompleted((prev) => {
        const next = new Set(prev);
        if (willComplete) next.add(resourceId);
        else next.delete(resourceId);
        return next;
      });
    },
    [userId, completed],
  );

  const markDownloaded = useCallback(
    async (resourceId: string) => {
      if (!userId) return;
      await userData.recordDownload(userId, resourceId);
      setDownloads((prev) => new Set(prev).add(resourceId));
    },
    [userId],
  );

  const value: UserDataContextValue = {
    bookmarks,
    completed,
    downloads,
    ready,
    isBookmarked: (id) => bookmarks.has(id),
    toggleBookmark,
    isCompleted: (id) => completed.has(id),
    toggleCompleted,
    markDownloaded,
  };

  return <UserDataContext.Provider value={value}>{children}</UserDataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUserData(): UserDataContextValue {
  const ctx = useContext(UserDataContext);
  if (!ctx) throw new Error('useUserData must be used within UserDataProvider');
  return ctx;
}
