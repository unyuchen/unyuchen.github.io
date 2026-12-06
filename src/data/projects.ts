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
  {
    id: 'flash-l2sca',
    name: {
      en: 'flash-l2sca',
      zh: 'flash-l2sca',
    },
    tagline: {
      en: "Zero-Java, GPU/MPS-batched Python implementation of Lu (2010)'s Syntactic Complexity Analyzer powered by Stanford Stanza.",
      zh: '基于 Stanford Stanza 的零 Java、GPU/MPS 分桶批处理句法复杂度分析器（Lu, 2010 纯 Python 重构）。',
    },
    description: {
      en: 'Clean-room MIT-licensed Python micro-kernel (~500 LOC) translating all 12 Penn Treebank Tregex patterns and Collins (1999) head-percolation rules into O(N) native predicates, paired with hybrid CPU bulk tokenization and global length-sorted GPU/MPS batching.',
      zh: '不到 500 行核心代码的 MIT 纯 Python 微内核：将原版 12 条宾大树库 Tregex 规则与 Collins (1999) 中心语顺位算法转化为微秒级原生谓词，结合 CPU 批量分词卸载与全局按句长分桶批处理，支持无头 Linux 服务器与大模型在线奖励评估。',
    },
    period: '2026',
    category: 'opensource',
    featured: true,
    highlightMetric: {
      en: '184×–519× speedup (41 min → 4s on 200 passages) · 100% parity with Stanford Tregex (r = 1.0000)',
      zh: '184–519 倍端到端提速（200 篇文档从 41 分钟压至 4 秒级）· 与原版 Tregex 100% 零误差对齐 (r = 1.0000)',
    },
    techStack: ['Python', 'PyTorch', 'Stanford Stanza', 'CUDA / Apple MPS', 'PyPI'],
    links: {
      code: 'https://github.com/unyuchen/flash-l2sca',
      demo: 'https://pypi.org/project/flash-l2sca/',
      docs: '/blog/flash-l2sca/',
    },
  },
];
