import type { LocalizedText } from '../i18n/ui';

/**
 * ============================================================
 * 核心个人资料配置（后续替换真实信息时优先修改本文件）
 * ============================================================
 */
export interface SocialLink {
  label: string;
  href: string;
  icon: 'scholar' | 'github' | 'arxiv' | 'orcid' | 'linkedin' | 'x' | 'email';
}

export interface ProfileConfig {
  name: LocalizedText;
  /** 论文作者列表中用于自动高亮加粗的姓名匹配项（可填多个变体） */
  highlightAuthorNames: string[];
  headline: LocalizedText;
  affiliation: LocalizedText;
  location: LocalizedText;
  /** 拆分邮箱以降低被简单爬虫抓取的概率 */
  emailUser: string;
  emailDomain: string;
  /** 放在 public/images/ 下，例如 "/images/avatar.jpg" */
  avatar: string;
  /** 申请博士 / 求职状态提示条（设为 null 可隐藏） */
  statusBanner: LocalizedText | null;
  bioParagraphs: LocalizedText[];
  researchInterests: LocalizedText[];
  /**
   * 放入 public/files/Academic_CV.pdf 和 Industry_Resume.pdf 后，
   * 分别填写 "/files/Academic_CV.pdf" 与 "/files/Industry_Resume.pdf"。
   * 留空字符串 "" 时按钮将提示占位状态。
   */
  academicCvUrl: string;
  industryResumeUrl: string;
  socials: SocialLink[];
  lastUpdated: string;
}

export const profile: ProfileConfig = {
  name: {
    en: 'Alex Lin',
    zh: '林知行 (Alex Lin)',
  },
  highlightAuthorNames: ['Alex Lin', 'Alex Lin*', 'Z. Lin', 'Zhixing Lin'],
  headline: {
    en: 'M.S. Student in Computer Science · AI Systems & Reasoning',
    zh: '计算机科学硕士研究生 · 人工智能系统与推理方向',
  },
  affiliation: {
    en: 'Department of Computer Science, Example University',
    zh: '示例大学 计算机科学与技术系',
  },
  location: {
    en: 'Beijing / Open to Global Relocation',
    zh: '北京 · 接受全球攻博与工作地点',
  },
  emailUser: 'alex.lin',
  emailDomain: 'example.edu',
  avatar: '/images/avatar-placeholder.svg',
  statusBanner: {
    en: 'Actively applying for Fall 2027 Ph.D. positions in ML Systems / Efficient LLMs, and open to Research Scientist / MLE roles.',
    zh: '正在申请 2027 秋季 CS / AI 方向博士（关注高效大模型与机器学习系统），同时开放科研实习与算法/系统工程师机会。',
  },
  bioParagraphs: [
    {
      en: 'I am a final-year M.S. student in Computer Science at Example University, advised by Prof. Jane Doe in the Intelligent Systems Lab. Previously, I received my B.Eng. in Computer Science with Highest Honors.',
      zh: '我目前就读于示例大学计算机科学与技术系（硕士研究生），在智能系统实验室师从 Jane Doe 教授。此前，我以荣誉毕业生身份获得计算机科学与技术工学学士学位。',
    },
    {
      en: 'My research lies at the intersection of efficient foundation models, structured reasoning, and machine learning systems. I am passionate about designing theoretically grounded algorithms and building open-source inference engines that make frontier AI models faster, verifiable, and accessible.',
      zh: '我的研究聚焦于高效基础模型、结构化推理与机器学习系统的交叉领域。我致力于将严谨的算法设计与高性能开源推理系统结合，使前沿大模型更加高效、可验证且易于部署。',
    },
    {
      en: 'Beyond research, I enjoy systems programming in C++/Rust and Python, and have interned on large-scale LLM inference infrastructure teams.',
      zh: '在科研之外，我热衷于 C++ / Rust / Python 系统工程实践，并曾在大规模大模型推理基础设施团队担任研发实习生。',
    },
  ],
  researchInterests: [
    { en: 'Efficient LLM Inference & Systems', zh: '高效大模型推理与机器学习系统' },
    { en: 'Test-Time Compute & Structured Reasoning', zh: '测试时计算与结构化推理' },
    { en: 'Sparse Attention & Quantization', zh: '稀疏注意力与低比特量化' },
    { en: 'Verifiable Code & Agent Workflows', zh: '可验证代码生成与智能体工作流' },
  ],
  academicCvUrl: '',
  industryResumeUrl: '',
  socials: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/', icon: 'scholar' },
    { label: 'GitHub', href: 'https://github.com/unyuchen', icon: 'github' },
    { label: 'arXiv', href: 'https://arxiv.org/', icon: 'arxiv' },
    { label: 'ORCID', href: 'https://orcid.org/', icon: 'orcid' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  ],
  lastUpdated: '2026-12',
};
