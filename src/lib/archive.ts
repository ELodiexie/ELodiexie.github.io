import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { profile, sections, type Section } from './site';

export type RecordPage = CollectionEntry<'portfolio'>;
type SectionIndex = RecordPage & {data: Extract<RecordPage['data'], {kind:'section'}>};
export type Entry = RecordPage & {data: Extract<RecordPage['data'], {kind:'entry'}>};
export type Interest = RecordPage & {data: Extract<RecordPage['data'], {kind:'interest'}>};
export type Work = Interest['data']['works'][number];
export type Photo = Work['photos'][number];
export const workHref = (interestId: string, workId: string) => '/' + interestId + '/' + workId + '/';
export const workPhotos = (work: Work): Photo[] =>
  [...work.photos, ...work.albums.flatMap(album => album.artworks.flatMap(artwork => artwork.photos))];

export async function archive() {
  const pages = await getCollection('portfolio');
  const entries = pages.filter((page): page is Entry => page.data.kind === 'entry' && !page.data.draft)
    .sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
  const interests = pages.filter((page): page is Interest => page.data.kind === 'interest')
    .sort((a,b) => a.data.order - b.data.order);
  for (const interest of interests) {
    if (!interest.id.startsWith('interests/')) throw new Error('Interest outside interests: ' + interest.id);
    const ids = interest.data.works.map(work => work.id);
    if (new Set(ids).size !== ids.length) throw new Error('Duplicate artwork ID in ' + interest.id);
    const anchors = interest.data.works.flatMap(work => [work.id, ...work.albums.flatMap(album =>
      [album.id, ...album.artworks.map(artwork => artwork.id)])]);
    if (new Set(anchors).size !== anchors.length) throw new Error('Duplicate portfolio anchor in ' + interest.id);
  }
  const assets = [profile.portrait, ...pages.flatMap(({ data }) => {
    if (data.kind === 'section') return [data.pdf];
    if (data.kind === 'interest') return [data.cover?.src, ...data.works.flatMap(work => workPhotos(work).map(photo => photo.src))];
    if (data.draft) return [];
    return [data.pdf, data.cover?.src, data.model, data.video, data.captions];
  })];
  for (const asset of assets) {
    if (asset && !existsSync(join('public', asset))) throw new Error('Missing public asset ' + asset);
  }
  const groups = sections.map(section => {
    const index = pages.find((p): p is SectionIndex => p.id === section && p.data.kind === 'section');
    if (!index) throw new Error('Missing section index for ' + section);
    return { section, index, entries: entries.filter(p => p.id.startsWith(section + '/')) };
  });
  for (const page of entries) {
    if (!sections.includes(page.id.split('/')[0] as Section)) throw new Error('Unknown section for ' + page.id);
    for (const link of page.data.related) {
      if (!entries.some(p => p.id === link.id)) throw new Error('Unpublished reference in ' + page.id + ' to ' + link.id);
    }
  }
  return { groups, entries, interests };
}
