import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const MIME_BY_EXT = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

/**
 * 仅在本地显式开启 BLOG_VAULT_PREVIEW=1 时为 private_vault/images/blog 提供只读静态映射，
 * 无需将未发表论文的实验图拷贝进 public/，杜绝误提交泄露风险。
 */
function localVaultImagePlugin() {
  return {
    name: 'local-vault-images',
    configureServer(server) {
      if (process.env.BLOG_VAULT_PREVIEW !== '1') return;
      const vaultImgRoot = path.resolve(process.cwd(), 'private_vault/images/blog');
      server.middlewares.use('/images/blog/', (req, res, next) => {
        if (!req.url) return next();
        const cleanRel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
        const candidate = path.resolve(vaultImgRoot, cleanRel);
        if (!candidate.startsWith(vaultImgRoot + path.sep)) return next();
        if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) return next();
        const ext = path.extname(candidate).toLowerCase();
        res.setHeader('Content-Type', MIME_BY_EXT[ext] || 'application/octet-stream');
        res.setHeader('Cache-Control', 'no-store');
        fs.createReadStream(candidate).pipe(res);
      });
    },
  };
}

// 站点域名已配置为 unyuchen.github.io（如后续绑定自定义域名可在此修改）
export default defineConfig({
  site: 'https://unyuchen.github.io',
  // base: '/your-repo-name',
  output: 'static',
  server: {
    // 严格仅绑定本机回环地址，防止同一实验室局域网扫描端口窥探本地预览
    host: '127.0.0.1',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss(), localVaultImagePlugin()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
