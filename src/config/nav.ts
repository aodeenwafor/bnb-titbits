/** Sidebar navigation definition for the member dashboard. */
export interface NavItem {
  label: string;
  to: string;
  icon: string;
  end?: boolean;
}

export interface NavSection {
  heading?: string;
  items: NavItem[];
}

export const DASHBOARD_NAV: NavSection[] = [
  {
    items: [{ label: 'Dashboard', to: '/app', icon: 'LayoutDashboard', end: true }],
  },
  {
    heading: 'Learn',
    items: [
      { label: 'Getting Started', to: '/app/category/getting-started', icon: 'Rocket' },
      { label: 'Property Setup', to: '/app/category/property-setup', icon: 'Home' },
      { label: 'Guest Management', to: '/app/category/guest-management', icon: 'Users' },
      { label: 'Operations', to: '/app/category/operations', icon: 'Settings' },
      { label: 'Safety', to: '/app/category/safety', icon: 'ShieldCheck' },
      { label: 'Finance', to: '/app/category/finance', icon: 'Calculator' },
    ],
  },
  {
    heading: 'Library',
    items: [
      { label: 'Downloads', to: '/app/downloads', icon: 'Download' },
      { label: 'Videos', to: '/app/videos', icon: 'PlayCircle' },
      { label: 'Tools', to: '/app/tools', icon: 'Wrench' },
      { label: 'Resources', to: '/app/resources', icon: 'Sparkles' },
    ],
  },
  {
    heading: 'You',
    items: [
      { label: 'Bookmarks', to: '/app/bookmarks', icon: 'Bookmark' },
      { label: 'Announcements', to: '/app/announcements', icon: 'Megaphone' },
      { label: 'Profile', to: '/app/profile', icon: 'User' },
    ],
  },
];
