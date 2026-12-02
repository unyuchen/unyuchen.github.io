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
    date: '2026.11',
    tag: 'award',
    content: {
      en: 'Won Second Runner-up (3rd Place) in the 6th Guangdong-Hong Kong-Macao College Students Data Analysis Competition on Public Governance ("Zhugong Cup").',
      zh: '荣获第六届粤港澳大学生公共治理数据分析大赛（“筑工杯”）季军。',
    },
  },
  {
    date: '2026.08',
    tag: 'career',
    content: {
      en: 'Enrolled as an M.Sc. student in Artificial Intelligence at the University of Macau, joined <a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">Prof. Gaojie Jin</a>\'s research group, and began serving as a Research Assistant (RA) and Teaching Assistant (TA).',
      zh: '入学澳门大学攻读人工智能硕士，加入<a href="https://alexkael.github.io/" target="_blank" rel="noopener noreferrer" class="academic-link">金高杰教授</a>课题组，并担任科研助理（RA）与教学助理（TA）。',
    },
  },
  {
    date: '2026.06',
    tag: 'career',
    content: {
      en: 'Graduated with a B.Eng. in Artificial Intelligence from Shandong Agricultural University.',
      zh: '本科毕业于山东农业大学人工智能专业。',
    },
  },
];
