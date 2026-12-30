import { SOURCES, SOURCE_MAP } from './documents/sources';
import { TIMELINE_EVENTS, TIMELINE_EVENT_MAP } from './events/timelineEvents';
import { BATTLES, BATTLE_MAP } from './battles/battles';
import { MEETINGS, MEETING_MAP } from './meetings/meetings';
import { PEOPLE, PERSON_MAP } from './people/people';
import { PERSON_RELATIONS } from './people/relations';
import { CONTROVERSIES, CONTROVERSY_MAP } from './controversies/controversies';
import { CHAPTERS, CHAPTER_MAP } from './chapters/chapters';
import { MAO_POWER_TIMELINE } from './maoPowerTimeline';
import {
  PRE_DEPARTURE_POWER_STRUCTURE_1934,
  JUNE_1935_FORCE_COMPARISON,
  LEFT_RIGHT_COLUMN_SNAPSHOTS,
  KEY_TELEGRAMS_1935,
} from './armies/formations';

export {
  SOURCES,
  SOURCE_MAP,
  TIMELINE_EVENTS,
  TIMELINE_EVENT_MAP,
  BATTLES,
  BATTLE_MAP,
  MEETINGS,
  MEETING_MAP,
  PEOPLE,
  PERSON_MAP,
  PERSON_RELATIONS,
  CONTROVERSIES,
  CONTROVERSY_MAP,
  CHAPTERS,
  CHAPTER_MAP,
  MAO_POWER_TIMELINE,
  PRE_DEPARTURE_POWER_STRUCTURE_1934,
  JUNE_1935_FORCE_COMPARISON,
  LEFT_RIGHT_COLUMN_SNAPSHOTS,
  KEY_TELEGRAMS_1935,
};

export interface PortalEntry {
  number: number;
  title: string;
  shortTitle: string;
  path: string;
  description: string;
  isCore?: boolean;
  group: 'overview' | 'core' | 'armies' | 'archives' | 'perspectives';
}

export const SIXTEEN_PORTALS: PortalEntry[] = [
  { number: 1, title: '长征全景', shortTitle: '全景总览', path: '/', description: '1934—1936 年代轴、缩略路线图与十六专题总入口', group: 'overview' },
  { number: 2, title: '历史背景与第五次反围剿', shortTitle: '历史背景', path: '/background', description: '中央苏区困局、1934权力结构图与战略转移抉择', group: 'overview' },
  { number: 3, title: '长征完整时间线', shortTitle: '完整时间线', path: '/timeline', description: '85个按日系年节点，支持方面军与阶段筛选', group: 'overview' },
  { number: 4, title: '长征动态路线地图', shortTitle: '动态地图', path: '/map', description: '离线可交互路线图：按月播放、左右路军分合与古今地名', group: 'overview' },
  { number: 5, title: '毛泽东的崛起与领导权变化', shortTitle: '毛泽东权力演变', path: '/mao-power', description: '五阶段连续政治军事权力史与交互职务演进矩阵', isCore: true, group: 'core' },
  { number: 6, title: '红一方面军军事指挥史', shortTitle: '军事指挥与四渡赤水', path: '/military-command', description: '指挥体制三阶段演进与四渡赤水逐次电报复盘', isCore: true, group: 'core' },
  { number: 7, title: '红四方面军与张国焘', shortTitle: '红四方面军', path: '/fourth-front-army', description: '鄂豫皖、川陕八万大军、嘉陵江西征与西路军', group: 'armies' },
  { number: 8, title: '红二方面军长征', shortTitle: '红二方面军', path: '/second-front-army', description: '湘鄂川黔、乌蒙回旋、石鼓渡江与甘孜政治协调', group: 'armies' },
  { number: 9, title: '北上与南下：一、四方面军之争', shortTitle: '一四方面军分歧', path: '/first-fourth-dispute', description: '实力对比、左右路军切换图、电报往来与“密电争议”考辨', isCore: true, group: 'core' },
  { number: 10, title: '重要会议与战略决策', shortTitle: '会议档案', path: '/meetings', description: '16场关键会议的议题、分歧、正式决定与文献依据', group: 'archives' },
  { number: 11, title: '主要战役复盘', shortTitle: '战役复盘', path: '/battles', description: '22场战役与行动的十二维深度复盘与伤亡口径', group: 'archives' },
  { number: 12, title: '历史人物档案', shortTitle: '人物档案', path: '/people', description: '54位历史人物履历与按年份切换的人物关系图谱', group: 'archives' },
  { number: 13, title: '争议史实与多方叙述', shortTitle: '争议史实', path: '/controversies', description: '21篇四段式史学考辨：已知事实—证据—分歧—局限', group: 'perspectives' },
  { number: 14, title: '普通人的长征', shortTitle: '普通人视角', path: '/ordinary-people', description: '士兵、女红军、民夫、沿途居民、少数民族与基层国军', group: 'perspectives' },
  { number: 15, title: '原始文献与参考书目', shortTitle: '史料文献库', path: '/sources', description: '可检索史料库：原始文件与事后回忆并列、笔记与收藏', group: 'archives' },
  { number: 16, title: '长征的历史影响', shortTitle: '历史影响', path: '/impact', description: '对中共领导结构、军事学说、西南整合与现代政治的影响', group: 'perspectives' },
];
