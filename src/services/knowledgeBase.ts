import type { Resource } from '@/lib/types';
import { getAllResources } from './content';

/**
 * AI-assistant seam (architecture only — no AI is implemented yet).
 *
 * A future assistant must answer using ONLY the content inside BNB Titbits.
 * This module is the single, stable boundary it will draw on: it exposes the
 * entire published corpus as plain documents plus a naive keyword retriever.
 * When the assistant is built, swap `retrieve` for a vector search (e.g.
 * pgvector over `KnowledgeDoc.text`) and feed the results to the model as the
 * sole grounding context. No UI or content code needs to change.
 */
export interface KnowledgeDoc {
  id: string;
  title: string;
  category: string;
  type: string;
  /** Flattened, model-ready text for this resource. */
  text: string;
  /** In-app URL so the assistant can cite its source. */
  href: string;
}

function toDoc(r: Resource): KnowledgeDoc {
  return {
    id: r.id,
    title: r.title,
    category: r.category_slug,
    type: r.type,
    text: `${r.title}\n${r.description}\n\n${r.content ?? ''}`.trim(),
    href: `/app/resource/${r.category_slug}/${r.slug}`,
  };
}

/** The full grounding corpus — the assistant may use nothing outside this. */
export async function getKnowledgeBase(): Promise<KnowledgeDoc[]> {
  const resources = await getAllResources();
  return resources.filter((r) => r.is_published).map(toDoc);
}

/**
 * Placeholder retriever. Ranks docs by naive keyword overlap. Intended to be
 * replaced by semantic search; the signature is what the assistant will call.
 */
export async function retrieve(query: string, k = 5): Promise<KnowledgeDoc[]> {
  const q = query.toLowerCase().split(/\s+/).filter(Boolean);
  const docs = await getKnowledgeBase();
  return docs
    .map((doc) => {
      const haystack = doc.text.toLowerCase();
      const score = q.reduce((s, term) => (haystack.includes(term) ? s + 1 : s), 0);
      return { doc, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((x) => x.doc);
}
