# 个人学术与求职主页（Astro + GitHub Pages）

面向 **CS / AI / EE 方向申博（PhD 申请）与技术求职** 的双语极简个人网站，基于 **Astro 5 + Tailwind CSS + Markdown / KaTeX** 构建，通过 **GitHub Actions** 自动部署至 GitHub Pages。

## 核心特性

- **中英双语静态路由**：默认英文（`/`），中文位于 `/zh/`，导航栏支持对应页面原地切换。
- **极简学术风 & 深浅色模式**：高信息密度排版，支持浅色 / 深色模式无闪烁切换。
- **数据与视图分离**：修改个人资料、论文、项目、经历只需编辑 `src/data/` 下的数据文件，无需改动页面组件。
- **学术场景增强**：论文页自动加粗高亮本人姓名、支持按类别筛选、展开 Abstract、一键复制 BibTeX；CV 页支持同时挂载 **Academic CV** 与 **Industry Resume** 两份 PDF。
- **Markdown 科研笔记**：支持标准 LaTeX 数学公式（KaTeX 本地打包，无 CDN 延迟）与双主题代码高亮。

---

## 一、本地开发与预览

```bash
# 1. 安装依赖（首次克隆或更新依赖后执行）
npm install

# 2. 启动本地开发服务器（修改文件自动热更新）
npm run dev
# 默认访问 http://localhost:4321

# 3. 生产构建与静态类型检查
npm run check
npm run build

# 4. 预览构建后的静态产物
npm run preview
```

---

## 二、替换为你自己的真实资料（清单）

按顺序修改以下文件即可把示例站替换为你的真实主页：

| 替换项 | 文件路径 | 说明 |
| :--- | :--- | :--- |
| **站点域名** | `astro.config.mjs` | 将 `site: 'https://your-username.github.io'` 中的 `your-username` 改为你的 GitHub 用户名 |
| **个人信息 / 研究方向 / 社交链接** | `src/data/profile.ts` | 修改中英文姓名、`highlightAuthorNames`（用于论文中自动加粗自己）、邮箱、简介、Google Scholar / GitHub / ORCID 等链接 |
| **个人头像** | `public/images/` | 放入你的照片（如 `public/images/avatar.jpg`），并将 `src/data/profile.ts` 的 `avatar` 改为 `'/images/avatar.jpg'` |
| **Academic CV & 求职简历 PDF** | `public/files/` | 放入 `Academic_CV.pdf` 和 `Industry_Resume.pdf`，并在 `src/data/profile.ts` 填写 `academicCvUrl: '/files/Academic_CV.pdf'` 和 `industryResumeUrl: '/files/Industry_Resume.pdf'` |
| **最新动态 News** | `src/data/news.ts` | 按时间倒序填写论文录用、实习、获奖动态 |
| **论文发表 Publications** | `src/data/publications.ts` | 填写论文标题、作者数组、会议/期刊、摘要、PDF/arXiv/Code 链接与 BibTeX；标记 `selected: true` 会出现在首页 |
| **科研与工程项目 Projects** | `src/data/projects.ts` | 填写科研代码库与工程项目、量化指标与技术栈；标记 `featured: true` 会出现在首页 |
| **教育 / 经历 / 奖项 / 技能** | `src/data/experience.ts` | 填写教育背景、实习与科研经历、获奖、技术栈与审稿/助教经历 |
| **科研笔记 Blog** | `src/content/blog/en/` 与 `zh/` | 新增 `.md` 文件即可自动生成文章页，支持 `$...$` 行内公式与 `$$...$$` 块级公式 |

---

## 三、挂载到 GitHub Pages（免费上线全流程）

### 第 1 步：在 GitHub 创建主页仓库

1. 登录 [GitHub](https://github.com/)，点击右上角 **+** → **New repository**。
2. **Repository name** 必须严格填为：`<你的GitHub用户名>.github.io`（例如你的用户名是 `zhangsan`，仓库名就是 `zhangsan.github.io`）。
3. 可见性选择 **Public**（免费账号部署 GitHub Pages 需要公开仓库）。
4. **不要勾选** Add a README / .gitignore / License，直接点击 **Create repository**。

### 第 2 步：更新站点 URL 并推送代码

1. 打开 `astro.config.mjs`，把 `site` 改为 `https://<你的GitHub用户名>.github.io`。
2. 在项目根目录执行：

```bash
git add .
git commit -m "Initial academic homepage"
git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
git push -u origin main
```

### 第 3 步：在 GitHub 开启 GitHub Actions 自动部署

1. 打开刚创建的 GitHub 仓库页面，进入 **Settings** → 左侧栏 **Pages**。
2. 在 **Build and deployment → Source** 下拉菜单中，选择 **GitHub Actions**（不要选 Deploy from a branch）。
3. 切回仓库的 **Actions** 标签页，等待 `Deploy to GitHub Pages` 工作流跑绿（约 1 分钟）。
4. 完成后访问 `https://<你的GitHub用户名>.github.io` 即可看到你的个人主页！

> **后续更新流程**：以后只要修改 `src/data/` 或新增一篇笔记，执行 `git add . && git commit -m "update" && git push`，GitHub Actions 会自动重新构建并更新线上站点。

---

## 四、可选：绑定自定义域名（如 `yourname.com`）

如果你购买了自己的域名：
1. 在 `public/` 目录下新建一个名为 `CNAME` 的文件，里面只写一行你的域名（如 `yourname.com`）。
2. 将 `astro.config.mjs` 中的 `site` 改为 `'https://yourname.com'`。
3. 在域名服务商处添加 DNS 记录（指向 GitHub Pages 的 A 记录或 CNAME 记录），并在 GitHub 仓库 **Settings → Pages → Custom domain** 中勾选 **Enforce HTTPS**。
