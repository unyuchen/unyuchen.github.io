#!/usr/bin/env node
/**
 * Local Blog Vault Manager (CLI + Local-Only Visual Web Console)
 *
 * Security guarantees:
 * 1. Hidden posts & their images physically live inside `./private_vault/` (gitignored),
 *    so zero bytes or filenames ever enter the public GitHub repository or `dist/`.
 * 2. Web UI binds strictly to `127.0.0.1` (loopback only) so peers on lab/campus Wi-Fi
 *    cannot reach or scan the port.
 * 3. Includes an instant `Esc` Boss-Key disguise screen against shoulder-surfing.
 *
 * Usage:
 *   npm run vault              # Start visual manager at http://127.0.0.1:4322
 *   npm run vault:list         # List all public & hidden posts in terminal
 *   npm run vault:hide <slug>  # Move post + images into private_vault/
 *   npm run vault:show <slug>  # Move post + images back to public site
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFile } from 'node:child_process';

const ROOT = process.cwd();
const PUB_BLOG = path.join(ROOT, 'src/content/blog');
const PUB_IMG = path.join(ROOT, 'public/images/blog');
const VAULT_BLOG = path.join(ROOT, 'private_vault/blog');
const VAULT_IMG = path.join(ROOT, 'private_vault/images/blog');
const LANGS = ['zh', 'en'];
const SLUG_RE = /^[a-z0-9][a-z0-9-_]*$/i;

function ensureDirs() {
  for (const lang of LANGS) {
    fs.mkdirSync(path.join(PUB_BLOG, lang), { recursive: true });
    fs.mkdirSync(path.join(VAULT_BLOG, lang), { recursive: true });
  }
  fs.mkdirSync(PUB_IMG, { recursive: true });
  fs.mkdirSync(VAULT_IMG, { recursive: true });
}

function assertValidSlug(slug) {
  if (!slug || !SLUG_RE.test(slug)) {
    throw new Error(`Invalid slug "${slug}". Use letters, numbers, hyphens, or underscores only.`);
  }
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { title: '', pubDate: '', draft: false };
  const fm = match[1];
  const getStr = (key) => {
    const m = fm.match(new RegExp(`^${key}:\\s*["']?(.+?)["']?\\s*$`, 'm'));
    return m ? m[1].trim() : '';
  };
  const draftMatch = fm.match(/^draft:\s*(true|false)\s*$/m);
  return {
    title: getStr('title'),
    pubDate: getStr('pubDate'),
    draft: draftMatch ? draftMatch[1] === 'true' : false,
  };
}

function countImages(dir) {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter((f) => !f.startsWith('.')).length;
}

function moveEntrySync(src, dest) {
  if (!fs.existsSync(src)) return false;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true, preserveTimestamps: true });
  fs.rmSync(src, { recursive: true, force: true });
  return true;
}

function scanAllPosts() {
  ensureDirs();
  const map = new Map();

  const collect = (baseBlog, baseImg, location) => {
    for (const lang of LANGS) {
      const dir = path.join(baseBlog, lang);
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir)) {
        if (!file.endsWith('.md')) continue;
        const slug = file.replace(/\.md$/, '');
        const fullPath = path.join(dir, file);
        const raw = fs.readFileSync(fullPath, 'utf8');
        const meta = parseFrontmatter(raw);

        if (!map.has(slug)) {
          map.set(slug, {
            slug,
            location, // 'public' | 'vault' | 'mixed'
            pubDate: meta.pubDate || '',
            draft: meta.draft,
            titles: { zh: '', en: '' },
            langs: [],
            publicImages: countImages(path.join(PUB_IMG, slug)),
            vaultImages: countImages(path.join(VAULT_IMG, slug)),
          });
        }
        const item = map.get(slug);
        if (item.location !== location) item.location = 'mixed';
        if (meta.pubDate && !item.pubDate) item.pubDate = meta.pubDate;
        if (meta.draft) item.draft = true;
        item.titles[lang] = meta.title || slug;
        if (!item.langs.includes(lang)) item.langs.push(lang);
      }
    }
  };

  collect(PUB_BLOG, PUB_IMG, 'public');
  collect(VAULT_BLOG, VAULT_IMG, 'vault');

  return Array.from(map.values()).sort((a, b) => (b.pubDate || '').localeCompare(a.pubDate || ''));
}

function setVisibility(slug, targetLocation) {
  assertValidSlug(slug);
  ensureDirs();
  if (targetLocation !== 'vault' && targetLocation !== 'public') {
    throw new Error('targetLocation must be "vault" or "public"');
  }

  const fromBlog = targetLocation === 'vault' ? PUB_BLOG : VAULT_BLOG;
  const toBlog = targetLocation === 'vault' ? VAULT_BLOG : PUB_BLOG;
  const fromImg = targetLocation === 'vault' ? PUB_IMG : VAULT_IMG;
  const toImg = targetLocation === 'vault' ? VAULT_IMG : PUB_IMG;

  const moved = [];
  for (const lang of LANGS) {
    const srcMd = path.join(fromBlog, lang, `${slug}.md`);
    const dstMd = path.join(toBlog, lang, `${slug}.md`);
    if (moveEntrySync(srcMd, dstMd)) {
      moved.push(`${lang}/${slug}.md`);
    }
  }

  const srcImgDir = path.join(fromImg, slug);
  const dstImgDir = path.join(toImg, slug);
  if (moveEntrySync(srcImgDir, dstImgDir)) {
    moved.push(`images/blog/${slug}/`);
  }

  return moved;
}

function readPostContent(slug) {
  assertValidSlug(slug);
  const result = { slug, location: 'vault', files: { zh: '', en: '' } };
  for (const lang of LANGS) {
    const pubFile = path.join(PUB_BLOG, lang, `${slug}.md`);
    const vaultFile = path.join(VAULT_BLOG, lang, `${slug}.md`);
    if (fs.existsSync(vaultFile)) {
      result.location = 'vault';
      result.files[lang] = fs.readFileSync(vaultFile, 'utf8');
    } else if (fs.existsSync(pubFile)) {
      result.location = 'public';
      result.files[lang] = fs.readFileSync(pubFile, 'utf8');
    }
  }
  return result;
}

function savePostContent(slug, lang, content) {
  assertValidSlug(slug);
  if (!LANGS.includes(lang)) throw new Error('Invalid lang');
  const pubFile = path.join(PUB_BLOG, lang, `${slug}.md`);
  const vaultFile = path.join(VAULT_BLOG, lang, `${slug}.md`);
  // 默认优先保存在当前所在位置；若是新语言文件，跟随另一语言位置或默认落入保密箱
  let target = vaultFile;
  const otherLang = lang === 'zh' ? 'en' : 'zh';
  if (fs.existsSync(pubFile) || (!fs.existsSync(vaultFile) && fs.existsSync(path.join(PUB_BLOG, otherLang, `${slug}.md`)))) {
    target = pubFile;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
  return target.startsWith(VAULT_BLOG) ? 'vault' : 'public';
}

function createVaultDraft({ slug, titleZh, titleEn }) {
  assertValidSlug(slug);
  ensureDirs();
  const today = new Date().toISOString().slice(0, 10);
  const zhPath = path.join(VAULT_BLOG, 'zh', `${slug}.md`);
  const enPath = path.join(VAULT_BLOG, 'en', `${slug}.md`);
  if (fs.existsSync(zhPath) || fs.existsSync(enPath) || fs.existsSync(path.join(PUB_BLOG, 'zh', `${slug}.md`))) {
    throw new Error(`Slug "${slug}" already exists.`);
  }

  const zhTemplate = `---
title: "${(titleZh || slug).replace(/"/g, '\\"')}"
description: "本地保密研究手稿（存放于 private_vault，未公开）"
pubDate: ${today}
tags: ["Research Draft"]
lang: "zh"
translationSlug: "${slug}"
readingMinutes: 8
draft: false
---

## 核心思路与实验记录

在此处记录尚未发表的实验结论与公式推导……
`;

  const enTemplate = `---
title: "${(titleEn || titleZh || slug).replace(/"/g, '\\"')}"
description: "Private local research draft stored in private_vault."
pubDate: ${today}
tags: ["Research Draft"]
lang: "en"
translationSlug: "${slug}"
readingMinutes: 8
draft: false
---

## Core Idea & Experimental Notes

Write unpublished findings and derivations here...
`;

  fs.writeFileSync(zhPath, zhTemplate, 'utf8');
  fs.writeFileSync(enPath, enTemplate, 'utf8');
  fs.mkdirSync(path.join(VAULT_IMG, slug), { recursive: true });
}

function renderDashboardHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blog Vault · 本地博客显隐与保密管理台</title>
  <style>
    :root {
      --bg: #0f172a;
      --panel: #1e293b;
      --panel-hover: #263449;
      --border: #334155;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --green: #10b981;
      --amber: #f59e0b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.55;
    }
    .wrap { max-width: 960px; margin: 0 auto; padding: 28px 20px 64px; }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 12px; padding-bottom: 18px; border-bottom: 1px solid var(--border);
    }
    .title-group h1 { margin: 0; font-size: 1.25rem; font-weight: 650; }
    .title-group p { margin: 4px 0 0; font-size: 0.82rem; color: var(--muted); }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    button, .btn {
      cursor: pointer; border: 1px solid var(--border); background: var(--panel);
      color: var(--text); border-radius: 8px; padding: 7px 13px; font-size: 0.82rem;
      font-weight: 500; text-decoration: none; transition: all 0.15s;
    }
    button:hover, .btn:hover { border-color: var(--accent); color: var(--accent); }
    .btn-primary { background: #0284c7; border-color: #0284c7; color: #fff; }
    .btn-primary:hover { background: #0369a1; color: #fff; border-color: #0369a1; }
    .btn-hide { border-color: rgba(245,158,11,0.45); color: #fcd34d; }
    .btn-hide:hover { background: rgba(245,158,11,0.14); border-color: var(--amber); color: #fde68a; }
    .btn-show { border-color: rgba(16,185,129,0.45); color: #6ee7b7; }
    .btn-show:hover { background: rgba(16,185,129,0.14); border-color: var(--green); color: #a7f3d0; }
    .notice {
      margin-top: 16px; padding: 11px 14px; border-radius: 10px;
      background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.25);
      font-size: 0.8rem; color: #bae6fd;
    }
    .list { margin-top: 18px; display: grid; gap: 12px; }
    .card {
      background: var(--panel); border: 1px solid var(--border); border-radius: 12px;
      padding: 16px 18px; display: flex; flex-wrap: wrap; align-items: center;
      justify-content: space-between; gap: 14px;
    }
    .card-info { min-width: 0; flex: 1; }
    .badges { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 0.75rem; }
    .badge { padding: 2px 9px; border-radius: 999px; font-weight: 600; }
    .badge-public { background: rgba(16,185,129,0.16); color: #6ee7b7; }
    .badge-vault { background: rgba(245,158,11,0.18); color: #fcd34d; }
    .badge-draft { background: rgba(148,163,184,0.18); color: #cbd5e1; }
    .slug { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--muted); }
    .post-title { margin: 7px 0 2px; font-size: 1rem; font-weight: 600; }
    .post-sub { margin: 0; font-size: 0.8rem; color: var(--muted); }
    .card-btns { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    /* Modal / Editor */
    .modal-backdrop {
      display: none; position: fixed; inset: 0; background: rgba(2,6,23,0.78);
      z-index: 50; align-items: center; justify-content: center; padding: 20px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: 100%; max-width: 880px; background: var(--panel); border: 1px solid var(--border);
      border-radius: 14px; padding: 20px; max-height: 92vh; display: flex; flex-direction: column;
    }
    .modal-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    textarea, input[type="text"] {
      width: 100%; background: #0b1120; color: var(--text); border: 1px solid var(--border);
      border-radius: 8px; padding: 10px 12px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.84rem; line-height: 1.55;
    }
    textarea { min-height: 430px; resize: vertical; margin-top: 12px; }
    .field { margin-top: 12px; }
    .field label { display: block; font-size: 0.78rem; color: var(--muted); margin-bottom: 4px; }
    .tab-active { border-color: var(--accent); color: var(--accent); background: rgba(56,189,248,0.1); }
    /* Boss-Key Disguise Screen */
    #boss-screen {
      display: none; position: fixed; inset: 0; background: #111827; color: #6b7280;
      z-index: 9999; padding: 32px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
    }
    body.disguised #boss-screen { display: block; }
    body.disguised .wrap, body.disguised .modal-backdrop { display: none !important; }
    .toast {
      position: fixed; bottom: 20px; right: 20px; background: #0284c7; color: #fff;
      padding: 9px 15px; border-radius: 8px; font-size: 0.82rem; display: none; z-index: 100;
    }
  </style>
