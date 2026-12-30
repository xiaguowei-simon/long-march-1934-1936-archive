/**
 * 历史研究馆数据完整性校验脚本
 * 检查项：
 * 1. 全局及各集合 ID 唯一性（无重复 ID）
 * 2. 文献引用 sourceIds 完整性（无缺失引用、无悬空 ID）
 * 3. 实体跨表关联有效性（relatedPersonIds / relatedEventIds / relatedBattleId / relatedMeetingId / relatedControversyIds）
 * 4. 日期格式合规性（YYYY-MM-DD 或 YYYY-MM）
 * 5. 内容规模与结构字段完整性核查
 */

import { SOURCES } from '../src/data/documents/sources.ts';
import { TIMELINE_EVENTS } from '../src/data/events/timelineEvents.ts';
import { BATTLES } from '../src/data/battles/battles.ts';
import { MEETINGS } from '../src/data/meetings/meetings.ts';
import { PEOPLE } from '../src/data/people/people.ts';
import { PERSON_RELATIONS } from '../src/data/people/relations.ts';
import { CONTROVERSIES } from '../src/data/controversies/controversies.ts';
import { CHAPTERS } from '../src/data/chapters/chapters.ts';
import { MAO_POWER_TIMELINE } from '../src/data/maoPowerTimeline.ts';
import { LEFT_RIGHT_COLUMN_SNAPSHOTS, KEY_TELEGRAMS_1935 } from '../src/data/armies/formations.ts';
import { MAP_LOCATIONS, MAP_ROUTE_SEGMENTS } from '../src/maps/mapData.ts';

const errors = [];
const warnings = [];

const DATE_RE = /^\d{4}-\d{2}(-\d{2})?$/;

function collectIds(list, label) {
  const seen = new Set();
  for (const item of list) {
    if (!item.id || typeof item.id !== 'string') {
      errors.push(`[${label}] 存在缺失或非字符串 id`);
      continue;
    }
    if (seen.has(item.id)) {
      errors.push(`[${label}] 存在重复 id: ${item.id}`);
    }
    seen.add(item.id);
  }
  return seen;
}

const sourceIds = collectIds(SOURCES, 'SOURCES');
const eventIds = collectIds(TIMELINE_EVENTS, 'TIMELINE_EVENTS');
const battleIds = collectIds(BATTLES, 'BATTLES');
const meetingIds = collectIds(MEETINGS, 'MEETINGS');
const personIds = collectIds(PEOPLE, 'PEOPLE');
const relationIds = collectIds(PERSON_RELATIONS, 'PERSON_RELATIONS');
const controversyIds = collectIds(CONTROVERSIES, 'CONTROVERSIES');
const chapterIds = collectIds(CHAPTERS, 'CHAPTERS');
const maoStageIds = collectIds(MAO_POWER_TIMELINE, 'MAO_POWER_TIMELINE');
const lrIds = collectIds(LEFT_RIGHT_COLUMN_SNAPSHOTS, 'LEFT_RIGHT_COLUMN_SNAPSHOTS');
const telIds = collectIds(KEY_TELEGRAMS_1935, 'KEY_TELEGRAMS_1935');
const mapLocIds = collectIds(MAP_LOCATIONS, 'MAP_LOCATIONS');
const mapSegIds = collectIds(MAP_ROUTE_SEGMENTS, 'MAP_ROUTE_SEGMENTS');

// Global uniqueness check
const globalSeen = new Map();
for (const [label, set] of [
  ['SOURCES', sourceIds],
  ['TIMELINE_EVENTS', eventIds],
  ['BATTLES', battleIds],
  ['MEETINGS', meetingIds],
  ['PEOPLE', personIds],
  ['PERSON_RELATIONS', relationIds],
  ['CONTROVERSIES', controversyIds],
  ['CHAPTERS', chapterIds],
  ['MAO_POWER_TIMELINE', maoStageIds],
  ['LEFT_RIGHT_COLUMN_SNAPSHOTS', lrIds],
  ['KEY_TELEGRAMS_1935', telIds],
  ['MAP_LOCATIONS', mapLocIds],
  ['MAP_ROUTE_SEGMENTS', mapSegIds],
]) {
  for (const id of set) {
    if (globalSeen.has(id)) {
      errors.push(`[GLOBAL] 跨集合重复 id: ${id} (${globalSeen.get(id)} 与 ${label})`);
    }
    globalSeen.set(id, label);
  }
}

function checkRefs(ownerLabel, ownerId, refList, validSet, refName, required = false) {
  if (required && (!Array.isArray(refList) || refList.length === 0)) {
    errors.push(`[${ownerLabel}:${ownerId}] 缺少必填引用字段 ${refName}`);
    return;
  }
  if (!Array.isArray(refList)) return;
  for (const ref of refList) {
    if (!validSet.has(ref)) {
      errors.push(`[${ownerLabel}:${ownerId}] 无效关联 ${refName} -> "${ref}"`);
    }
  }
}

