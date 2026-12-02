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
  {
    id: 'lin2026adaptivekv',
    title: 'Adaptive Budgeted KV-Cache Eviction for Long-Horizon Reasoning Models',
    authors: ['Alex Lin*', 'Wei Chen*', 'Sarah Park', 'Jane Doe'],
    venue: 'Advances in Neural Information Processing Systems (NeurIPS), 2026',
    venueShort: 'NeurIPS 2026',
    year: 2026,
    category: 'conference',
    selected: true,
    award: {
      en: 'Spotlight (Top 3%)',
      zh: 'Spotlight 亮点论文（前 3%）',
    },
    tldr: {
      en: 'Dynamically allocates KV-cache budgets across attention heads based on reasoning-step entropy, achieving 3.4x throughput with <0.3% accuracy drop.',
      zh: '基于推理步熵值在注意力头间动态分配 KV-Cache 预算，在精度损失低于 0.3% 的前提下实现 3.4 倍吞吐提升。',
    },
    abstract:
      'Long-horizon reasoning models generate tens of thousands of intermediate tokens, causing KV-cache memory to dominate inference latency. We introduce Adaptive Budgeted Eviction (ABE), a lightweight runtime policy that estimates head-level reasoning sensitivity online and reallocates memory budgets dynamically. Across math and code reasoning benchmarks, ABE cuts memory footprint by 68% while preserving chain-of-thought fidelity.',
    links: {
      pdf: 'https://arxiv.org/pdf/2601.00001.pdf',
      arxiv: 'https://arxiv.org/abs/2601.00001',
      code: 'https://github.com/unyuchen/adaptive-kv',
      project: 'https://unyuchen.github.io/',
    },
    bibtex: `@inproceedings{lin2026adaptivekv,
  title={Adaptive Budgeted KV-Cache Eviction for Long-Horizon Reasoning Models},
  author={Lin, Alex and Chen, Wei and Park, Sarah and Doe, Jane},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026}
}`,
  },
  {
    id: 'lin2026veristep',
    title: 'VeriStep: Process-Level Formal Verification for Code-Generating Language Models',
    authors: ['Alex Lin', 'Daniel Kim', 'Jane Doe'],
    venue: 'International Conference on Learning Representations (ICLR), 2026',
    venueShort: 'ICLR 2026',
    year: 2026,
    category: 'conference',
    selected: true,
    tldr: {
      en: 'Pairs tree-search decoding with lightweight static analyzers to prune invalid code trajectories early during test-time scaling.',
      zh: '将树搜索解码与轻量级静态分析器结合，在测试时扩展阶段提前剪枝无效代码轨迹。',
    },
    abstract:
      'Test-time search substantially improves code generation accuracy, yet naive sampling wastes compute on syntactically or semantically broken branches. VeriStep integrates incremental type-checking and symbolic unit assertions directly into beam expansion, improving Pass@1 by +9.2% on competitive programming and repository-level benchmarks under identical compute budgets.',
    links: {
      pdf: 'https://arxiv.org/pdf/2509.00002.pdf',
      arxiv: 'https://arxiv.org/abs/2509.00002',
      code: 'https://github.com/unyuchen/veristep',
    },
    bibtex: `@inproceedings{lin2026veristep,
  title={VeriStep: Process-Level Formal Verification for Code-Generating Language Models},
  author={Lin, Alex and Kim, Daniel and Doe, Jane},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`,
  },
  {
    id: 'lin2026specserve',
    title: 'SpecServe: Latency-Aware Speculative Decoding for Heterogeneous GPU Clusters',
    authors: ['Alex Lin', 'Ming Liu', 'Elena Rossi', 'Jane Doe'],
    venue: 'arXiv Preprint arXiv:2611.01234',
    venueShort: 'arXiv 2026',
    year: 2026,
    category: 'preprint',
    selected: true,
    tldr: {
      en: 'Co-schedules draft and target models across mixed-generation GPUs using an online acceptance-rate predictor.',
      zh: '利用在线接受率预测器在异构 GPU 集群上协同调度草稿模型与目标模型，显著降低尾延迟。',
    },
    abstract:
      'Speculative decoding accelerates autoregressive generation, but real-world clusters frequently mix GPU generations with asymmetric memory bandwidth and compute profiles. SpecServe formulates draft-target placement and adaptive draft length selection as a joint online scheduling problem, reducing P99 time-per-output-token by 41% in multi-tenant serving workloads.',
    links: {
      arxiv: 'https://arxiv.org/abs/2611.01234',
      code: 'https://github.com/unyuchen/specserve',
    },
    bibtex: `@article{lin2026specserve,
  title={SpecServe: Latency-Aware Speculative Decoding for Heterogeneous GPU Clusters},
  author={Lin, Alex and Liu, Ming and Rossi, Elena and Doe, Jane},
  journal={arXiv preprint arXiv:2611.01234},
  year={2026}
}`,
  },
  {
    id: 'chen2025sparsequant',
    title: 'Hardware-Friendly Mixed-Precision Sparse Attention for Edge Deployment',
    authors: ['Wei Chen', 'Alex Lin', 'Jane Doe'],
    venue: 'Conference on Machine Learning and Systems (MLSys), 2025',
    venueShort: 'MLSys 2025',
    year: 2025,
    category: 'conference',
    selected: false,
    tldr: {
      en: 'Fuses INT4 block-sparse attention kernels for consumer GPUs and Apple Silicon with zero calibration overhead.',
      zh: '面向消费级 GPU 与 Apple Silicon 设计零校准开销的 INT4 块稀疏融合注意力算子。',
    },
    abstract:
      'Deploying long-context models on edge hardware requires co-designing quantization granularity with memory coalescing. We present a fused INT4 block-sparse attention kernel that achieves near-FP16 perplexity while running 2.7x faster on consumer GPUs.',
    links: {
      pdf: 'https://arxiv.org/pdf/2502.00003.pdf',
      code: 'https://github.com/unyuchen/sparse-quant',
    },
    bibtex: `@inproceedings{chen2025sparsequant,
  title={Hardware-Friendly Mixed-Precision Sparse Attention for Edge Deployment},
  author={Chen, Wei and Lin, Alex and Doe, Jane},
  booktitle={Proceedings of Machine Learning and Systems (MLSys)},
  year={2025}
}`,
  },
];
