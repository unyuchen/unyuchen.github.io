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
      en: 'University of Macau',
      zh: '澳门大学',
    },
    degree: {
      en: 'M.Sc. in Artificial Intelligence',
      zh: '人工智能专业 · 硕士（在读）',
    },
    period: '2026.08 – Present',
    location: {
      en: 'Macau, China',
      zh: '中国 · 澳门',
    },
    details: [
      {
        en: 'Advisor: <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a> · Roles: Research Assistant (RA) & Teaching Assistant (TA)',
        zh: '导师：<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a> · 担任科研助理（RA）与教学助理（TA）',
      },
      {
        en: 'Research Focus: Trustworthy AI, Reinforcement Learning, and Multimodal Learning',
        zh: '研究方向：可信人工智能（Trustworthy AI）、强化学习、多模态学习',
      },
    ],
  },
  {
    school: {
      en: 'Shandong Agricultural University',
      zh: '山东农业大学',
    },
    degree: {
      en: 'B.Eng. in Artificial Intelligence',
      zh: '人工智能专业 · 工学学士',
    },
    period: '2022.09 – 2026.06',
    location: {
      en: "Tai'an, Shandong, China",
      zh: '中国 · 山东泰安',
    },
    details: [],
  },
];

export const experiences: ExperienceItem[] = [
  {
    organization: {
      en: "Prof. Gaojie Jin's Research Lab, University of Macau",
      zh: '澳门大学 金高杰教授课题组',
    },
    role: {
      en: 'Research Assistant (RA)',
      zh: '科研助理（RA）',
    },
    period: '2026.08 – Present',
    location: {
      en: 'Macau, China',
      zh: '中国 · 澳门',
    },
    type: 'research',
    highlights: [
      {
        en: 'Conducting graduate research on Trustworthy AI, Reinforcement Learning, and Multimodal Learning under the supervision of <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a>.',
        zh: '在<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a>指导下开展可信人工智能（Trustworthy AI）、强化学习与多模态学习方向的研究工作。',
      },
    ],
  },
  {
    organization: {
      en: 'University of Macau',
      zh: '澳门大学',
    },
    role: {
      en: 'Teaching Assistant (TA)',
      zh: '教学助理（TA）',
    },
    period: '2026.08 – Present',
    location: {
      en: 'Macau, China',
      zh: '中国 · 澳门',
    },
    type: 'research',
    highlights: [
      {
        en: 'Teaching Assistant for CISC7404-002: Special Topics in Artificial Intelligence (Trustworthy AI), Semester 1, 2026.',
        zh: '担任课程 2026-1-CISC7404-002《人工智能专题：可信人工智能（Special Topics in Artificial Intelligence: Trustworthy AI）》教学助理。',
      },
    ],
  },
];

export const awards: AwardItem[] = [
  {
    year: '2026.11',
    title: {
      en: 'Second Runner-up (3rd Place), 6th Guangdong-Hong Kong-Macao College Students Data Analysis Competition on Public Governance ("Zhugong Cup")',
      zh: '第六届粤港澳大学生公共治理数据分析大赛（“筑工杯”）季军',
    },
    issuer: {
      en: 'Guangdong-Hong Kong-Macao Public Governance Competition',
      zh: '粤港澳大学生公共治理数据分析大赛组委会',
    },
  },
  {
    year: '2026.08',
    title: {
      en: "Full Master's Funding (Graduate Assistantship)",
      zh: '澳门大学硕士全额资助（Full Funding）',
    },
    issuer: {
      en: 'University of Macau',
      zh: '澳门大学',
    },
  },
  {
    year: '2024.12',
    title: {
      en: 'University Scholarship',
      zh: '山东农业大学奖学金',
    },
    issuer: {
      en: 'Shandong Agricultural University',
      zh: '山东农业大学',
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: { en: 'Languages', zh: '编程语言' },
    items: ['Python', 'C++'],
  },
  {
    category: { en: 'AI & ML Frameworks', zh: '人工智能与深度学习框架' },
    items: ['PyTorch', 'HuggingFace'],
  },
  {
    category: { en: 'Systems & Tooling', zh: '系统与科研工具' },
    items: ['Linux', 'Git', 'LaTeX'],
  },
];

export interface LeadershipItem {
  role: LocalizedText;
  organization: LocalizedText;
  period: string;
  description: LocalizedText;
}

export const leadershipItems: LeadershipItem[] = [
  {
    role: {
      en: 'Campus Ambassador',
      zh: '校园大使（Campus Ambassador）',
    },
    organization: {
      en: 'Faculty of Information Science and Computing & Faculty of Engineering, University of Macau',
      zh: '澳门大学 信息学院与工学院',
    },
    period: '2026.08 – Present',
    description: {
      en: 'Coordinated graduate admissions promotion and inter-university outreach across 30+ Project 985 and 211 universities in Mainland China, supervised by <a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">Ms. Grace Ka Man Chio</a>.',
      zh: '在<a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">赵家雯老师</a>指导下负责研究生招生宣传与高校外联，累计对接联系内地 30 余所 985、211 高校。',
    },
  },
  {
    role: {
      en: 'House Tutor',
      zh: '研究生宿舍导师（House Tutor）',
    },
    organization: {
      en: 'Postgraduate House (PGH), University of Macau',
      zh: '澳门大学 研究生宿舍（PGH）',
    },
    period: '2026.08 – Present',
    description: {
      en: 'Co-organized 2 residential community events, assisted with daily hall operations, and mediated interpersonal conflicts among postgraduate residents.',
      zh: '协助策划并举办 2 场研究生社区活动，参与宿舍日常服务管理并协调化解住宿生矛盾。',
    },
  },
];

export const serviceItems: LocalizedText[] = [];
