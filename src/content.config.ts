import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['en', 'zh']),
    /** 对应另一语言版本的 slug（不含语言前缀），用于在详情页直接切换中英文版本 */
    translationSlug: z.string().optional(),
    readingMinutes: z.number().default(5),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
