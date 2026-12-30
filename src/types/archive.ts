export type EvidenceTier =
  | 'contemporaneous' // 有同时期文件支持的事实
  | 'memoir'          // 当事人事后回忆
  | 'scholarship'     // 学者研究与解释
  | 'disputed'        // 存在争议的说法
  | 'unverified';     // 尚未核实的线索

export type SourceType =
  | 'contemporary_document' // 同时期党政军原始文献/电报/决议
  | 'chronicle'             // 年谱/大事记/档案汇编
  | 'memoir'                // 亲历者回忆录/口述
  | 'kmt_archive'           // 国民政府档案/日记/国军将领回忆
  | 'foreign_report'        // 外国记者调查/域外研究
  | 'scholarship';          // 历史学者专题研究

export type ArmyBranch =
  | 'first_front'   // 红一方面军（中央红军）
  | 'second_front'  // 红二方面军（红二、六军团）
  | 'fourth_front'  // 红四方面军
  | 'twenty_fifth'  // 红二十五军
  | 'west_route'    // 西路军
  | 'kmt_central'   // 国民政府中央军
  | 'regional_army' // 地方实力派军队
  | 'civilian';     // 沿途民众/少数民族/观察者

export interface SourceRecord {
  id: string;
  title: string;
  authorOrOrg: string;
  createdDate: string;
  publishedDate: string;
  sourceType: SourceType;
  editionAndPage: string;
  url?: string;
  supportedFacts: string;
  perspectiveAndLimits: string;
  verificationStatus: EvidenceTier;
  excerpt?: string;
  relatedPersonIds?: string[];
  relatedEventIds?: string[];
}

export interface TimelineEvent {
  id: string;
  date: string; // YYYY-MM-DD or YYYY-MM
  displayDate: string;
  title: string;
  summary: string;
  phase:
    | 'background'
    | 'breakout_xiangjiang'
    | 'zunyi_chishui'
    | 'jinsha_dadu_snow'
    | 'first_fourth_split'
    | 'second_front_march'
    | 'northern_shaanxi_reunion';
  army: ArmyBranch;
  locationHistorical: string;
  locationModern: string;
  coordinates?: [number, number]; // [lng, lat] approximate
  coordinateCertainty?: 'exact' | 'approximate' | 'region_only';
  importance: 'major' | 'standard';
  evidenceTier: EvidenceTier;
  sourceIds: string[];
  relatedPersonIds: string[];
  relatedBattleId?: string;
  relatedMeetingId?: string;
  relatedControversyIds?: string[];
}

export interface BattleRecord {
  id: string;
  name: string;
  dateRange: string;
  startDate: string;
  locationHistorical: string;
  locationModern: string;
  army: ArmyBranch;
  background: string;
  commanders: {
    red: string;
    opponent: string;
  };
  forcesAndEquipment: string;
  terrainAndSupply: string;
  intelligenceAvailable: string;
  originalPlan: string;
  decisionDebates: string;
  executionProcess: string;
  outcome: string;
  casualtiesAndDisputes: string;
  impactOnNextStage: string;
  scholarlyEvaluations: Array<{
    perspective: string;
    view: string;
    evidenceTier: EvidenceTier;
  }>;
  planTypeNote: string; // 区分预先部署、临机调整、受挫后改变、事后总结
  evidenceTier: EvidenceTier;
  sourceIds: string[];
  relatedPersonIds: string[];
  relatedEventIds: string[];
  relatedMeetingIds?: string[];
  chishuiPhase?: 1 | 2 | 3 | 4;
}

export interface MeetingRecord {
  id: string;
  name: string;
  date: string;
  displayDate: string;
  locationHistorical: string;
  locationModern: string;
  participants: string[];
  background: string;
  agenda: string;
  differingViews: string;
  formalDecisions: string;
  subsequentImpact: string;
  documentaryBasisNote: string; // 区分正式决议与事后回忆
  evidenceTier: EvidenceTier;
  sourceIds: string[];
  relatedPersonIds: string[];
  relatedEventIds: string[];
}

export interface PersonRecord {
  id: string;
  name: string;
  courtesyOrAlias?: string;
  lifespan: string;
  camp: 'ccp_first' | 'ccp_second' | 'ccp_fourth' | 'ccp_other' | 'comintern' | 'kmt_central' | 'regional_warlord' | 'observer';
  roleTag: string;
  preLongMarchBio: string;
  positionsDuringLongMarch: Array<{
    period: string;
    partyPost?: string;
    militaryPost?: string;
    note?: string;
  }>;
  unitAndRoute: string;
  keyMeetings: string[];
  keyOperations: string[];
  politicalMilitaryViews: string;
  alliesAndConflicts: string;
  postLongMarchBio: string;
  evidenceTier: EvidenceTier;
  sourceIds: string[];
  relatedMeetingIds: string[];
  relatedBattleIds: string[];
}

