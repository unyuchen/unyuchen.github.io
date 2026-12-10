import type { LocalizedText } from '../i18n/ui';

/**
 * ============================================================
 * Life & Exploration (/life & /zh/life) 生活与探索板块数据
 * 提示：后续如有实拍照片，将图片放入 public/images/life/ 下，
 * 并在对应条目的 image 字段填入 '/images/life/xxx.jpg' 即可自动点亮实拍大图。
 * ============================================================
 */

export interface LifeStat {
  value: string;
  label: LocalizedText;
}

export interface MountainItem {
  id: string;
  name: LocalizedText;
  elevation: string;
  location: LocalizedText;
  date: string;
  status: LocalizedText;
  /** 可选实拍图路径，例如 '/images/life/haba.jpg'；留空时自动展示极简山峰海拔线卡片 */
  image?: string;
  reflection: LocalizedText;
}

export interface AmateurRadioProfile {
  badge: LocalizedText;
  licensedDate: string;
  title: LocalizedText;
  privacyNote: LocalizedText;
  /** 可选电台/通联照片路径，例如 '/images/life/radio.jpg' */
  image?: string;
  description: LocalizedText;
  tags: LocalizedText[];
}

export interface CommunityStoryItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: string;
  badge: LocalizedText;
  /** 可选活动现场照片路径，例如 '/images/life/speaking-2026.jpg' */
  image?: string;
  story: LocalizedText;
}

export const lifeHero = {
  eyebrow: {
    en: 'Beyond the Lab',
    zh: '科研之外',
  },
  title: {
    en: 'Mountains, Airwaves & Community',
    zh: '雪山、电波与校园故事',
  },
  intro: {
    en: 'Outside of AI research and code, I recharge at high altitude, enjoy unhurried conversations with strangers-turned-friends across amateur radio waves, and stay actively involved in the campus communities around me.',
    zh: '在人工智能科研与代码世界之外，我习惯到高海拔雪山里寻找专注与平静，享受在业余无线电波里与天南海北的朋友畅快聊天，也乐于投身身边的校园社群与技术公益。',
  },
  stats: [
    {
      value: '5,396 m',
      label: {
        en: 'Haba Snow Mountain Summit · 2024.09',
        zh: '哈巴雪山主峰登顶 · 2024.09',
      },
    },
    {
      value: 'Class A',
      label: {
        en: 'Amateur Radio License · 2024.11',
        zh: '业余无线电 A 类执照 · 2024.11',
      },
    },
    {
      value: '30+',
      label: {
        en: 'Universities Connected & Community Service',
        zh: '对接内地高校外联与校园服务',
      },
    },
  ] satisfies LifeStat[],
};

export const mountains: MountainItem[] = [
  {
    id: 'haba-snow-mountain',
    name: {
      en: 'Haba Snow Mountain',
      zh: '哈巴雪山',
    },
    elevation: '5,396 m',
    location: {
      en: 'Shangri-La, Diqing, Yunnan',
      zh: '云南 · 迪庆香格里拉',
    },
    date: '2024.09',
    status: {
      en: 'Summited',
      zh: '成功登顶',
    },
    image: '',
    reflection: {
      en: 'Summited the 5,396-meter main peak above Tiger Leaping Gorge in September 2024. High-altitude mountaineering shares the same rhythm as long-horizon research: steady breathing in thin air, respect for nature and uncertainty, and patient step-by-step progress before dawn.',
      zh: '2024 年 9 月成功登顶海拔 5,396 米的哈巴雪山主峰。高海拔攀登与长周期的科研探索有着相似的节律——在黎明前的寒冷与稀薄空气中调整呼吸、敬畏自然与未知，一步一脚印地稳步向上。',
    },
  },
];

export const amateurRadio: AmateurRadioProfile = {
  badge: {
    en: 'Class A Operator License',
    zh: '业余无线电 A 类操作证书',
  },
  licensedDate: '2024.11',
  title: {
    en: 'Licensed Class A Amateur Radio Operator',
    zh: '业余无线电 A 类执照持有者',
  },
  privacyNote: {
    en: 'Callsign kept private on public web · 73!',
    zh: '公开网页隐去个人呼号 · 73!',
  },
  image: '',
  description: {
    en: 'Earned my Class A Amateur Radio qualification in November 2024. What draws me most to ham radio is the warmth of human connection over the airwaves—striking up candid, unhurried conversations with fellow operators from all walks of life across pure radio signals.',
    zh: '于 2024 年 11 月考取业余无线电 A 类操作证书。相比冰冷的器材参数，最让我着迷的是电波背后的烟火气与人情味——通过纯粹的无线电信号，与天南海北、不同行业与背景的朋友在空中相遇、真诚聊天。',
  },
  tags: [
    { en: 'Class A Qualification', zh: 'A 类操作资质' },
    { en: 'On-Air Ragchewing & QSO', zh: '空中通联与电波聊天' },
    { en: 'Radio Culture', zh: '无线电通信文化' },
  ],
};

