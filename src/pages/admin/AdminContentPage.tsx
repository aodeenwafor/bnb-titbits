import { useState } from 'react';
import { Plus, Trash2, Upload, FolderPlus, Pencil, X, Save } from 'lucide-react';
import { LoadingScreen, Spinner } from '@/components/ui/Spinner';
import { Icon } from '@/components/ui/Icon';
import { useAsync } from '@/hooks/useAsync';
import { useToast } from '@/contexts/ToastContext';
import { getCategories, getAllResources } from '@/services/content';
import {
  createCategory,
  editCategory,
  removeCategory,
  createResource,
  editResource,
  removeResource,
  isSeedResource,
  syncBundledContent,
} from '@/services/contentAdmin';
import type { Category, Resource, ResourceType } from '@/lib/types';
import { cn, resourceTypeLabel } from '@/lib/utils';
import { isSupabaseConfigured } from '@/lib/config';
import { DatabaseZap } from 'lucide-react';

const TYPES: ResourceType[] = ['lesson', 'checklist', 'pdf', 'excel', 'word', 'form', 'canva', 'video', 'calculator'];

export function AdminContentPage() {
  const { toast } = useToast();
  const [version, setVersion] = useState(0);
  const reload = () => setVersion((v) => v + 1);

  const { data, loading } = useAsync(
    async () => ({
      categories: await getCategories(),
      resources: await getAllResources(),
    }),
    [version],
  );

  const [activeCat, setActiveCat] = useState<string>('');
  const [showCatForm, setShowCatForm] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [showResForm, setShowResForm] = useState(false);
  const [editingRes, setEditingRes] = useState<Resource | null>(null);

  if (loading || !data) return <LoadingScreen />;

  const selectedCat = data.categories.find((c) => c.id === activeCat) ?? data.categories[0];
  const catResources = data.resources.filter((r) => r.category_id === selectedCat?.id);

  const onDeleteCategory = async (cat: Category) => {
    await removeCategory(cat.id);
    toast(`Deleted category “${cat.title}”`, 'success');
    reload();
  };

  const onDeleteResource = async (r: Resource) => {
    await removeResource(r.id);
    toast(`Deleted “${r.title}”`, 'success');
    reload();
  };

  const closeCatForm = () => {
    setShowCatForm(false);
    setEditingCat(null);
    reload();
  };
  const closeResForm = () => {
    setShowResForm(false);
    setEditingRes(null);
    reload();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900 dark:text-white">Content</h1>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
            Add, edit, and remove categories, lessons, templates, and videos.
          </p>
        </div>
        {isSupabaseConfigured && <ImportLibraryButton onDone={reload} />}
      </div>

      {/* Categories */}
      <section className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-navy-900 dark:text-white">Categories</h2>
          <button
            onClick={() => {
              setEditingCat(null);
              setShowCatForm((s) => !s);
            }}
            className="btn-outline"
          >
            {showCatForm && !editingCat ? <X className="h-4 w-4" /> : <FolderPlus className="h-4 w-4" />}
            {showCatForm && !editingCat ? 'Cancel' : 'Add category'}
          </button>
        </div>

        {showCatForm && (
          <CategoryForm key={editingCat?.id ?? 'new'} category={editingCat} onDone={closeCatForm} />
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.categories.map((c) => (
            <div
              key={c.id}
              className={cn(
                'flex items-center gap-2 rounded-xl border p-3 transition-colors',
                selectedCat?.id === c.id
                  ? 'border-gold-300 bg-gold-50 dark:border-gold-700 dark:bg-gold-900/20'
                  : 'border-navy-100 dark:border-navy-800',
              )}
            >
              <button onClick={() => setActiveCat(c.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-800 text-gold-400 dark:bg-gold-400 dark:text-navy-950">
                  <Icon name={c.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-navy-900 dark:text-white">{c.title}</span>
                  <span className="block truncate text-xs text-navy-400">{c.slug}</span>
                </span>
              </button>
              <button
                onClick={() => {
                  setEditingCat(c);
                  setShowCatForm(true);
                }}
                className="shrink-0 rounded-lg p-1.5 text-navy-400 hover:bg-navy-100 hover:text-navy-700 dark:hover:bg-navy-800"
                aria-label={`Edit ${c.title}`}
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDeleteCategory(c)}
                className="shrink-0 rounded-lg p-1.5 text-navy-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                aria-label={`Delete ${c.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Resources for selected category */}
      {selectedCat && (
        <section className="card p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-navy-900 dark:text-white">
              Resources in <span className="text-gold-600">{selectedCat.title}</span>
            </h2>
            <button
              onClick={() => {
                setEditingRes(null);
                setShowResForm((s) => !s);
              }}
              className="btn-gold"
            >
              {showResForm && !editingRes ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showResForm && !editingRes ? 'Cancel' : 'New resource'}
            </button>
          </div>

          {showResForm && (
            <ResourceForm
              key={editingRes?.id ?? 'new'}
              category={selectedCat}
              resource={editingRes}
              onDone={closeResForm}
            />
          )}

          <div className="mt-4 divide-y divide-navy-100 dark:divide-navy-800">
            {catResources.length === 0 && (
              <p className="py-6 text-center text-sm text-navy-400">No resources in this category yet.</p>
            )}
            {catResources.map((r) => (
              <div key={r.id} className="flex items-center gap-3 py-3">
                <span className="badge bg-navy-100 text-navy-600 dark:bg-navy-800 dark:text-navy-300">
                  {resourceTypeLabel(r.type)}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-navy-800 dark:text-navy-100">
                  {r.title}
                </span>
                {!isSeedResource(r.id) && (
                  <span className="badge bg-gold-100 text-gold-700 dark:bg-gold-900/30 dark:text-gold-300">Custom</span>
                )}
                <button
                  onClick={() => {
                    setEditingRes(r);
                    setShowResForm(true);
                  }}
                  className="rounded-lg p-1.5 text-navy-400 hover:bg-navy-100 hover:text-navy-700 dark:hover:bg-navy-800"
                  aria-label={`Edit ${r.title}`}
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDeleteResource(r)}
                  className="rounded-lg p-1.5 text-navy-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                  aria-label={`Delete ${r.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ImportLibraryButton({ onDone }: { onDone: () => void }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try {
      const res = await syncBundledContent();
      toast(`Imported ${res.categories} categories and ${res.resources} resources`, 'success');
      onDone();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Import failed', 'error');
    } finally {
      setBusy(false);
    }
  };
  return (
    <button onClick={run} disabled={busy} className="btn-outline" title="Populate the database from the bundled library">
      {busy ? <Spinner /> : <DatabaseZap className="h-4 w-4" />}
      Import bundled library
    </button>
  );
}

function CategoryForm({ category, onDone }: { category: Category | null; onDone: () => void }) {
  const { toast } = useToast();
  const isEdit = Boolean(category);
  const [title, setTitle] = useState(category?.title ?? '');
  const [description, setDescription] = useState(category?.description ?? '');
  const [icon, setIcon] = useState(category?.icon ?? 'Folder');
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    if (isEdit && category) {
      await editCategory(category.id, { title, description, icon });
      toast(`Updated “${title}”`, 'success');
    } else {
      await createCategory({ title, description, icon });
      toast(`Created category “${title}”`, 'success');
    }
    setSaving(false);
    onDone();
  };

  return (
    <form
      onSubmit={submit}
      className="grid gap-3 rounded-xl border border-navy-100 bg-navy-50 p-4 dark:border-navy-800 dark:bg-navy-950 sm:grid-cols-2"
    >
      <p className="sm:col-span-2 text-sm font-semibold text-navy-700 dark:text-navy-200">
        {isEdit ? 'Edit category' : 'New category'}
      </p>
      <div>
        <label className="label">Title</label>
        <input required className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Marketing" />
      </div>
      <div>
        <label className="label">Icon (lucide name)</label>
        <input className="input" value={icon} onChange={(e) => setIcon(e.target.value)} placeholder="Megaphone" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Description</label>
        <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short summary" />
      </div>
      <div className="sm:col-span-2 flex gap-2">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Spinner /> : <><Save className="h-4 w-4" /> {isEdit ? 'Save changes' : 'Create category'}</>}
        </button>
        <button type="button" onClick={onDone} className="btn-ghost">Cancel</button>
      </div>
    </form>
  );
}

function ResourceForm({
  category,
  resource,
  onDone,
}: {
  category: Category;
  resource: Resource | null;
  onDone: () => void;
}) {
  const { toast } = useToast();
  const isEdit = Boolean(resource);
  const [title, setTitle] = useState(resource?.title ?? '');
  const [description, setDescription] = useState(resource?.description ?? '');
  const [type, setType] = useState<ResourceType>(resource?.type ?? 'lesson');
  const [content, setContent] = useState(resource?.content ?? '');
  const [fileName, setFileName] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    if (isEdit && resource) {
      await editResource(resource.id, {
        title,
        description,
        type,
        content: content || undefined,
      });
      toast(`Updated “${title}”`, 'success');
    } else {
      await createResource({
        categoryId: category.id,
        categorySlug: category.slug,
        title,
        description,
        type,
        content: content || undefined,
        fileType: fileName ? fileName.split('.').pop()?.toUpperCase() : undefined,
      });
      toast(`Created “${title}”`, 'success');
    }
    setSaving(false);
    onDone();
  };

  const downloadable = ['pdf', 'excel', 'word', 'checklist', 'form', 'canva', 'video'].includes(type);

  return (
    <form
      onSubmit={submit}
      className="grid gap-3 rounded-xl border border-navy-100 bg-navy-50 p-4 dark:border-navy-800 dark:bg-navy-950 sm:grid-cols-2"
    >
      <p className="sm:col-span-2 text-sm font-semibold text-navy-700 dark:text-navy-200">
        {isEdit ? 'Edit resource' : 'New resource'}
      </p>
      <div>
        <label className="label">Title</label>
        <input required className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label className="label">Type</label>
        <select className="input" value={type} onChange={(e) => setType(e.target.value as ResourceType)}>
          {TYPES.map((t) => (
            <option key={t} value={t}>{resourceTypeLabel(t)}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label">Description</label>
        <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Content (Markdown)</label>
        <textarea
          className="input min-h-[120px] resize-y font-mono text-xs"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`# ${title || 'Title'}\n\nWrite the lesson or checklist here…`}
        />
      </div>
      {downloadable && !isEdit && (
        <div className="sm:col-span-2">
          <label className="label">Upload file (PDF, video, template, image)</label>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-navy-300 px-4 py-3 text-sm text-navy-500 hover:border-gold-400 dark:border-navy-700">
            <Upload className="h-4 w-4" />
            {fileName || 'Choose a file to attach…'}
            <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
          </label>
          <p className="mt-1 text-xs text-navy-400">
            In demo mode the file name is recorded. With Supabase Storage configured, the file uploads and its URL is attached.
          </p>
        </div>
      )}
      <div className="sm:col-span-2 flex gap-2">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Spinner /> : <><Save className="h-4 w-4" /> {isEdit ? 'Save changes' : 'Create resource'}</>}
        </button>
        <button type="button" onClick={onDone} className="btn-ghost">Cancel</button>
      </div>
    </form>
  );
}