function checkSingleRef(ownerLabel, ownerId, ref, validSet, refName) {
  if (ref && !validSet.has(ref)) {
    errors.push(`[${ownerLabel}:${ownerId}] 无效单值关联 ${refName} -> "${ref}"`);
  }
}

function checkDate(ownerLabel, ownerId, dateStr) {
  if (!DATE_RE.test(dateStr)) {
    errors.push(`[${ownerLabel}:${ownerId}] 日期格式错误: "${dateStr}"`);
  }
}

// 1. Validate SOURCES
for (const s of SOURCES) {
  for (const f of ['title', 'authorOrOrg', 'createdDate', 'publishedDate', 'editionAndPage', 'supportedFacts', 'perspectiveAndLimits']) {
    if (!s[f] || String(s[f]).trim().length === 0) {
      errors.push(`[SOURCES:${s.id}] 缺少必填史料标注字段 ${f}`);
    }
  }
  checkRefs('SOURCES', s.id, s.relatedPersonIds, personIds, 'relatedPersonIds');
  checkRefs('SOURCES', s.id, s.relatedEventIds, eventIds, 'relatedEventIds');
}

// 2. Validate TIMELINE_EVENTS
for (const e of TIMELINE_EVENTS) {
  checkDate('TIMELINE_EVENTS', e.id, e.date);
  checkRefs('TIMELINE_EVENTS', e.id, e.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('TIMELINE_EVENTS', e.id, e.relatedPersonIds, personIds, 'relatedPersonIds');
  checkSingleRef('TIMELINE_EVENTS', e.id, e.relatedBattleId, battleIds, 'relatedBattleId');
  checkSingleRef('TIMELINE_EVENTS', e.id, e.relatedMeetingId, meetingIds, 'relatedMeetingId');
  checkRefs('TIMELINE_EVENTS', e.id, e.relatedControversyIds, controversyIds, 'relatedControversyIds');
}

// 3. Validate BATTLES
for (const b of BATTLES) {
  checkDate('BATTLES', b.id, b.startDate);
  checkRefs('BATTLES', b.id, b.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('BATTLES', b.id, b.relatedPersonIds, personIds, 'relatedPersonIds');
  checkRefs('BATTLES', b.id, b.relatedEventIds, eventIds, 'relatedEventIds');
  checkRefs('BATTLES', b.id, b.relatedMeetingIds, meetingIds, 'relatedMeetingIds');
  if (!b.scholarlyEvaluations || b.scholarlyEvaluations.length === 0) {
    errors.push(`[BATTLES:${b.id}] 缺少不同历史研究者的评价`);
  }
}

// 4. Validate MEETINGS
for (const m of MEETINGS) {
  checkDate('MEETINGS', m.id, m.date);
  checkRefs('MEETINGS', m.id, m.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('MEETINGS', m.id, m.relatedPersonIds, personIds, 'relatedPersonIds');
  checkRefs('MEETINGS', m.id, m.relatedEventIds, eventIds, 'relatedEventIds');
}

// 5. Validate PEOPLE
for (const p of PEOPLE) {
  checkRefs('PEOPLE', p.id, p.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('PEOPLE', p.id, p.relatedMeetingIds, meetingIds, 'relatedMeetingIds');
  checkRefs('PEOPLE', p.id, p.relatedBattleIds, battleIds, 'relatedBattleIds');
}

// 6. Validate PERSON_RELATIONS
for (const r of PERSON_RELATIONS) {
  checkSingleRef('PERSON_RELATIONS', r.id, r.fromId, personIds, 'fromId');
  checkSingleRef('PERSON_RELATIONS', r.id, r.toId, personIds, 'toId');
  checkRefs('PERSON_RELATIONS', r.id, r.sourceIds, sourceIds, 'sourceIds', true);
}

// 7. Validate CONTROVERSIES
for (const c of CONTROVERSIES) {
  for (const f of ['knownFacts', 'primaryEvidence', 'evidenceLimitations']) {
    if (!c[f] || c[f].trim().length === 0) {
      errors.push(`[CONTROVERSIES:${c.id}] 缺少四段式结构字段 ${f}`);
    }
  }
  if (!c.differentInterpretations || c.differentInterpretations.length < 2) {
    errors.push(`[CONTROVERSIES:${c.id}] 至少应包含 2 种不同解释`);
  }
  checkRefs('CONTROVERSIES', c.id, c.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('CONTROVERSIES', c.id, c.relatedPersonIds, personIds, 'relatedPersonIds');
  checkRefs('CONTROVERSIES', c.id, c.relatedEventIds, eventIds, 'relatedEventIds');
  checkRefs('CONTROVERSIES', c.id, c.relatedMeetingIds, meetingIds, 'relatedMeetingIds');
  checkRefs('CONTROVERSIES', c.id, c.relatedBattleIds, battleIds, 'relatedBattleIds');
}

// 8. Validate CHAPTERS
for (const ch of CHAPTERS) {
  checkRefs('CHAPTERS', ch.id, ch.sourceIds, sourceIds, 'sourceIds', true);
  checkRefs('CHAPTERS', ch.id, ch.keyPersonIds, personIds, 'keyPersonIds');
  checkRefs('CHAPTERS', ch.id, ch.relatedEventIds, eventIds, 'relatedEventIds');
  checkRefs('CHAPTERS', ch.id, ch.relatedMeetingIds, meetingIds, 'relatedMeetingIds');
  checkRefs('CHAPTERS', ch.id, ch.relatedBattleIds, battleIds, 'relatedBattleIds');
  checkRefs('CHAPTERS', ch.id, ch.relatedControversyIds, controversyIds, 'relatedControversyIds');
  for (const sec of ch.sections) {
    checkRefs(`CHAPTER_SEC:${ch.id}`, sec.id, sec.sourceIds, sourceIds, 'sourceIds', true);
  }
}

// 9. Validate MAO_POWER_TIMELINE, FORMATIONS, MAP
for (const s of MAO_POWER_TIMELINE) {
  checkDate('MAO_POWER_TIMELINE', s.id, s.date);
  checkRefs('MAO_POWER_TIMELINE', s.id, s.sourceIds, sourceIds, 'sourceIds', true);
  checkSingleRef('MAO_POWER_TIMELINE', s.id, s.relatedMeetingId, meetingIds, 'relatedMeetingId');
}
for (const lr of LEFT_RIGHT_COLUMN_SNAPSHOTS) {
  checkDate('LEFT_RIGHT_COLUMN_SNAPSHOTS', lr.id, lr.date);
  checkRefs('LEFT_RIGHT_COLUMN_SNAPSHOTS', lr.id, lr.sourceIds, sourceIds, 'sourceIds', true);
}
for (const tel of KEY_TELEGRAMS_1935) {
  checkRefs('KEY_TELEGRAMS_1935', tel.id, tel.sourceIds, sourceIds, 'sourceIds', true);
}
for (const loc of MAP_LOCATIONS) {
  checkDate('MAP_LOCATIONS', loc.id, loc.date);
  checkSingleRef('MAP_LOCATIONS', loc.id, loc.relatedEventId, eventIds, 'relatedEventId');
  checkSingleRef('MAP_LOCATIONS', loc.id, loc.relatedBattleId, battleIds, 'relatedBattleId');
  checkSingleRef('MAP_LOCATIONS', loc.id, loc.relatedMeetingId, meetingIds, 'relatedMeetingId');
}

// Coverage audit
const summary = {
  sources: SOURCES.length,
  timelineEvents: TIMELINE_EVENTS.length,
  battles: BATTLES.length,
  meetings: MEETINGS.length,
  people: PEOPLE.length,
  relations: PERSON_RELATIONS.length,
  controversies: CONTROVERSIES.length,
  chapters: CHAPTERS.length,
  maoPowerStages: MAO_POWER_TIMELINE.length,
  mapLocations: MAP_LOCATIONS.length,
  mapSegments: MAP_ROUTE_SEGMENTS.length,
};

console.log('=== 长征｜1934—1936 历史研究馆 数据校验报告 ===');
console.log(JSON.stringify(summary, null, 2));

if (summary.timelineEvents < 80) warnings.push(`时间线事件数 (${summary.timelineEvents}) 低于 80`);
if (summary.people < 50) warnings.push(`人物档案数 (${summary.people}) 低于 50`);
if (summary.battles < 20) warnings.push(`战役复盘数 (${summary.battles}) 低于 20`);
if (summary.meetings < 15) warnings.push(`会议档案数 (${summary.meetings}) 低于 15`);
if (summary.controversies < 20) warnings.push(`争议专题数 (${summary.controversies}) 低于 20`);

if (warnings.length > 0) {
  console.warn('\n警告:');
  for (const w of warnings) console.warn(' -', w);
}

if (errors.length > 0) {
  console.error(`\n发现 ${errors.length} 个数据完整性错误:`);
  for (const e of errors) console.error(' ×', e);
  process.exit(1);
}

console.log('\n✓ 所有 ID 唯一性、史料引用、交叉关联与日期格式校验通过！');
