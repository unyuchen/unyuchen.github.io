import fs from 'node:fs';
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const isBuildCommand = process.argv.includes('build') || process.argv.includes('check');
const enableVaultPreview =
  !isBuildCommand &&
  process.env.BLOG_VAULT_PREVIEW === '1' &&
  fs.existsSync('./private_vault/blog');

const publicLoader = glob({ pattern: '**/*.md', base: './src/content/blog' });
const vaultLoader = glob({ pattern: '**/*.md', base: './private_vault/blog' });

const blog = defineCollection({
  loader: {
    name: 'blog-with-optional-local-vault',
    load: async (ctx) => {
      await publicLoader.load(ctx);
      if (!enableVaultPreview) return;

      // 在不清空公开文章 store 的前提下合并本地保密箱文章，并自动打上 vault: true 标记
      const vaultCtx = {
        ...ctx,
        store: {
          ...ctx.store,
          clear: () => {},
          set: (entry: Parameters<typeof ctx.store.set>[0]) =>
            ctx.store.set({
              ...entry,
              data: { ...entry.data, vault: true },
            }),
        },
      };
      await vaultLoader.load(vaultCtx);
    },
  },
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
    /** 仅在本地 BLOG_VAULT_PREVIEW=1 预览 private_vault 文章时自动置为 true */
    vault: z.boolean().default(false),
  }),
});

export const collections = { blog };
