import type { LocalizedText } from '../i18n/ui';

/**
 * 科研与工程项目（兼顾 PhD 科研产出与工业界求职作品展示）
 */
export type ProjectCategory = 'research' | 'engineering' | 'opensource';

export interface ProjectItem {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  period: string;
  category: ProjectCategory;
  featured?: boolean;
  /** 量化成果指标，帮助导师和面试官 3 秒抓取价值 */
  highlightMetric?: LocalizedText;
  techStack: string[];
  links: {
    code?: string;
    demo?: string;
    paper?: string;
    docs?: string;
  };
}

export const projects: ProjectItem[] = [
  /*
   * 后续整理好项目后，取消注释并按以下格式添加即可：
   * {
   *   id: 'project-slug',
   *   name: { en: 'Project Name', zh: '项目名称' },
   *   tagline: { en: 'One-line summary.', zh: '一句话简介。' },
   *   description: { en: 'Detailed description...', zh: '详细描述...' },
   *   period: '2026',
   *   category: 'research', // 'research' | 'engineering' | 'opensource'
   *   featured: true,       // 设为 true 会展示在首页
   *   highlightMetric: { en: 'Key result or award', zh: '核心量化成果或奖项' },
   *   techStack: ['Python', 'PyTorch'],
   *   links: { code: 'https://github.com/unyuchen/...' },
   * },
   */
];