</head>
<body>
  <div id="boss-screen">
    <div>[127.0.0.1:4322] Local Static Asset Watcher — Status: IDLE</div>
    <div style="margin-top:8px;color:#4b5563;">Watching 0 entrypoints · Memory RSS 34.2 MB · Press Esc to resume.</div>
  </div>

  <div class="wrap">
    <div class="topbar">
      <div class="title-group">
        <h1>🔒 Blog Vault · 博客显隐与本地保密管理台</h1>
        <p>仅限本机 <code>127.0.0.1</code> 访问 · 移入「本地保密箱」的文章与配图物理隔离于 <code>private_vault/</code>，绝不进入公开 Git 仓库</p>
      </div>
      <div class="actions">
        <button type="button" class="btn-primary" onclick="openNewModal()">+ 新建保密博客</button>
        <button type="button" onclick="toggleBossMode()" title="有人走近时按键盘 Esc 一秒切换伪装界面">🙈 防窥伪装 (Esc)</button>
      </div>
    </div>

    <div class="notice">
      💡 <strong>使用流程</strong>：① 点「移入保密箱」即可将该篇中英文 Markdown 与配图彻底撤出公开目录；② 想在本地看完整网页排版（含保密箱文章）请运行 <code>npm run dev:vault</code>；③ 切换公开/隐藏后执行正常 <code>git commit &amp;&amp; git push</code> 即可同步线上展示状态。<strong>随时按键盘 <code>Esc</code> 一键秒切伪装界面防偷看。</strong>
    </div>

    <div id="post-list" class="list"></div>
  </div>

  <!-- Markdown Editor Modal -->
  <div id="editor-modal" class="modal-backdrop">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;align-items:center;gap:8px;">
          <strong id="editor-slug"></strong>
          <button type="button" id="tab-zh" onclick="switchLang('zh')">中文 (zh)</button>
          <button type="button" id="tab-en" onclick="switchLang('en')">English (en)</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-primary" onclick="saveCurrentEdit()">💾 保存 (Cmd/Ctrl+S)</button>
          <button type="button" onclick="closeEditor()">关闭</button>
        </div>
      </div>
      <textarea id="editor-textarea" spellcheck="false"></textarea>
    </div>
  </div>

  <!-- New Secret Draft Modal -->
  <div id="new-modal" class="modal-backdrop">
    <div class="modal" style="max-width:520px;">
      <div class="modal-head">
        <strong>+ 新建保密博客（默认存入 private_vault）</strong>
        <button type="button" onclick="closeNewModal()">关闭</button>
      </div>
      <div class="field">
        <label>URL Slug（仅限英文字母、数字与连字符，如 <code>grpo-syntax-exp</code>）</label>
        <input type="text" id="new-slug" placeholder="my-secret-idea" />
      </div>
      <div class="field">
        <label>中文标题</label>
        <input type="text" id="new-title-zh" placeholder="未发表实验记录标题" />
      </div>
      <div class="field">
        <label>英文标题（选填，留空同中文）</label>
        <input type="text" id="new-title-en" placeholder="Unpublished Research Note Title" />
      </div>
      <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn-primary" onclick="submitNewDraft()">创建至保密箱</button>
      </div>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const REAL_TITLE = document.title;
    let editState = { slug: '', lang: 'zh', files: { zh: '', en: '' } };

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.style.display = 'block';
      setTimeout(() => { el.style.display = 'none'; }, 2200);
    }

    function toggleBossMode() {
      const disguised = document.body.classList.toggle('disguised');
      document.title = disguised ? '127.0.0.1:4322 — Idle' : REAL_TITLE;
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const editorOpen = document.getElementById('editor-modal').classList.contains('open');
        const newOpen = document.getElementById('new-modal').classList.contains('open');
        if (editorOpen) { closeEditor(); return; }
        if (newOpen) { closeNewModal(); return; }
        toggleBossMode();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        if (document.getElementById('editor-modal').classList.contains('open')) {
          e.preventDefault();
          saveCurrentEdit();
        }
      }
    });

    async function loadPosts() {
      const res = await fetch('/api/posts');
      const data = await res.json();
      const container = document.getElementById('post-list');
      container.innerHTML = '';

      for (const p of data.posts) {
        const isVault = p.location === 'vault';
        const imgCount = isVault ? p.vaultImages : p.publicImages;
        const card = document.createElement('div');
        card.className = 'card';

        const info = document.createElement('div');
        info.className = 'card-info';

        const badges = document.createElement('div');
        badges.className = 'badges';

        const locBadge = document.createElement('span');
        locBadge.className = 'badge ' + (isVault ? 'badge-vault' : 'badge-public');
        locBadge.textContent = isVault ? '🔒 本地保密箱 (未公开)' : '🌍 公开展示中 (Public)';
        badges.appendChild(locBadge);

        if (p.draft) {
          const dBadge = document.createElement('span');
          dBadge.className = 'badge badge-draft';
          dBadge.textContent = 'draft: true (模板草稿)';
          badges.appendChild(dBadge);
        }

        const metaSpan = document.createElement('span');
        metaSpan.className = 'slug';
        metaSpan.textContent = p.slug + ' · ' + (p.pubDate || '-') + ' · 配图 ' + imgCount + ' 张';
        badges.appendChild(metaSpan);

        const h3 = document.createElement('div');
        h3.className = 'post-title';
        h3.textContent = p.titles.zh || p.titles.en || p.slug;

        const sub = document.createElement('p');
        sub.className = 'post-sub';
        sub.textContent = p.titles.en && p.titles.en !== p.titles.zh ? p.titles.en : '';

        info.appendChild(badges);
        info.appendChild(h3);
        if (sub.textContent) info.appendChild(sub);

        const btns = document.createElement('div');
        btns.className = 'card-btns';

        const editBtn = document.createElement('button');
        editBtn.textContent = '✏️ 编辑正文';
        editBtn.onclick = () => openEditor(p.slug);
        btns.appendChild(editBtn);

        const toggleBtn = document.createElement('button');
        if (isVault) {
          toggleBtn.className = 'btn-show';
          toggleBtn.textContent = '🌍 设为公开展示';
          toggleBtn.onclick = () => togglePost(p.slug, 'public');
        } else {
          toggleBtn.className = 'btn-hide';
          toggleBtn.textContent = '🔒 移入本地保密箱';
          toggleBtn.onclick = () => togglePost(p.slug, 'vault');
        }
        btns.appendChild(toggleBtn);

        card.appendChild(info);
        card.appendChild(btns);
        container.appendChild(card);
      }
    }

    async function togglePost(slug, target) {
      const res = await fetch('/api/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, target }),
      });
      const out = await res.json();
      if (!res.ok) { alert(out.error || '操作失败'); return; }
      showToast(target === 'vault' ? '🔒 已移入 private_vault 本地保密箱' : '🌍 已移回公开目录 src/content/blog');
      loadPosts();
    }

    async function openEditor(slug) {
      const res = await fetch('/api/post?slug=' + encodeURIComponent(slug));
      const data = await res.json();
      editState = { slug, lang: data.files.zh ? 'zh' : 'en', files: data.files };
      document.getElementById('editor-slug').textContent = slug + (data.location === 'vault' ? ' (🔒 保密箱)' : ' (🌍 公开)');
      document.getElementById('editor-modal').classList.add('open');
      renderEditorTab();
    }

    function renderEditorTab() {
      document.getElementById('tab-zh').className = editState.lang === 'zh' ? 'tab-active' : '';
      document.getElementById('tab-en').className = editState.lang === 'en' ? 'tab-active' : '';
      document.getElementById('editor-textarea').value = editState.files[editState.lang] || '';
    }

    function switchLang(lang) {
      editState.files[editState.lang] = document.getElementById('editor-textarea').value;
      editState.lang = lang;
      renderEditorTab();
    }

    async function saveCurrentEdit() {
      editState.files[editState.lang] = document.getElementById('editor-textarea').value;
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: editState.slug,
          lang: editState.lang,
          content: editState.files[editState.lang],
        }),
      });
      const out = await res.json();
      if (!res.ok) { alert(out.error || '保存失败'); return; }
      showToast('💾 已保存 (' + editState.lang + ')');
      loadPosts();
    }

    function closeEditor() {
      document.getElementById('editor-modal').classList.remove('open');
    }

    function openNewModal() {
      document.getElementById('new-slug').value = '';
      document.getElementById('new-title-zh').value = '';
      document.getElementById('new-title-en').value = '';
      document.getElementById('new-modal').classList.add('open');
    }

    function closeNewModal() {
      document.getElementById('new-modal').classList.remove('open');
    }

    async function submitNewDraft() {
      const slug = document.getElementById('new-slug').value.trim();
      const titleZh = document.getElementById('new-title-zh').value.trim();
      const titleEn = document.getElementById('new-title-en').value.trim();
      const res = await fetch('/api/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, titleZh, titleEn }),
      });
      const out = await res.json();
      if (!res.ok) { alert(out.error || '创建失败'); return; }
      closeNewModal();
      showToast('🔒 已在 private_vault 创建保密博客');
      await loadPosts();
      openEditor(slug);
    }

    loadPosts();
  </script>
