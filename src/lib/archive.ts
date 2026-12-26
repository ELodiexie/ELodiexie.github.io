import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { profile, sections, type Section } from './site';

export type RecordPage = CollectionEntry<'portfolio'>;
export type Entry = RecordPage & {data: Extract<RecordPage['data'], {kind:'entry'}>};

export async function archive() {
  const pages = await getCollection('portfolio');
  const entries = pages.filter((page): page is Entry => page.data.kind === 'entry' && !page.data.draft)
    .sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
  const assets = [profile.portrait, ...pages.flatMap(({ data }) => {
    if (data.kind === 'section') return [data.pdf];
    if (data.draft) return [];
    return [data.pdf, data.cover?.src, data.model, data.video, data.captions];
  })];
  for (const asset of assets) {
    if (asset && !existsSync(join('public', asset))) throw new Error('Missing public asset ' + asset);
  }
  const groups = sections.map(section => {
    const index = pages.find(p => p.id === section && p.data.kind === 'section');
    if (!index) throw new Error('Missing section index for ' + section);
    return { section, index, entries: entries.filter(p => p.id.startsWith(section + '/')) };
  });
  for (const page of entries) {
    if (!sections.includes(page.id.split('/')[0] as Section)) throw new Error('Unknown section for ' + page.id);
    for (const link of page.data.related) {
      if (!entries.some(p => p.id === link.id)) throw new Error('Unpublished reference in ' + page.id + ' to ' + link.id);
    }
  }
  return { groups, entries };
}
