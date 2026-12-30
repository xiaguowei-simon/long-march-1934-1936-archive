import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { BATTLES } from '../data';
import { ARMY_LABELS } from '../utils/labels';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const BattlesPage: React.FC = () => {
  const [armyFilter, setArmyFilter] = useState<string>('all');
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    setRailContext({
      pageTitle: '主要战役与军事行动复盘',
      targetType: 'general',
      targetId: 'battles-index',
      sourceIds: ['src-mao-military-works', 'src-red-army-1-history', 'src-red-army-2-history', 'src-red-army-4-history', 'src-xue-yue-report', 'src-west-route-army-studies'],
      personIds: ['mao-zedong', 'zhou-enlai', 'zhu-de', 'peng-dehuai', 'lin-biao', 'xu-xiangqian', 'he-long', 'xue-yue'],
    });
  }, [setRailContext]);

  const filtered = armyFilter === 'all' ? BATTLES : BATTLES.filter((b) => b.army === armyFilter);

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>主要战役与军事行动复盘（22 场）</h1>
        <p className="archival-subtitle">
          每场战役均设独立详情页，完整呈现背景、双方指挥者、兵力装备、地形补给、战前情报、原定计划、决策分歧、行动经过、结果、伤亡争议、对下阶段影响及多方研究者评价。
        </p>
      </header>

      <div className="archival-callout" style={{ marginBottom: 20 }}>
        <div className="archival-callout-title">四渡赤水大型联合专题</div>
        <p>
          除独立战役详情页外，可在 <Link to="/military-command" className="inline-link" style={{ fontWeight: 600 }}>红一方面军军事指挥史与四渡赤水专题</Link> 中逐次对比一至四渡的战略目标与受挫变阵全过程。
        </p>
      </div>

      <div className="filter-bar">
        <button type="button" className={`chip-btn pressable ${armyFilter === 'all' ? 'active' : ''}`} onClick={() => setArmyFilter('all')}>
          全部战役（{BATTLES.length}）
        </button>
        {(['first_front', 'fourth_front', 'second_front', 'west_route'] as const).map((a) => (
          <button key={a} type="button" className={`chip-btn pressable ${armyFilter === a ? 'active' : ''}`} onClick={() => setArmyFilter(a)}>
            {ARMY_LABELS[a].label}
          </button>
        ))}
      </div>

      <div>
        {filtered.map((b, idx) => {
          const armyMeta = ARMY_LABELS[b.army];
          return (
            <div key={b.id} className="list-row">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <span className="tabular-nums" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-seal)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Link to={`/battles/${b.id}`} className="inline-link" style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--font-serif)', color: 'var(--ink-primary)' }}>
                    {b.name}
                  </Link>
                  {b.chishuiPhase && <span className="evidence-tag evidence-disputed">四渡赤水 · 第{b.chishuiPhase}渡</span>}
                </div>
                <span className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{b.dateRange}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '8px 0' }}>
                <span className="evidence-tag" style={{ background: 'var(--bg-elevated)', color: armyMeta.color }}>
                  {armyMeta.label}
                </span>
                <EvidenceBadge tier={b.evidenceTier} />
                <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={12.5} />
                  {b.locationHistorical}
                </span>
              </div>

              <p style={{ fontSize: 14, color: 'var(--ink-body)', marginBottom: 8 }}>{b.outcome}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  计划性质：{b.planTypeNote}
                </span>
                <Link to={`/battles/${b.id}`} className="pill-link pressable">
                  进入 12 维战役复盘 <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