export interface PersonRelation {
  id: string;
  yearBucket: '1934' | '1935_h1' | '1935_h2' | '1936';
  fromId: string;
  toId: string;
  type: 'alliance' | 'command' | 'tension' | 'conflict' | 'mediation';
  label: string;
  detail: string;
  evidenceTier: EvidenceTier;
  sourceIds: string[];
}

export interface ControversyArticle {
  id: string;
  title: string;
  category: 'strategy' | 'leadership' | 'military' | 'first_fourth' | 'statistics' | 'society' | 'historiography';
  summary: string;
  knownFacts: string;
  primaryEvidence: string;
  differentInterpretations: Array<{
    school: string;
    argument: string;
    evidenceTier: EvidenceTier;
  }>;
  evidenceLimitations: string;
  sourceIds: string[];
  relatedPersonIds: string[];
  relatedEventIds: string[];
  relatedMeetingIds?: string[];
  relatedBattleIds?: string[];
}

export interface ChapterSection {
  id: string;
  heading: string;
  evidenceTier: EvidenceTier;
  paragraphs: string[];
  callout?: {
    title: string;
    content: string;
    tone: 'archival' | 'caution' | 'debate';
  };
  sourceIds: string[];
}

export interface ChapterRecord {
  id: string;
  slug: string;
  portalNumber: number;
  title: string;
  subtitle: string;
  isCoreTopic?: boolean;
  summary: string;
  sections: ChapterSection[];
  keyPersonIds: string[];
  relatedEventIds: string[];
  relatedMeetingIds?: string[];
  relatedBattleIds?: string[];
  relatedControversyIds?: string[];
  sourceIds: string[];
  furtherReading: string[];
}

export interface MaoPowerStage {
  id: string;
  date: string;
  displayDate: string;
  stageTitle: string;
  partyFormalPost: string;
  militaryFormalPost: string;
  actualDecisionRole: string;
  decisionScopeLabel: '边缘化/无核心军权' | '有限参与战略讨论' | '进入常委/协助军事指挥' | '核心军事决策成员' | '主导北上政治与军事格局';
  keyAllies: string[];
  keyOpponents: string[];
  evidenceBasis: string;
  evidenceTier: EvidenceTier;
  openControversies: string;
  sourceIds: string[];
  relatedMeetingId?: string;
}

export interface LeftRightColumnSnapshot {
  id: string;
  date: string;
  label: string;
  context: string;
  leftColumn: {
    commander: string;
    politicalCommissar: string;
    units: string[];
    location: string;
    movement: string;
  };
  rightColumn: {
    commander: string;
    politicalCommissar: string;
    centralLeadersPresent: string[];
    units: string[];
    location: string;
    movement: string;
  };
  evidenceTier: EvidenceTier;
  sourceIds: string[];
}

export interface HistoricalTelegram {
  id: string;
  date: string;
  sender: string;
  recipient: string;
  summary: string;
  archivalStatus: 'extant_published' | 'partial_or_paraphrased' | 'memoir_only_disputed';
  significance: string;
  sourceIds: string[];
}

export interface MapLocationNode {
  id: string;
  nameHistorical: string;
  nameModern: string;
  province: string;
  x: number; // SVG viewport 0..1000
  y: number; // SVG viewport 0..720
  date: string;
  army: ArmyBranch;
  type: 'base' | 'meeting' | 'battle' | 'crossing' | 'reunion' | 'landmark';
  certainty: 'exact' | 'approximate';
  summary: string;
  relatedEventId?: string;
  relatedBattleId?: string;
  relatedMeetingId?: string;
}

export interface MapRouteSegment {
  id: string;
  army: ArmyBranch;
  label: string;
  commanders: string;
  startDate: string; // YYYY-MM
  endDate: string;   // YYYY-MM
  path: string;      // SVG path d
  schematic: boolean; // true -> dashed line indicating approximate/schematic route
  note: string;
}

export interface ReaderSettings {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  readingWidth: 'narrow' | 'standard' | 'wide';
}

export interface UserBookmark {
  id: string;
  route: string;
  title: string;
  category: string;
  savedAt: string;
}

export interface UserNote {
  id: string;
  targetType: 'chapter' | 'source' | 'battle' | 'meeting' | 'person' | 'controversy' | 'general';
  targetId: string;
  targetTitle: string;
  content: string;
  updatedAt: string;
}

export interface ReadingProgress {
  visitedRoutes: string[];
  lastRoute: string;
  scrollPositions: Record<string, number>;
}
