import type { LocalizedText } from '../i18n/ui';

/**
 * 论文与预印本列表
 * - authors 中与 src/data/profile.ts 里 highlightAuthorNames 匹配的名字会自动加粗高亮
 * - selected: true 的论文会展示在首页 "Selected Publications" 区域
 */
export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  category: 'conference' | 'preprint';
  selected?: boolean;
  award?: LocalizedText;
  tldr: LocalizedText;
  abstract: string;
  links: {
    pdf?: string;
    arxiv?: string;
    code?: string;
    project?: string;
  };
  bibtex: string;
}

export const publications: Publication[] = [
  /*
   * 后续有论文发表或 arXiv 预印本时，取消注释并按以下格式添加即可：
   * {
   *   id: 'liu2027example',
   *   title: 'Your Paper Title Here',
   *   authors: ['Yuchen Liu', 'Coauthor Name', 'Gaojie Jin'],
   *   venue: 'Conference / Journal Name, 2027',
   *   venueShort: 'NeurIPS 2027',
   *   year: 2027,
   *   category: 'conference', // 或 'preprint'
   *   selected: true,
   *   tldr: {
   *     en: 'One-sentence summary in English.',
   *     zh: '一句话中文总结。',
   *   },
   *   abstract: 'Full abstract...',
   *   links: {
   *     pdf: 'https://arxiv.org/pdf/...',
   *     arxiv: 'https://arxiv.org/abs/...',
   *     code: 'https://github.com/unyuchen/...',
   *   },
   *   bibtex: `@inproceedings{liu2027example, ...}`,
   * },
   */
];
