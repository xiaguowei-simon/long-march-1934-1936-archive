import React, { useMemo, useState } from 'react';
import { PERSON_MAP, PERSON_RELATIONS } from '../data';
import { EvidenceBadge, CitationLinks } from './EvidenceBadge';

const YEAR_BUCKETS = [
  { id: '1934' as const, label: '1934年｜突围与湘江' },
  { id: '1935_h1' as const, label: '1935上半年｜遵义至会理' },
  { id: '1935_h2' as const, label: '1935下半年｜一四方面军分裂' },
  { id: '1936' as const, label: '1936年｜甘孜斡旋与会师' },
];

const REL_STYLE: Record<string, { label: string; color: string; dash?: string }> = {
  alliance: { label: '合作 / 同盟', color: '#385848' },
  command: { label: '指挥 / 共事', color: '#1B3654' },
  mediation: { label: '斡旋 / 谈判', color: '#875E24', dash: '5 3' },
  tension: { label: '张力 / 分歧', color: '#B06A2B', dash: '4 4' },
  conflict: { label: '严重冲突 / 对抗', color: '#8C2826' },
};

export const PersonRelationGraph: React.FC<{ onSelectPerson: (personId: string) => void }> = ({ onSelectPerson }) => {
  const [bucket, setBucket] = useState<'1934' | '1935_h1' | '1935_h2' | '1936'>('1935_h2');
  const [selectedRelId, setSelectedRelId] = useState<string | null>(null);

  const relations = useMemo(
    () => PERSON_RELATIONS.filter((r) => r.yearBucket === bucket),
    [bucket]
  );

  const nodes = useMemo(() => {
    const ids = Array.from(new Set(relations.flatMap((r) => [r.fromId, r.toId])));
    const cx = 360;
    const cy = 205;
    const rx = 250;
    const ry = 148;
    return ids.map((id, idx) => {
      const angle = (idx / Math.max(ids.length, 1)) * Math.PI * 2 - Math.PI / 2;
      return {
        id,
        name: PERSON_MAP[id]?.name ?? id,
        x: cx + rx * Math.cos(angle),
        y: cy + ry * Math.sin(angle),
      };
    });
  }, [relations]);

  const nodePos = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const activeRel = relations.find((r) => r.id === selectedRelId) ?? relations[0];

  return (
    <div className="archival-panel" style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div>
          <h3>分年份人物关系图谱</h3>
          <div style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 3 }}>
            严禁混淆不同历史时期的合作与冲突（如博古在1934年与毛泽东尖锐对立，但在1935年秋坚定支持中央北上反对张国焘）
          </div>
        </div>
      </div>

      <div className="filter-bar">
        {YEAR_BUCKETS.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`chip-btn pressable ${bucket === b.id ? 'active' : ''}`}
            onClick={() => {
              setBucket(b.id);
              setSelectedRelId(null);
            }}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="svg-canvas-frame" style={{ background: 'var(--bg-surface)', marginBottom: 14 }}>
        <svg viewBox="0 0 720 410" xmlns="http://www.w3.org/2000/svg">
          {relations.map((rel) => {
            const a = nodePos[rel.fromId];
            const b = nodePos[rel.toId];
            if (!a || !b) return null;
            const st = REL_STYLE[rel.type];
            const isActive = activeRel?.id === rel.id;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={rel.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedRelId(rel.id)}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={st.color}
                  strokeWidth={isActive ? 3.2 : 1.7}
                  strokeOpacity={isActive ? 1 : 0.65}
                  strokeDasharray={st.dash}
                />
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={12} />
                {isActive && (
                  <g>
                    <rect x={mx - 48} y={my - 11} width={96} height={20} rx={4} fill="var(--bg-canvas)" stroke={st.color} strokeWidth={1} />
                    <text x={mx} y={my + 3} textAnchor="middle" fontSize="10" fill={st.color} fontWeight="600">
                      {st.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {nodes.map((n) => (
            <g key={n.id} style={{ cursor: 'pointer' }} onClick={() => onSelectPerson(n.id)}>
              <circle cx={n.x} cy={n.y} r={22} fill="var(--bg-canvas)" stroke="var(--accent-ink)" strokeWidth={1.6} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink-primary)">
                {n.name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {activeRel && (
        <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-hairline)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
            <strong style={{ color: 'var(--ink-primary)' }}>
              {PERSON_MAP[activeRel.fromId]?.name} ⇄ {PERSON_MAP[activeRel.toId]?.name}
            </strong>
            <span
              className="evidence-tag"
              style={{
                background: 'var(--bg-elevated)',
                color: REL_STYLE[activeRel.type].color,
              }}
            >
              {REL_STYLE[activeRel.type].label}：{activeRel.label}
            </span>
            <EvidenceBadge tier={activeRel.evidenceTier} />
          </div>
          <p style={{ fontSize: 14, marginBottom: 8 }}>{activeRel.detail}</p>
          <CitationLinks sourceIds={activeRel.sourceIds} />
        </div>
      )}
    </div>
  );
};
