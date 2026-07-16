import { Fragment } from 'react';
import { cn } from '@/lib/utils';

/**
 * A tiny, dependency-free markdown renderer covering the subset used by our
 * content: headings, bold, blockquotes, checkbox lists, ordered/unordered
 * lists, and paragraphs. Kept intentionally small; swap for a full parser if
 * richer content is introduced later.
 */
export function MarkdownView({ markdown, className }: { markdown: string; className?: string }) {
  const lines = markdown.split('\n');
  const blocks: React.ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushList = (key: string) => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    blocks.push(
      <Tag
        key={key}
        className={cn(
          'my-3 space-y-1.5 pl-1 text-navy-700 dark:text-navy-300',
          list.ordered ? 'list-decimal pl-5' : 'list-none',
        )}
      >
        {list.items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            {renderListItem(item, list!.ordered)}
          </li>
        ))}
      </Tag>,
    );
    list = null;
  };

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    const key = `b-${idx}`;

    if (/^#{1,6}\s/.test(line)) {
      flushList(key + '-l');
      const level = line.match(/^#+/)![0].length;
      const text = line.replace(/^#+\s/, '');
      const cls =
        level === 1
          ? 'mt-1 mb-3 text-2xl font-bold text-navy-900 dark:text-white font-display'
          : level === 2
            ? 'mt-6 mb-2 text-lg font-bold text-navy-900 dark:text-white'
            : 'mt-4 mb-1 text-base font-semibold text-navy-800 dark:text-navy-100';
      blocks.push(
        <Fragment key={key}>{level === 1 ? <h1 className={cls}>{inline(text)}</h1> : level === 2 ? <h2 className={cls}>{inline(text)}</h2> : <h3 className={cls}>{inline(text)}</h3>}</Fragment>,
      );
      return;
    }

    if (/^>\s?/.test(line)) {
      flushList(key + '-l');
      blocks.push(
        <blockquote
          key={key}
          className="my-3 rounded-r-lg border-l-4 border-gold-400 bg-gold-50 px-4 py-2 text-sm text-navy-700 dark:bg-gold-900/20 dark:text-navy-200"
        >
          {inline(line.replace(/^>\s?/, ''))}
        </blockquote>,
      );
      return;
    }

    if (/^\d+\.\s/.test(line)) {
      if (!list || !list.ordered) {
        flushList(key + '-l');
        list = { ordered: true, items: [] };
      }
      list.items.push(line.replace(/^\d+\.\s/, ''));
      return;
    }

    if (/^[-*]\s/.test(line)) {
      if (!list || list.ordered) {
        flushList(key + '-l');
        list = { ordered: false, items: [] };
      }
      list.items.push(line.replace(/^[-*]\s/, ''));
      return;
    }

    flushList(key + '-l');
    if (line.trim() === '') return;
    blocks.push(
      <p key={key} className="my-2 leading-relaxed text-navy-700 dark:text-navy-300">
        {inline(line)}
      </p>,
    );
  });
  flushList('final');

  return <div className={cn('text-[15px]', className)}>{blocks}</div>;
}

function renderListItem(item: string, _ordered: boolean) {
  const checkbox = item.match(/^\[( |x)\]\s(.*)$/i);
  if (checkbox) {
    const checked = checkbox[1].toLowerCase() === 'x';
    return (
      <>
        <span
          className={cn(
            'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border',
            checked
              ? 'border-gold-400 bg-gold-400 text-navy-950'
              : 'border-navy-300 dark:border-navy-600',
          )}
        >
          {checked && <span className="text-[10px] leading-none">✓</span>}
        </span>
        <span>{inline(checkbox[2])}</span>
      </>
    );
  }
  return (
    <>
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
      <span>{inline(item)}</span>
    </>
  );
}

/** Inline bold rendering. */
function inline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const m = part.match(/^\*\*([^*]+)\*\*$/);
    if (m)
      return (
        <strong key={i} className="font-semibold text-navy-900 dark:text-white">
          {m[1]}
        </strong>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}
