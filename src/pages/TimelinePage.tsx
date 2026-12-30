import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Filter } from 'lucide-react';
import { TIMELINE_EVENTS, PERSON_MAP } from '../data';
import { ARMY_LABELS, PHASE_LABELS } from '../utils/labels';
import { CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const TimelinePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const focusId = searchParams.get('id');
  const [phase, setPhase] = useState<string>('all');
  const [army, setArmy] = useState<string>('all');
  const [majorOnly, setMajorOnly] = useState(false);
  const [keyword, setKeyword] = useState('');
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    setRailContext({
      pageTitle: '长征完整时间线（1931—1937）',
      targetType: 'general',
      targetId: 'timeline',
      sourceIds: ['src-mao-chronicle', 'src-zhou-chronicle', 'src-zhu-chronicle', 'src-red-army-1-history', 'src-red-army-2-history', 'src-red-army-4-history'],
      personIds: ['mao-zedong', 'zhou-enlai', 'zhang-wentian', 'zhang-guotao', 'he-long', 'xu-xiangqian'],
    });
  }, [setRailContext]);

  const sortedEvents = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return [...TIMELINE_EVENTS]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((e) => {
        if (phase !== 'all' && e.phase !== phase) return false;
        if (army !== 'all' && e.army !== army) return false;
        if (majorOnly && e.importance !== 'major') return false;
        if (q) {
          const blob = `${e.title} ${e.summary} ${e.displayDate} ${e.locationHistorical} ${e.locationModern}`.toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });
  }, [phase, army, majorOnly, keyword]);

  useEffect(() => {
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusId]);

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>长征完整时间线（1931—1937）</h1>
        <p className="archival-subtitle">
          共收录 <span className="tabular-nums">{TIMELINE_EVENTS.length}</span> 个按日系年历史节点，横跨红一、红二、红四方面军、红二十五军、西路军及国民政府各战区。支持按历史阶段、方面军、重要里程碑与关键词组合筛选。
        </p>
      </header>

      <div className="archival-panel" style={{ marginBottom: 22 }}>
        <div className="filter-bar" style={{ marginBottom: 12 }}>
          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="筛选时间线关键词（如：遵义、赤水、湘江、阿坝、甘孜、腊子口）…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={`chip-btn pressable ${majorOnly ? 'active' : ''}`}
            onClick={() => setMajorOnly((v) => !v)}
          >
            <Filter size={14} />
            仅看核心转折节点
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          <button type="button" className={`chip-btn pressable ${phase === 'all' ? 'active' : ''}`} onClick={() => setPhase('all')}>
            全部阶段
          </button>
          {Object.entries(PHASE_LABELS).map(([k, label]) => (
            <button key={k} type="button" className={`chip-btn pressable ${phase === k ? 'active' : ''}`} onClick={() => setPhase(k)}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button type="button" className={`chip-btn pressable ${army === 'all' ? 'active' : ''}`} onClick={() => setArmy('all')}>
            全部部队与群体
          </button>
          {Object.entries(ARMY_LABELS).map(([k, meta]) => (
            <button key={k} type="button" className={`chip-btn pressable ${army === k ? 'active' : ''}`} onClick={() => setArmy(k)}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: army === k ? '#FCFBF7' : meta.color }} />
              {meta.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 12 }}>
        当前显示 <strong className="tabular-nums" style={{ color: 'var(--ink-primary)' }}>{sortedEvents.length}</strong> 条历史事件
      </div>

      <div style={{ borderLeft: '2px solid var(--border-strong)', paddingLeft: 18 }}>
        {sortedEvents.map((evt) => {
          const isFocused = focusId === evt.id;
          const armyMeta = ARMY_LABELS[evt.army];
          return (
            <div
              key={evt.id}
              id={evt.id}
              className="list-row"
              style={{
                position: 'relative',
                padding: '16px 14px',
                borderRadius: 'var(--radius-sm)',
                background: isFocused ? 'var(--accent-seal-soft)' : 'transparent',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: -25,
                  top: 22,
                  width: evt.importance === 'major' ? 12 : 8,
                  height: evt.importance === 'major' ? 12 : 8,
                  borderRadius: '50%',
                  background: evt.importance === 'major' ? armyMeta.color : 'var(--bg-surface)',
                  border: `2px solid ${armyMeta.color}`,
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span className="tabular-nums" style={{ fontWeight: 700, fontSize: 14, color: 'var(--accent-seal)' }}>
                  {evt.displayDate}
                </span>
                <span className="evidence-tag" style={{ background: 'var(--bg-elevated)', color: armyMeta.color }}>
                  {armyMeta.label}
                </span>
                <EvidenceBadge tier={evt.evidenceTier} />
              </div>

              <h3 style={{ fontSize: 16.5, marginBottom: 6 }}>{evt.title}</h3>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                <MapPin size={13} />
                <span>{evt.locationHistorical}（今：{evt.locationModern}）</span>
              </div>
              <p style={{ fontSize: 14.5, marginBottom: 10 }}>{evt.summary}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                {evt.relatedBattleId && (
                  <Link to={`/battles/${evt.relatedBattleId}`} className="pill-link pressable">
                    进入战役复盘 <ArrowRight size={13} />
                  </Link>
                )}
                {evt.relatedMeetingId && (
                  <Link to={`/meetings?id=${evt.relatedMeetingId}`} className="pill-link pressable">
                    查看会议档案 <ArrowRight size={13} />
                  </Link>
                )}
                {evt.relatedPersonIds.slice(0, 5).map((pid) => {
                  const p = PERSON_MAP[pid];
                  return p ? (
                    <Link key={pid} to={`/people?id=${pid}`} className="inline-link" style={{ fontSize: 13 }}>
                      {p.name}
                    </Link>
                  ) : null;
                })}
              </div>

              <CitationLinks sourceIds={evt.sourceIds} compact />
            </div>
          );
        })}
      </div>
    </div>
  );
};
