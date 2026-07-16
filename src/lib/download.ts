import type { Resource } from './types';
import { slugify } from './utils';

/**
 * Trigger a client-side download for a resource. When a real file_url is
 * present we open it; in demo mode (`#generated`) we synthesize a text file
 * from the resource's content so the download button is fully functional.
 */
export function downloadResource(resource: Resource): void {
  if (resource.file_url && resource.file_url !== '#generated') {
    window.open(resource.file_url, '_blank', 'noopener');
    return;
  }

  const ext = (resource.file_type ?? 'txt').toLowerCase() === 'xlsx' ? 'csv' : 'txt';
  const body =
    ext === 'csv'
      ? toCsv(resource)
      : `${resource.title}\n${'='.repeat(resource.title.length)}\n\n${stripMarkdown(
          resource.content ?? resource.description,
        )}\n\n— BNB Titbits`;

  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugify(resource.title)}.${ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#+\s/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/- \[ \] /g, '☐ ')
    .replace(/- \[x\] /gi, '☑ ');
}

function toCsv(resource: Resource): string {
  return `Item,Notes,Done\n"${resource.title}",,\n"Add your rows below",,\n`;
}
