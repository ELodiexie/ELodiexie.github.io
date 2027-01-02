import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = (ext: string) => z.string().regex(new RegExp('^/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+[.](' + ext + ')$'));
const common = z.object({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
});
const photo = z.object({
  src: media('webp|jpg|jpeg|png|avif'),
  alt: z.string().trim().min(1),
  caption: z.string().trim().min(1).optional(),
});
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const artworkAlbum = z.object({
  id: slug,
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  artworks: z.array(z.object({
    id: slug,
    title: z.string().trim().min(1),
    photos: z.array(photo).min(1),
  })).min(1),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content' }),
  schema: z.discriminatedUnion('kind', [
    common.extend({
      kind: z.literal('section'),
      pdf: media('pdf').optional(),
    }),
    common.extend({
      kind: z.literal('interest'),
      order: z.number().int().positive(),
      cover: photo.optional(),
      layout: z.enum(['gallery', 'projects']).default('gallery'),
      works: z.array(z.object({
        id: slug,
        title: z.string().trim().min(1),
        period: z.string().trim().min(1),
        status: z.enum(['completed', 'in-progress']),
        description: z.string().trim().min(1).optional(),
        detail: z.string().trim().min(1).optional(),
        photos: z.array(photo).default([]),
        albums: z.array(artworkAlbum).default([]),
      })).default([]),
    }),
    common.extend({
      kind: z.literal('entry'),
      date: z.coerce.date(),
      draft: z.boolean().default(true),
      featured: z.number().int().positive().optional(),
      role: z.string().optional(),
      related: z.array(reference('portfolio')).default([]),
      cover: z.object({src: media('webp|jpg|jpeg|png|avif'), alt: z.string().min(1)}).optional(),
      pdf: media('pdf').optional(),
      model: media('glb').optional(),
      youtube: z.string().regex(/^[a-zA-Z0-9_-]{11}$/).optional(),
      video: media('mp4|webm').optional(),
      captions: media('vtt').optional(),
      source: z.url({ protocol: /^https$/ }).optional(),
    }),
  ]),
});

export const collections = { portfolio };
