import { useState } from 'react';
import { Megaphone, Send, Trash2 } from 'lucide-react';
import { LoadingScreen, Spinner } from '@/components/ui/Spinner';
import { useAsync } from '@/hooks/useAsync';
import { useToast } from '@/contexts/ToastContext';
import { getAnnouncements, createAnnouncement, deleteAnnouncement } from '@/services/announcements';
import { formatDate } from '@/lib/utils';

export function AdminAnnouncementsPage() {
  const { toast } = useToast();
  const [version, setVersion] = useState(0);
  const { data, loading } = useAsync(() => getAnnouncements(), [version]);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await createAnnouncement(title, body);
    toast('Announcement sent to all members', 'success');
    setTitle('');
    setBody('');
    setSaving(false);
    setVersion((v) => v + 1);
  };

  const onDelete = async (id: string) => {
    await deleteAnnouncement(id);
    toast('Announcement deleted', 'success');
    setVersion((v) => v + 1);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Announcements</h1>
        <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
          Broadcast updates to every member.
        </p>
      </div>

      <form onSubmit={submit} className="card mb-8 space-y-4 p-6">
        <div>
          <label className="label">Title</label>
          <input required className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What's new?" />
        </div>
        <div>
          <label className="label">Message</label>
          <textarea
            required
            className="input min-h-[100px] resize-y"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share the details…"
          />
        </div>
        <button type="submit" disabled={saving} className="btn-gold">
          {saving ? <Spinner /> : <><Send className="h-4 w-4" /> Publish announcement</>}
        </button>
      </form>

      {loading || !data ? (
        <LoadingScreen />
      ) : (
        <div className="space-y-4">
          {data.map((a) => (
            <article key={a.id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="h-4 w-4 text-gold-500" />
                  <time className="text-xs font-medium text-navy-400">{formatDate(a.created_at)}</time>
                </div>
                <button
                  onClick={() => onDelete(a.id)}
                  className="rounded-lg p-1.5 text-navy-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                  aria-label="Delete announcement"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-1 font-semibold text-navy-900 dark:text-white">{a.title}</h3>
              <p className="mt-1 text-sm text-navy-600 dark:text-navy-300">{a.body}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
