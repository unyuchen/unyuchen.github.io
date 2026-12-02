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
    id: 'nano-spec',
    name: {
      en: 'NanoSpec — Lightweight Speculative Decoding Engine',
      zh: 'NanoSpec — 轻量级投机解码推理引擎',
    },
    tagline: {
      en: 'Modular C++/CUDA + Python runtime for benchmarking draft-target decoding algorithms.',
      zh: '模块化 C++/CUDA + Python 推理引擎，用于快速验证和部署投机解码算法。',
    },
    description: {
      en: 'Designed a clean paged-KV runtime with zero-copy tree verification kernels and automated profiling dashboards. Adopted by 4 academic labs for reproducible inference experiments.',
      zh: '从零设计分页 KV 管理与零拷贝树验证 CUDA 算子，并内置自动化性能剖析面板，已被 4 个高校实验室用于可复现推理实验。',
    },
    period: '2025 – 2026',
    category: 'opensource',
    featured: true,
    highlightMetric: {
      en: '1.2k+ GitHub Stars · 2.6x Decode Speedup',
      zh: '1.2k+ GitHub Stars · 解码加速 2.6x',
    },
    techStack: ['CUDA', 'C++20', 'PyTorch', 'Triton', 'Python'],
    links: {
      code: 'https://github.com/unyuchen/nanospec',
      docs: 'https://github.com/unyuchen/nanospec#readme',
    },
  },
  {
    id: 'veristep-bench',
    name: {
      en: 'VeriStep Interactive Reasoning Explorer',
      zh: 'VeriStep 推理轨迹可视化与评测套件',
    },
    tagline: {
      en: 'Tree-search visualizer and reproducible evaluation harness for code reasoning models.',
      zh: '面向代码推理模型的树搜索过程可视化工具与标准评测框架。',
    },
    description: {
      en: 'Built an interactive web inspector to debug verifier scores, pruning decisions, and token latency step by step, alongside a parallelized sandboxed execution runner.',
      zh: '开发交互式搜索树检查器，支持逐步回放验证器打分、剪枝路径与延迟分布，并配套高并发沙箱代码评测执行器。',
    },
    period: '2025 – 2026',
    category: 'research',
    featured: false,
    highlightMetric: {
      en: 'ICLR 2026 Artifact · +9.2% Pass@1',
      zh: 'ICLR 2026 开源成果 · Pass@1 提升 9.2%',
    },
    techStack: ['Python', 'TypeScript', 'Docker', 'AST Analysis'],
    links: {
      code: 'https://github.com/unyuchen/veristep',
      paper: 'https://arxiv.org/abs/2509.00002',
    },
  },
  {
    id: 'dist-router',
    name: {
      en: 'FluxRouter — Distributed LLM Gateway & KV-Aware Scheduler',
      zh: 'FluxRouter — 分布式大模型推理网关与 KV 感知调度器',
    },
    tagline: {
      en: 'Prefix-cache-aware request routing layer written in Rust for high-throughput multi-node serving.',
      zh: '基于 Rust 编写的前缀缓存感知请求路由层，面向高吞吐多机大模型在线服务。',
    },
    description: {
      en: 'Implemented consistent radix-tree prefix tracking, dynamic backpressure, and Prometheus telemetry. Cut cross-node cache misses by 54% under bursty production-like traces.',
      zh: '实现一致性基数树前缀追踪、动态背压控制与 Prometheus 监控，在突发生产流量回放中将跨节点缓存未命中率降低 54%。',
    },
    period: '2026',
    category: 'engineering',
    featured: true,
    highlightMetric: {
      en: '-54% Cache Misses · 15k req/s Gateway Overhead <1ms',
      zh: '缓存未命中降低 54% · 网关开销 <1ms',
    },
    techStack: ['Rust', 'Tokio', 'gRPC', 'Kubernetes', 'Prometheus'],
    links: {
      code: 'https://github.com/unyuchen/fluxrouter',
    },
  },
  {
    id: 'triton-microbench',
    name: {
      en: 'Triton Kernel Micro-Benchmarks for Modern Attention',
      zh: '现代注意力算子 Triton 微基准测试集',
    },
    tagline: {
      en: 'Readable reference implementations of FlashAttention, GQA, and block-sparse variants in Triton.',
      zh: '清晰可读的 FlashAttention、GQA 与块稀疏注意力 Triton 参考实现及 roofline 分析脚本。',
    },
    description: {
      en: 'Educational and research-oriented kernel repository with automated roofline plots comparing memory-bound vs. compute-bound regimes across A100 and H100 GPUs.',
      zh: '兼顾教学与科研的算子仓库，内置自动 Roofline 绘图脚本，系统对比 A100/H100 上的访存与计算瓶颈。',
    },
    period: '2025',
    category: 'opensource',
    featured: false,
    highlightMetric: {
      en: '450+ Stars · Used in 2 University Courses',
      zh: '450+ Stars · 被两门高校课程引用',
    },
    techStack: ['Triton', 'PyTorch', 'CUDA', 'Nsight Compute'],
    links: {
      code: 'https://github.com/unyuchen/triton-attention-bench',
    },
  },
];
