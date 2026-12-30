import type { ArmyBranch, EvidenceTier, SourceType } from '../types/archive';
import {
  BATTLES,
  CHAPTERS,
  CONTROVERSIES,
  MEETINGS,
  PEOPLE,
  SOURCES,
  TIMELINE_EVENTS,
} from '../data';

export const EVIDENCE_LABELS: Record<EvidenceTier, { label: string; className: string; desc: string }> = {
  contemporaneous: {
    label: '同时期文件支持',
    className: 'evidence-contemporaneous',
    desc: '有1932—1937年同时期电报、决议、档案或战时文献直接印证',
  },
  memoir: {
    label: '当事人事后回忆',
    className: 'evidence-memoir',
    desc: '主要依据亲历者事后回忆录或口述，须结合时间间隔与立场审视',
  },
  scholarship: {
    label: '学者研究与解释',
    className: 'evidence-scholarship',
    desc: '当代史学界基于多方史料的分析、推论或阐释',
  },
  disputed: {
    label: '存在争议的说法',
    className: 'evidence-disputed',
    desc: '不同史料或学派间存在明显分歧，尚无单一公认定论',
  },
  unverified: {
    label: '尚未核实的线索',
    className: 'evidence-unverified',
    desc: '原件未公开或二手转引待进一步查核',
  },
};

export const SOURCE_TYPE_LABELS: Record<SourceType, string> = {
  contemporary_document: '同时期原始文献',
  chronicle: '年谱与战史汇编',
  memoir: '亲历者回忆录',
  kmt_archive: '国民政府档案与将领回忆',
  foreign_report: '域外记者调查与口述',
  scholarship: '历史学者专题研究',
};

export const ARMY_LABELS: Record<ArmyBranch, { label: string; color: string }> = {
  first_front: { label: '红一方面军（中央红军）', color: '#8C2826' },
  fourth_front: { label: '红四方面军', color: '#1B3654' },
  second_front: { label: '红二方面军（二、六军团）', color: '#385848' },
  twenty_fifth: { label: '红二十五军', color: '#875E24' },
  west_route: { label: '西路军', color: '#6E3B5B' },
  kmt_central: { label: '国民政府中央军', color: '#59636E' },
  regional_army: { label: '地方实力派军队', color: '#7A6855' },
  civilian: { label: '民众 / 少数民族 / 观察者', color: '#4B6B7C' },
};

export const CAMP_LABELS: Record<string, string> = {
  ccp_first: '红一方面军 / 中央机关',
  ccp_fourth: '红四方面军',
  ccp_second: '红二方面军',
  ccp_other: '红二十五军 / 陕北 / 留守苏区',
  comintern: '共产国际顾问',
  kmt_central: '国民政府中央军政',
  regional_warlord: '地方实力派',
  observer: '记者与历史观察者',
};

export const PHASE_LABELS: Record<string, string> = {
  background: '历史背景与第五次反围剿',
  breakout_xiangjiang: '突围撤离与湘江战役',
  zunyi_chishui: '遵义转折与四渡赤水',
  jinsha_dadu_snow: '金沙江、大渡河与雪山',
  first_fourth_split: '一四方面军会师与分歧',
  second_front_march: '红二方面军长征与协调',
  northern_shaanxi_reunion: '陕北落脚、会师与西路军',
};

export interface GlobalSearchResult {
  id: string;
  type: '专题' | '时间线' | '战役' | '会议' | '人物' | '争议' | '史料';
  title: string;
  subtitle: string;
  route: string;
}

export function searchArchive(rawQuery: string): GlobalSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const cap = (arr: GlobalSearchResult[], max = 10) => arr.slice(0, max);

  const chapterHits: GlobalSearchResult[] = [];
  for (const ch of CHAPTERS) {
    const blob = `${ch.title} ${ch.subtitle} ${ch.summary} ${ch.sections.map((s) => s.heading + s.paragraphs.join('')).join('')}`.toLowerCase();
    if (blob.includes(q)) {
      chapterHits.push({ id: ch.id, type: '专题', title: ch.title, subtitle: ch.subtitle, route: `/${ch.slug}` });
    }
  }

  const personHits: GlobalSearchResult[] = [];
  for (const p of PEOPLE) {
    const blob = `${p.name} ${p.courtesyOrAlias ?? ''} ${p.roleTag} ${p.preLongMarchBio} ${p.politicalMilitaryViews}`.toLowerCase();
    if (blob.includes(q)) {
      personHits.push({ id: p.id, type: '人物', title: p.name, subtitle: p.roleTag, route: `/people?id=${p.id}` });
    }
  }

  const meetingHits: GlobalSearchResult[] = [];
  for (const m of MEETINGS) {
    const blob = `${m.name} ${m.locationHistorical} ${m.agenda} ${m.formalDecisions} ${m.differingViews}`.toLowerCase();
    if (blob.includes(q)) {
      meetingHits.push({ id: m.id, type: '会议', title: m.name, subtitle: `${m.displayDate} · ${m.locationHistorical}`, route: `/meetings?id=${m.id}` });
    }
  }

  const battleHits: GlobalSearchResult[] = [];
  for (const b of BATTLES) {
    const blob = `${b.name} ${b.locationHistorical} ${b.locationModern} ${b.background} ${b.outcome}`.toLowerCase();
    if (blob.includes(q)) {
      battleHits.push({ id: b.id, type: '战役', title: b.name, subtitle: b.dateRange, route: `/battles/${b.id}` });
    }
  }

  const controversyHits: GlobalSearchResult[] = [];
  for (const c of CONTROVERSIES) {
    const blob = `${c.title} ${c.summary} ${c.knownFacts} ${c.primaryEvidence}`.toLowerCase();
    if (blob.includes(q)) {
      controversyHits.push({ id: c.id, type: '争议', title: c.title, subtitle: c.summary, route: `/controversies?id=${c.id}` });
    }
  }

  const sourceHits: GlobalSearchResult[] = [];
  for (const s of SOURCES) {
    const blob = `${s.title} ${s.authorOrOrg} ${s.supportedFacts} ${s.perspectiveAndLimits}`.toLowerCase();
    if (blob.includes(q)) {
      sourceHits.push({ id: s.id, type: '史料', title: s.title, subtitle: `${s.authorOrOrg} · ${s.createdDate}`, route: `/sources?id=${s.id}` });
    }
  }

  const eventHits: GlobalSearchResult[] = [];
  for (const e of TIMELINE_EVENTS) {
    const blob = `${e.title} ${e.displayDate} ${e.locationHistorical} ${e.locationModern} ${e.summary}`.toLowerCase();
    if (blob.includes(q)) {
      eventHits.push({ id: e.id, type: '时间线', title: `${e.displayDate}｜${e.title}`, subtitle: e.locationHistorical, route: `/timeline?id=${e.id}` });
    }
  }

  return [
    ...cap(chapterHits, 8),
    ...cap(meetingHits, 8),
    ...cap(battleHits, 8),
    ...cap(personHits, 10),
    ...cap(controversyHits, 8),
    ...cap(sourceHits, 10),
    ...cap(eventHits, 12),
  ];
}
