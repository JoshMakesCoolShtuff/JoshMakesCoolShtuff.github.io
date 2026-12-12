// Hand-picked homepage highlights, read from src/data/highlights.json.
// Each entry is "projects/<slug>" or "experience/<slug>"; unknown entries fail the build.
import { getEntry, type CollectionEntry } from 'astro:content';
import data from './data/highlights.json';

export type Highlight =
  | { kind: 'projects'; entry: CollectionEntry<'projects'> }
  | { kind: 'experience'; entry: CollectionEntry<'experience'> };

const lists = data as { default: string[]; tracks: Record<string, string[]> };
export const defaultList = lists.default;
export const tracks = lists.tracks;

export async function resolveHighlights(list: string[], where: string): Promise<Highlight[]> {
  return Promise.all(list.map(async (ref) => {
    const [kind, slug, extra] = ref.split('/');
    if ((kind === 'projects' || kind === 'experience') && slug && !extra) {
      const entry = await getEntry(kind, slug);
      if (entry) return { kind, entry } as Highlight;
    }
    throw new Error(`highlights.json (${where}): "${ref}" is not an existing "projects/<slug>" or "experience/<slug>"`);
  }));
}
