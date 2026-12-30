import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Swords } from 'lucide-react';
import { BATTLES, BATTLE_MAP, MEETING_MAP, PERSON_MAP, TIMELINE_EVENT_MAP } from '../data';
import { ARMY_LABELS } from '../utils/labels';
import { BookmarkButton, CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const BattleDetailPage: React.FC = () => {
  const { battleId } = useParams<{ battleId: string }>();
  const battle = battleId ? BATTLE_MAP[battleId] : undefined;
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    if (!battle) return;
    setRailContext({
      pageTitle: battle.name,
      targetType: 'battle',
      targetId: battle.id,
      sourceIds: battle.sourceIds,
      personIds: battle.relatedPersonIds,
      meetingIds: battle.relatedMeetingIds,
      battleIds: [battle.id],
    });
  }, [battle, setRailContext]);

  if (!battle) {
    return (
      <div className="reader-column">
        <h1>未找到该战役档案</h1>
        <p><Link to="/battles" className="inline-link">返回战役复盘总览</Link></p>
      </div>
    );
  }

  const idx = BATTLES.findIndex((b) => b.id === battle.id);
  const prevBattle = idx > 0 ? BATTLES[idx - 1] : null;
  const nextBattle = idx < BATTLES.length - 1 ? BATTLES[idx + 1] : null;
  const armyMeta = ARMY_LABELS[battle.army];

  const rows: Array<{ label: string; content: string }> = [
    { label: '一、战役背景', content: battle.background },
    { label: '二、红军指挥者', content: battle.commanders.red },
    { label: '二、对手指挥者', content: battle.commanders.opponent },
    { label: '三、双方兵力与装备', content: battle.forcesAndEquipment },
    { label: '四、地形、交通与补给条件', content: battle.terrainAndSupply },
    { label: '五、当时掌握的情报', content: battle.intelligenceAvailable },
    { label: '六、战前原定计划', content: battle.originalPlan },
    { label: '七、主要决策分歧', content: battle.decisionDebates },
    { label: '八、行动与作战过程', content: battle.executionProcess },
    { label: '九、战役结果', content: battle.outcome },
    { label: '十、伤亡及数字口径争议', content: battle.casualtiesAndDisputes },
    { label: '十一、对下一阶段的影响', content: battle.impactOnNextStage },
  ];

  return (
    <article className="reader-column">
      <div style={{ marginBottom: 14 }}>
        <Link to="/battles" className="inline-link" style={{ fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <ArrowLeft size={14} /> 返回全部 22 场战役复盘
        </Link>
      </div>

      <header className="archival-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="evidence-tag" style={{ background: 'var(--bg-elevated)', color: armyMeta.color }}>
              <Swords size={12} /> {armyMeta.label}
            </span>
            <EvidenceBadge tier={battle.evidenceTier} />
            <span className="tabular-nums" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--accent-seal)' }}>
              {battle.dateRange}
            </span>
          </div>
          <BookmarkButton id={battle.id} route={`/battles/${battle.id}`} title={battle.name} category="战役复盘" />
        </div>
        <h1>{battle.name}</h1>
        <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <MapPin size={14} />
          <span>当时地名：{battle.locationHistorical} ｜ 现代地名：{battle.locationModern}</span>
        </div>
      </header>

      <div className="archival-callout" style={{ marginBottom: 22 }}>
        <div className="archival-callout-title">决策演进定性（预先部署 vs 临机调整 vs 受挫变阵）</div>
        <p>{battle.planTypeNote}</p>
      </div>

      <div className="archival-table-wrap" style={{ marginBottom: 24 }}>
        <table className="archival-table">
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th style={{ width: '24%' }}>{r.label}</th>
                <td>{r.content}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 12 }}>十二、不同历史研究者的评价</h2>
        <div style={{ display: 'grid', gap: 10 }}>
          {battle.scholarlyEvaluations.map((ev, i) => (
            <div key={i} className="archival-panel">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <strong style={{ color: 'var(--ink-primary)' }}>{ev.perspective}</strong>
                <EvidenceBadge tier={ev.evidenceTier} />
              </div>
              <p style={{ margin: 0, fontSize: 14.5 }}>{ev.view}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="archival-panel" style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 12 }}>
          <strong style={{ fontSize: 13.5, marginRight: 8 }}>关联人物：</strong>
          <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 6 }}>
            {battle.relatedPersonIds.map((pid) => {
              const p = PERSON_MAP[pid];
              return p ? (
                <Link key={pid} to={`/people?id=${pid}`} className="pill-link pressable" style={{ fontSize: 12.5 }}>
                  {p.name}
                </Link>
              ) : null;
            })}
          </span>
        </div>

        {battle.relatedEventIds.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <strong style={{ fontSize: 13.5, marginRight: 8 }}>关联时间线：</strong>
            {battle.relatedEventIds.map((eid) => {
              const evt = TIMELINE_EVENT_MAP[eid];
              return evt ? (
                <Link key={eid} to={`/timeline?id=${eid}`} className="inline-link" style={{ fontSize: 13.5, marginRight: 12 }}>
                  {evt.displayDate} · {evt.title}
                </Link>
              ) : null;
            })}
          </div>
        )}

        {battle.relatedMeetingIds && battle.relatedMeetingIds.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <strong style={{ fontSize: 13.5, marginRight: 8 }}>关联会议：</strong>
            {battle.relatedMeetingIds.map((mid) => {
              const m = MEETING_MAP[mid];
              return m ? (
                <Link key={mid} to={`/meetings?id=${mid}`} className="inline-link" style={{ fontSize: 13.5, marginRight: 12 }}>
                  {m.name}
                </Link>
              ) : null;
            })}
          </div>
        )}

        <div>
          <strong style={{ fontSize: 13.5, marginRight: 6 }}>史料出处：</strong>
          <CitationLinks sourceIds={battle.sourceIds} />
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        {prevBattle ? (
          <Link to={`/battles/${prevBattle.id}`} className="secondary-btn pressable">
            上一战役：{prevBattle.name.split('（')[0]}
          </Link>
        ) : <span />}
        {nextBattle && (
          <Link to={`/battles/${nextBattle.id}`} className="secondary-btn pressable">
            下一战役：{nextBattle.name.split('（')[0]}
          </Link>
        )}
      </div>
    </article>
  );
};
