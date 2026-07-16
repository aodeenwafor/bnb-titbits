import { useState } from 'react';
import { BadgeCheck, Bell, KeyRound, User } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import type { NotificationPrefs } from '@/lib/types';
import { BRAND } from '@/lib/config';
import { formatDate, formatPrice } from '@/lib/utils';

export function ProfilePage() {
  const { profile, updateProfile, updatePassword } = useAuth();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const [prefs, setPrefs] = useState<NotificationPrefs>(
    profile?.notification_prefs ?? {
      product_updates: true,
      new_content: true,
      announcements: true,
    },
  );

  if (!profile) return null;

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile({ full_name: fullName, email });
      toast('Profile updated', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Could not update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) return toast('Password must be at least 6 characters', 'error');
    if (password !== confirm) return toast('Passwords do not match', 'error');
    setSavingPw(true);
    try {
      await updatePassword(password);
      setPassword('');
      setConfirm('');
      toast('Password changed', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Could not change password', 'error');
    } finally {
      setSavingPw(false);
    }
  };

  const togglePref = async (key: keyof NotificationPrefs) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    await updateProfile({ notification_prefs: next });
    toast('Notification preferences saved', 'success');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Profile" description="Manage your account and preferences." icon={<User className="h-5 w-5" />} />

      {/* Membership */}
      <section className="card overflow-hidden">
        <div className="flex items-center gap-4 bg-navy-900 px-6 py-5 text-white dark:bg-navy-950">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-400 text-navy-950">
            <BadgeCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-lg font-bold">Lifetime Member</p>
            <p className="text-sm text-navy-300">Member since {formatDate(profile.created_at)}</p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            Active
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-4 p-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-navy-400">Plan</dt>
            <dd className="font-semibold text-navy-900 dark:text-white">Lifetime Access</dd>
          </div>
          <div>
            <dt className="text-navy-400">Amount paid</dt>
            <dd className="font-semibold text-navy-900 dark:text-white">{formatPrice(BRAND.price)}</dd>
          </div>
          <div>
            <dt className="text-navy-400">Renewal</dt>
            <dd className="font-semibold text-navy-900 dark:text-white">Never — one-time</dd>
          </div>
        </dl>
      </section>

      {/* Account details */}
      <section className="card p-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-navy-900 dark:text-white">
          <User className="h-4.5 w-4.5 text-gold-500" /> Account details
        </h2>
        <form onSubmit={saveProfile} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="fullName">Full name</label>
              <input id="fullName" className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <button type="submit" disabled={savingProfile} className="btn-primary">
            {savingProfile ? <Spinner /> : 'Save changes'}
          </button>
        </form>
      </section>

      {/* Password */}
      <section className="card p-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-navy-900 dark:text-white">
          <KeyRound className="h-4.5 w-4.5 text-gold-500" /> Change password
        </h2>
        <form onSubmit={changePassword} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="pw">New password</label>
              <input id="pw" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
            </div>
            <div>
              <label className="label" htmlFor="pwc">Confirm password</label>
              <input id="pwc" type="password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
            </div>
          </div>
          <button type="submit" disabled={savingPw} className="btn-primary">
            {savingPw ? <Spinner /> : 'Update password'}
          </button>
        </form>
      </section>

      {/* Notifications */}
      <section className="card p-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-navy-900 dark:text-white">
          <Bell className="h-4.5 w-4.5 text-gold-500" /> Notifications
        </h2>
        <div className="space-y-1">
          {([
            ['product_updates', 'Product updates', 'News about BNB Titbits improvements.'],
            ['new_content', 'New content', 'Get notified when new resources are added.'],
            ['announcements', 'Announcements', 'Platform-wide announcements from the team.'],
          ] as const).map(([key, label, desc]) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-xl px-2 py-3 hover:bg-navy-50 dark:hover:bg-navy-800/50"
            >
              <div>
                <p className="text-sm font-medium text-navy-900 dark:text-white">{label}</p>
                <p className="text-xs text-navy-500 dark:text-navy-400">{desc}</p>
              </div>
              <button
                type="button"
                onClick={() => togglePref(key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  prefs[key] ? 'bg-gold-400' : 'bg-navy-200 dark:bg-navy-700'
                }`}
                role="switch"
                aria-checked={prefs[key]}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    prefs[key] ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
