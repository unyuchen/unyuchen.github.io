import type { LocalizedText } from '../i18n/ui';

/**
 * 学术与职业动态（按时间倒序排列，首页默认展示前 5 条）
 */
export interface NewsItem {
  date: string;
  tag?: 'paper' | 'award' | 'talk' | 'career';
  content: LocalizedText;
}

export const newsItems: NewsItem[] = [
  {
    date: '2026.10',
    tag: 'paper',
    content: {
      en: 'One first-author paper on adaptive KV-cache compression was accepted to NeurIPS 2026 (Spotlight).',
      zh: '一作论文（自适应 KV-Cache 压缩方向）被 NeurIPS 2026 录用为 Spotlight 报告。',
    },
  },
  {
    date: '2026.08',
    tag: 'career',
    content: {
      en: 'Concluded my summer research internship on distributed LLM serving at Frontier AI Lab.',
      zh: '顺利结束在 Frontier AI Lab 分布式大模型推理团队的暑期科研实习。',
    },
  },
  {
    date: '2026.05',
    tag: 'paper',
    content: {
      en: 'Released our open-source speculative decoding benchmark & runtime toolkit (1.2k+ GitHub stars).',
      zh: '开源投机解码基准测试与推理运行时工具库，获得 1.2k+ GitHub Stars。',
    },
  },
  {
    date: '2026.01',
    tag: 'paper',
    content: {
      en: 'One paper on verifiable multi-step reasoning accepted to ICLR 2026.',
      zh: '关于可验证多步推理的论文被 ICLR 2026 正式录用。',
    },
  },
  {
    date: '2025.10',
    tag: 'award',
    content: {
      en: 'Awarded the National Graduate Scholarship (Top 2%).',
      zh: '获评研究生国家奖学金（专业前 2%）。',
    },
  },
];