export const communityStories: CommunityStoryItem[] = [
  {
    id: 'um-public-speaking-2026',
    role: {
      en: 'Coordination Team Leader',
      zh: '协调团队负责人（Coordination Team Leader）',
    },
    organization: {
      en: 'UM 45th Anniversary: World Universities Public Speaking Invitational Championship · Student Affairs Office, UM',
      zh: '澳门大学 45 周年校庆：2026 年全球大学演讲邀请赛 · 澳门大学学生事务部',
    },
    period: '2026.08',
    badge: {
      en: 'Certificate of Appreciation',
      zh: '学生事务部感谢状',
    },
    image: '',
    story: {
      en: 'Led the student coordination team for the World Universities Public Speaking Invitational Championship celebrating the 45th Anniversary of the University of Macau, facilitating cross-university delegate hospitality and on-site tournament operations.',
      zh: '担任庆祝澳门大学 45 周年校庆“2026 年全球大学演讲邀请赛”协调团队负责人，统筹跨校参赛代表联络接待与赛事现场协同运转，获澳门大学学生事务部颁发感谢状。',
    },
  },
  {
    id: 'um-campus-ambassador',
    role: {
      en: 'Campus Ambassador',
      zh: '校园大使（Campus Ambassador）',
    },
    organization: {
      en: 'Faculty of Information Science and Computing & Faculty of Engineering, University of Macau',
      zh: '澳门大学 信息学院与工学院',
    },
    period: '2026.08 – Present',
    badge: {
      en: '30+ Universities · Public-Good Portal',
      zh: '30+ 高校外联 · 公益答疑建站',
    },
    image: '',
    story: {
      en: 'Supervised by <a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">Ms. Grace Ka Man Chio</a>, connected with 30+ Project 985 and 211 universities across Mainland China for graduate admissions sharing, and built the open-source public-good <a href="https://umacauapply.site/chat" target="_blank" rel="noopener noreferrer" class="academic-link">UM Admissions Q&A Portal</a> (<a href="https://github.com/unyuchen/um-admissions-rag-cms" target="_blank" rel="noopener noreferrer" class="academic-link">GitHub</a>) to help applicants navigate admissions policies.',
      zh: '在<a href="https://fic.um.edu.mo/zh-hant/people/gracechio/" target="_blank" rel="noopener noreferrer" class="academic-link">赵家雯老师</a>指导下累计对接联系内地 30 余所 985、211 高校开展硕博招生分享；并利用课余时间开发开源了公益向<a href="https://umacauapply.site/chat" target="_blank" rel="noopener noreferrer" class="academic-link">信息学院与工学院硕博申请智能咨询网站</a>（<a href="https://github.com/unyuchen/um-admissions-rag-cms" target="_blank" rel="noopener noreferrer" class="academic-link">GitHub</a>），帮申请的学弟学妹少走弯路。',
    },
  },
  {
    id: 'um-house-tutor',
    role: {
      en: 'House Tutor',
      zh: '研究生宿舍导师（House Tutor）',
    },
    organization: {
      en: 'Postgraduate House (PGH), University of Macau',
      zh: '澳门大学 研究生宿舍（PGH）',
    },
    period: '2026.08 – Present',
    badge: {
      en: 'Residential Community',
      zh: '研究生宿生社区',
    },
    image: '',
    story: {
      en: 'Co-organized 2 residential community events, assisted with daily hall operations, and mediated interpersonal conflicts among postgraduate residents to foster a supportive living community.',
      zh: '协助策划并举办 2 场研究生宿生社区交流活动，参与宿舍日常服务管理，并在日常相处中耐心协调化解住宿生矛盾。',
    },
  },
  {
    id: 'sdau-nic-lead',
    role: {
      en: 'Student Technical Lead',
      zh: '学生团队负责人（Student Technical Lead）',
    },
    organization: {
      en: 'Network and Information Center, Shandong Agricultural University',
      zh: '山东农业大学 网络与信息中心',
    },
    period: '2023.05 – 2025.01',
    badge: {
      en: 'Campus IT Team Lead',
      zh: '校园网络与多媒体运维',
    },
    image: '',
    story: {
      en: 'Led the student technical team for nearly two years during my undergraduate years—handling campus network troubleshooting, multimedia classroom operations, and computer hardware/software support for faculty.',
      zh: '本科期间担任学校网络与信息中心学生负责人近两年，带着学生技术团队穿梭于教学楼与教研室之间，负责校园网络维修、多媒体教室运维及教师电脑软硬件排障。',
    },
  },
  {
    id: 'yichun-outstanding-volunteer-2024',
    role: {
      en: 'Outstanding Volunteer of Yichun City',
      zh: '宜春市优秀志愿者',
    },
    organization: {
      en: 'Municipal Volunteer Service Recognition · Yichun, Jiangxi',
      zh: '江西省宜春市 · 市级志愿服务表彰',
    },
    period: '2024',
    badge: {
      en: 'Municipal Volunteer Honor',
      zh: '市级志愿服务荣誉',
    },
    image: '',
    story: {
      en: 'Honored as an Outstanding Volunteer of Yichun City in 2024 in recognition of sustained dedication to local public welfare and municipal community volunteer service.',
      zh: '积极参与家乡地方公益与社会志愿服务工作，于 2024 年获评“宜春市优秀志愿者”荣誉称号。',
    },
  },
  {
    id: 'sdau-student-union-head',
    role: {
      en: 'Department Head, Student Union',
      zh: '学生会部门负责人（Department Head, Student Union）',
    },
    organization: {
      en: 'Student Union, Shandong Agricultural University',
      zh: '山东农业大学 学生会',
    },
    period: '2023.06 – 2024.03',
    badge: {
      en: 'Student Union Leadership',
      zh: '学生会部门骨干',
    },
    image: '',
    story: {
      en: 'Served as a Department Head in the university Student Union during my undergraduate studies, organizing campus student activities, coordinating cross-department teamwork, and supporting everyday student affairs.',
      zh: '本科期间担任学生会部门负责人，负责部门日常工作统筹与校园学生活动组织策划，协同跨部门学生骨干服务同学日常校园生活。',
    },
  },
];
