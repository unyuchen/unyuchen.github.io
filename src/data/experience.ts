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
  /** academic 默认展示在学术主页与 CV；community 归入 /life 与完整 CV */
  scope?: 'academic' | 'community';
}

export interface SkillGroup {
  category: LocalizedText;
  items: Array<string | LocalizedText>;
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
        en: 'Research Focus: Trustworthy AI (with broader interests in Reinforcement Learning and Multimodal Learning)',
        zh: '课题方向：可信人工智能（Trustworthy AI）；同时关注强化学习与多模态学习',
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
        en: 'Conducting research on Trustworthy AI under the supervision of <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a>.',
        zh: '在<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a>指导下开展可信人工智能（Trustworthy AI）方向的研究工作。',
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
  {
    organization: {
      en: 'Yichun Municipal Bureau of Industry and Information Technology',
      zh: '宜春市工业和信息化局',
    },
    role: {
      en: 'Data Analytics & AI Intern',
      zh: '数据分析与人工智能实习生',
    },
    period: '2024.07 – 2024.08',
    location: {
      en: 'Yichun, Jiangxi, China',
      zh: '中国 · 江西宜春',
    },
    type: 'industry',
    highlights: [
      {
        en: 'Developed Python data pipelines and LLM-agent workflows to analyze operational indicators of above-designated-size industrial enterprises, building visual analytics reports to support municipal policy and executive decision-making.',
        zh: '运用 Python 数据处理流水线与大模型智能体（LLM Agent）分析全市规模以上工业企业运行现状，构建多维数据可视化简报，为部门态势研判与管理决策提供数据支撑。',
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
    scope: 'community',
    title: {
      en: 'Certificate of Appreciation (Coordination Team Leader), UM 45th Anniversary: World Universities Public Speaking Invitational Championship 2026',
      zh: '感谢状（协调团队负责人 / Coordination Team Leader）—— 庆祝澳门大学 45 周年校庆：2026 年全球大学演讲邀请赛',
    },
    issuer: {
      en: 'Student Affairs Office, University of Macau',
      zh: '澳门大学学生事务部',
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
    year: '2024',
    scope: 'community',
    title: {
      en: 'Outstanding Volunteer of Yichun City',
      zh: '宜春市优秀志愿者',
    },
    issuer: {
      en: 'Yichun, Jiangxi',
      zh: '江西省宜春市',
    },
  },
  {
    year: '2023, 2024',
    title: {
      en: 'University Scholarship (Consecutive Recipient, 2023 & 2024)',
      zh: '山东农业大学奖学金（2023、2024 连续两年获奖）',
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
  {
    category: { en: 'Certifications', zh: '资质与证书' },
    items: [
      {
        en: 'Class A Amateur Radio Operator License',
        zh: '业余无线电 A 类操作证书（Class A License）',
      },
    ],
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
      en: 'Coordinated graduate admissions promotion and inter-university outreach across 30+ Project 985 and 211 universities in Mainland China (supervised by <a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">Ms. Grace Ka Man Chio</a>), and open-sourced & deployed an <a href="https://umacauapply.site/chat" target="_blank" rel="noopener noreferrer" class="academic-link">AI-powered M.Sc./Ph.D. admissions Q&A portal</a> (<a href="https://github.com/unyuchen/um-admissions-rag-cms" target="_blank" rel="noopener noreferrer" class="academic-link">GitHub</a>) built on Hybrid RAG, the DeepSeek API, and a zero-code visual CMS.',
      zh: '在<a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">赵家雯老师</a>指导下负责研究生招生宣传与高校外联，累计对接联系内地 30 余所 985、211 高校；独立研发、部署并开源公益向<a href="https://umacauapply.site/chat" target="_blank" rel="noopener noreferrer" class="academic-link">信息学院与工学院硕博申请智能咨询网站</a>（<a href="https://github.com/unyuchen/um-admissions-rag-cms" target="_blank" rel="noopener noreferrer" class="academic-link">GitHub</a>），融合混合 RAG 检索、DeepSeek API 与零代码可视化 CMS 实现自动化智能答疑。',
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
  {
    role: {
      en: 'Student Technical Lead',
      zh: '学生团队负责人（Student Technical Lead）',
    },
    organization: {
      en: 'Network and Information Center, Shandong Agricultural University',
      zh: '山东农业大学 网络与信息中心',
    },
    period: '2023.05 – 2025.01',
    description: {
      en: 'Led the student technical team in campus-wide network troubleshooting, multimedia classroom infrastructure operations, and IT hardware/software support for faculty.',
      zh: '统筹学生运维团队负责校园网络故障排查、多媒体教学设施运维保障及教职工终端技术支持工作。',
    },
  },
  {
    role: {
      en: 'Department Head, Student Union',
      zh: '学生会部门负责人（Department Head, Student Union）',
    },
    organization: {
      en: 'Student Union, Shandong Agricultural University',
      zh: '山东农业大学 学生会',
    },
    period: '2023.06 – 2024.03',
    description: {
      en: 'Directed departmental operations, organized campus-wide student activities, and coordinated cross-department student union initiatives.',
      zh: '负责学生会部门日常运转与校园学生活动组织统筹，协同跨部门团队推进学生服务工作。',
    },
  },
];

export const serviceItems: LocalizedText[] = [];
