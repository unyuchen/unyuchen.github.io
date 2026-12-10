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
  /** 首屏 2-3 行通用双栖总纲，引出 Academic 与 Life 两大板块 */
  generalIntro: LocalizedText;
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
    en: 'Yuchen Liu',
    zh: '刘钰宸',
  },
  highlightAuthorNames: ['Yuchen Liu', 'Yuchen Liu*', 'Y. Liu', 'Liu, Yuchen', '刘钰宸'],
  headline: {
    en: 'M.Sc. Student in Artificial Intelligence · Research & Teaching Assistant',
    zh: '人工智能硕士研究生 · 科研助理 / 教学助理',
  },
  affiliation: {
    en: 'University of Macau',
    zh: '澳门大学 人工智能专业',
  },
  location: {
    en: 'Macau, China',
    zh: '中国 · 澳门',
  },
  emailUser: 'liu.yuchen',
  emailDomain: 'connect.um.edu.mo',
  avatar: '/images/avatar.jpg',
  statusBanner: null,
  generalIntro: {
    en: 'M.Sc. student in Artificial Intelligence at the University of Macau (advised by <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a>), researching trustworthy and generalizable intelligent systems—and off duty, climbing 5,000m+ snow mountains, chatting on Class A Amateur Radio, and serving the campus community.',
    zh: '澳门大学人工智能硕士研究生（师从<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a>），专注于可信人工智能与高效智能系统构建；科研之外，攀登五千米级雪山、持 A 类执照在电波里交友聊天，并持续参与校园社群与技术公益。',
  },
  bioParagraphs: [
    {
      en: 'I am an M.Sc. student in Artificial Intelligence at the University of Macau, advised by <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a>, where I also serve as a Research Assistant and Teaching Assistant. Previously, I received my B.Eng. in Artificial Intelligence from Shandong Agricultural University.',
      zh: '我目前就读于澳门大学人工智能专业（硕士在读），师从<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a>，并同时担任科研助理与教学助理。此前，我本科毕业于山东农业大学人工智能专业。',
    },
    {
      en: 'My research focuses on Trustworthy AI, Reinforcement Learning, and Multimodal Learning. I am interested in developing reliable, aligned, and generalizable intelligent systems that perform safely and effectively across complex real-world modalities.',
      zh: '我的研究方向主要聚焦于可信人工智能（Trustworthy AI）、强化学习（Reinforcement Learning）与多模态学习（Multimodal Learning），致力于构建在复杂多模态场景下更加可靠、安全且具备强泛化能力的智能系统。',
    },
  ],
  researchInterests: [
    { en: 'Trustworthy AI & Alignment', zh: '可信人工智能与模型对齐' },
    { en: 'Reinforcement Learning', zh: '强化学习（RL）' },
    { en: 'Multimodal Learning', zh: '多模态学习' },
  ],
  academicCvUrl: '',
  industryResumeUrl: '',
  socials: [
    { label: 'GitHub', href: 'https://github.com/unyuchen', icon: 'github' },
  ],
  lastUpdated: '2026-12',
};
