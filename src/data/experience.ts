import type { LocalizedText } from '../i18n/ui';

/**
 * 教育背景、科研/实习经历、荣誉奖项、技能与学术服务
 */
export interface EducationItem {
  school: LocalizedText;
  degree: LocalizedText;
  period: string;
  location: LocalizedText;
  details: LocalizedText[];
}

export interface ExperienceItem {
  organization: LocalizedText;
  role: LocalizedText;
  period: string;
  location: LocalizedText;
  type: 'research' | 'industry';
  highlights: LocalizedText[];
}

export interface AwardItem {
  year: string;
  title: LocalizedText;
  issuer: LocalizedText;
}

export interface SkillGroup {
  category: LocalizedText;
  items: string[];
}

export const education: EducationItem[] = [
  {
    school: {
      en: 'Example University',
      zh: '示例大学',
    },
    degree: {
      en: 'M.S. in Computer Science',
      zh: '计算机科学与技术 · 工学硕士',
    },
    period: '2024.09 – 2027.06 (Expected)',
    location: {
      en: 'Beijing, China',
      zh: '中国 · 北京',
    },
    details: [
      {
        en: 'GPA: 3.92 / 4.00 · Advisor: Prof. Jane Doe (Intelligent Systems Lab)',
        zh: 'GPA: 3.92 / 4.00 · 导师：Jane Doe 教授（智能系统实验室）',
      },
      {
        en: 'Thesis Focus: Memory-Efficient Inference and Verifiable Reasoning for Large Language Models',
        zh: '学位论文方向：面向大语言模型的内存高效推理与可验证推理机制',
      },
    ],
  },
  {
    school: {
      en: 'Example University',
      zh: '示例大学',
    },
    degree: {
      en: 'B.Eng. in Computer Science and Technology (Highest Honors)',
      zh: '计算机科学与技术 · 工学学士（荣誉毕业生）',
    },
    period: '2020.09 – 2024.06',
    location: {
      en: 'Beijing, China',
      zh: '中国 · 北京',
    },
    details: [
      {
        en: 'GPA: 3.95 / 4.00 (Rank: 3 / 160)',
        zh: 'GPA: 3.95 / 4.00（专业排名 3 / 160）',
      },
      {
        en: 'Core Coursework: Machine Learning, Operating Systems, Compilers, Distributed Systems, Convex Optimization',
        zh: '核心课程：机器学习、操作系统、编译原理、分布式系统、凸优化',
      },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    organization: {
      en: 'Frontier AI Lab — Inference Infrastructure Group',
      zh: 'Frontier AI Lab · 推理基础设施团队',
    },
    role: {
      en: 'Research & Systems Engineering Intern',
      zh: '科研与系统研发实习生',
    },
    period: '2026.05 – 2026.08',
    location: {
      en: 'Shanghai / Remote',
      zh: '上海 / 远程',
    },
    type: 'industry',
    highlights: [
      {
        en: 'Designed a prefix-cache-aware speculative decoding scheduler deployed on a 64-GPU internal testbed, cutting P99 decode latency by 38%.',
        zh: '设计并实现前缀缓存感知的投机解码调度器，在 64 卡内部集群上将 P99 解码延迟降低 38%。',
      },
      {
        en: 'Authored fused Triton verification kernels and contributed benchmark suites back to the open-source ecosystem.',
        zh: '编写融合 Triton 验证算子，并将评测基准套件回馈至开源社区。',
      },
    ],
  },
  {
    organization: {
      en: 'Intelligent Systems Lab, Example University',
      zh: '示例大学 智能系统实验室',
    },
    role: {
      en: 'Graduate Research Assistant',
      zh: '研究生科研助理',
    },
    period: '2024.09 – Present',
    location: {
      en: 'Beijing, China',
      zh: '中国 · 北京',
    },
    type: 'research',
    highlights: [
      {
        en: 'Leading projects on adaptive KV-cache eviction and verifiable test-time search, resulting in publications at NeurIPS 2026 and ICLR 2026.',
        zh: '主导自适应 KV-Cache 淘汰与可验证测试时搜索课题，成果发表于 NeurIPS 2026 与 ICLR 2026。',
      },
      {
        en: 'Mentored 3 undergraduate students on Triton kernel optimization and reproducible evaluation pipelines.',
        zh: '指导 3 名本科生开展 Triton 算子优化与可复现评测流水线建设。',
      },
    ],
  },
  {
    organization: {
      en: 'CloudScale Systems Inc.',
      zh: 'CloudScale 系统有限公司',
    },
    role: {
      en: 'Software Engineering Intern (Core Runtime)',
      zh: '软件工程实习生（核心运行时团队）',
    },
    period: '2023.07 – 2023.10',
    location: {
      en: 'Shenzhen, China',
      zh: '中国 · 深圳',
    },
    type: 'industry',
    highlights: [
      {
        en: 'Optimized lock-free ring buffers and telemetry batching in Rust/C++, reducing tail CPU overhead by 22% under peak load.',
        zh: '使用 Rust/C++ 优化无锁环形缓冲区与监控批处理链路，在峰值负载下将尾部 CPU 开销降低 22%。',
      },
    ],
  },
];

export const awards: AwardItem[] = [
  {
    year: '2026',
    title: {
      en: 'NeurIPS 2026 Spotlight Paper',
      zh: 'NeurIPS 2026 Spotlight 亮点论文',
    },
    issuer: {
      en: 'NeurIPS Foundation',
      zh: 'NeurIPS 组委会',
    },
  },
  {
    year: '2025',
    title: {
      en: 'National Graduate Scholarship (Top 2%)',
      zh: '研究生国家奖学金（前 2%）',
    },
    issuer: {
      en: 'Ministry of Education',
      zh: '教育部',
    },
  },
  {
    year: '2024',
    title: {
      en: 'Outstanding Undergraduate Thesis & Highest Honors Graduate',
      zh: '优秀本科毕业论文 & 荣誉毕业生',
    },
    issuer: {
      en: 'Example University',
      zh: '示例大学',
    },
  },
  {
    year: '2023',
    title: {
      en: 'ICPC Regional Contest — Gold Medal',
      zh: 'ICPC 国际大学生程序设计竞赛区域赛金奖',
    },
    issuer: {
      en: 'ICPC Asia East Continent',
      zh: 'ICPC 亚洲东大陆赛区',
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: { en: 'Programming Languages', zh: '编程语言' },
    items: ['Python', 'C++20', 'CUDA', 'Rust', 'TypeScript', 'Bash'],
  },
  {
    category: { en: 'ML & Systems Frameworks', zh: '机器学习与系统框架' },
    items: ['PyTorch', 'Triton', 'vLLM', 'SGLang', 'HuggingFace', 'NCCL', 'Nsight Compute'],
  },
  {
    category: { en: 'Infrastructure & Tooling', zh: '工程与基础设施' },
    items: ['Linux', 'Docker', 'Kubernetes', 'Git', 'CMake', 'Prometheus', 'LaTeX'],
  },
];

export const serviceItems: LocalizedText[] = [
  {
    en: 'Reviewer: NeurIPS 2026, ICLR 2026, ICML 2026, MLSys 2026',
    zh: '审稿人：NeurIPS 2026、ICLR 2026、ICML 2026、MLSys 2026',
  },
  {
    en: 'Teaching Assistant: CS 342 — Machine Learning Systems (Fall 2025), CS 201 — Operating Systems (Spring 2025)',
    zh: '课程助教：CS 342《机器学习系统》（2025 秋）、CS 201《操作系统》（2025 春）',
  },
];