</body>
</html>`;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 5 * 1024 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function startUiServer(port = 4322) {
  const server = http.createServer(async (req, res) => {
    const remote = req.socket.remoteAddress || '';
    if (remote !== '127.0.0.1' && remote !== '::1' && remote !== '::ffff:127.0.0.1') {
      res.writeHead(403);
      res.end('Forbidden: Loopback access only');
      return;
    }

    const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
    const sendJson = (code, obj) => {
      res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(obj));
    };

    try {
      if (req.method === 'GET' && url.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(renderDashboardHtml());
        return;
      }
      if (req.method === 'GET' && url.pathname === '/api/posts') {
        sendJson(200, { posts: scanAllPosts() });
        return;
      }
      if (req.method === 'GET' && url.pathname === '/api/post') {
        const slug = url.searchParams.get('slug') || '';
        sendJson(200, readPostContent(slug));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/toggle') {
        const { slug, target } = await readJsonBody(req);
        const moved = setVisibility(slug, target);
        sendJson(200, { ok: true, moved });
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/save') {
        const { slug, lang, content } = await readJsonBody(req);
        const location = savePostContent(slug, lang, content);
        sendJson(200, { ok: true, location });
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/create') {
        const payload = await readJsonBody(req);
        createVaultDraft(payload);
        sendJson(200, { ok: true });
        return;
      }
      sendJson(404, { error: 'Not found' });
    } catch (err) {
      sendJson(400, { error: err instanceof Error ? err.message : String(err) });
    }
  });

  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${port}`;
    console.log(`\n🔒 Blog Vault 本地保密管理台已启动（仅限本机访问）：${url}`);
    console.log(`   按键盘 Esc 可一键切换防窥伪装界面；按 Ctrl+C 停止服务。\n`);
    if (process.platform === 'darwin' && !process.env.NO_OPEN) {
      execFile('open', [url], () => {});
    }
  });
}

// CLI Entrypoint
const [, , cmd = 'list', argSlug] = process.argv;

if (cmd === 'ui') {
  startUiServer(Number(process.env.VAULT_PORT) || 4322);
} else if (cmd === 'list') {
  const posts = scanAllPosts();
  console.log('\n📚 Blog Visibility Status:\n');
  for (const p of posts) {
    const tag = p.location === 'vault' ? '🔒 [VAULT] ' : '🌍 [PUBLIC]';
    const draftStr = p.draft ? ' (draft:true)' : '';
    console.log(`  ${tag} ${p.slug.padEnd(28)} ${(p.pubDate || '').padEnd(12)} ${p.titles.zh || p.titles.en}${draftStr}`);
  }
  console.log('');
} else if (cmd === 'hide') {
  if (!argSlug) {
    console.error('Usage: npm run vault:hide <slug>');
    process.exit(1);
  }
  const moved = setVisibility(argSlug, 'vault');
  console.log(`🔒 Moved "${argSlug}" into private_vault/:`, moved.join(', ') || '(already in vault)');
} else if (cmd === 'show') {
  if (!argSlug) {
    console.error('Usage: npm run vault:show <slug>');
    process.exit(1);
  }
  const moved = setVisibility(argSlug, 'public');
  console.log(`🌍 Moved "${argSlug}" back to public site:`, moved.join(', ') || '(already public)');
} else {
  console.error(`Unknown command "${cmd}". Use: ui | list | hide <slug> | show <slug>`);
  process.exit(1);
}
