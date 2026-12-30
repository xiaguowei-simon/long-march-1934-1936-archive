import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { BATTLE_MAP, MEETING_MAP, PEOPLE } from '../data';
import { CAMP_LABELS } from '../utils/labels';
import { BookmarkButton, CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { PersonRelationGraph } from '../components/PersonRelationGraph';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const PeoplePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(searchParams.get('id') || 'mao-zedong');
  const [camp, setCamp] = useState<string>('all');
  const [keyword, setKeyword] = useState('');
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    const pid = searchParams.get('id');
    if (pid && PEOPLE.some((p) => p.id === pid)) {
      setSelectedId(pid);
    }
  }, [searchParams]);

  const active = PEOPLE.find((p) => p.id === selectedId) ?? PEOPLE[0];

  useEffect(() => {
    if (!active) return;
    setRailContext({
      pageTitle: `人物档案｜${active.name}`,
      targetType: 'person',
      targetId: active.id,
      sourceIds: active.sourceIds,
      personIds: [active.id],
      meetingIds: active.relatedMeetingIds,
      battleIds: active.relatedBattleIds,
    });
  }, [active, setRailContext]);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return PEOPLE.filter((p) => {
      if (camp !== 'all' && p.camp !== camp) return false;
      if (q) {
        const blob = `${p.name} ${p.courtesyOrAlias ?? ''} ${p.roleTag} ${p.preLongMarchBio} ${p.politicalMilitaryViews}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [camp, keyword]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id });
    const el = document.getElementById('person-dossier-view');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>历史人物档案馆（{PEOPLE.length} 位）</h1>
        <p className="archival-subtitle">
          涵盖中共红一、红二、红四方面军、红二十五军及南方留守领导人、共产国际军事顾问、国民政府军政统帅、地方军阀与域外观察者。人物关系图支持按年份切换，绝不将不同时期关系混为一谈。
        </p>
      </header>

      {/* 分年份人物关系图谱 */}
      <PersonRelationGraph onSelectPerson={handleSelect} />

      {/* 人物检索与阵营筛选 */}
      <div className="archival-panel" style={{ marginBottom: 20 }}>
        <div className="search-input-wrap" style={{ marginBottom: 12 }}>
          <Search size={16} className="search-input-icon" />
          <input
            type="search"
            className="search-input"
            placeholder="检索人物姓名、字号、职务或主张（如：张闻天、白崇禧、刘伯承、李先念、陈云）…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button type="button" className={`chip-btn pressable ${camp === 'all' ? 'active' : ''}`} onClick={() => setCamp('all')}>
            全部阵营（{PEOPLE.length}）
          </button>
          {Object.entries(CAMP_LABELS).map(([k, label]) => (
            <button key={k} type="button" className={`chip-btn pressable ${camp === k ? 'active' : ''}`} onClick={() => setCamp(k)}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip-btn pressable ${p.id === active.id ? 'active' : ''}`}
              onClick={() => handleSelect(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* 选中人物详尽档案卡 */}
      {active && (
        <article
          id="person-dossier-view"
          className="archival-panel"
          style={{ background: 'var(--bg-surface)', borderTop: '3px solid var(--accent-seal)' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span className="evidence-tag evidence-scholarship">{CAMP_LABELS[active.camp]}</span>
                <EvidenceBadge tier={active.evidenceTier} />
                <span className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{active.lifespan}</span>
              </div>
              <h2 style={{ fontSize: '1.6rem' }}>
                {active.name}
                {active.courtesyOrAlias && (
                  <span style={{ fontSize: 15, fontWeight: 400, color: 'var(--ink-secondary)', marginLeft: 10 }}>
                    （{active.courtesyOrAlias}）
                  </span>
                )}
              </h2>
              <div style={{ fontSize: 14, color: 'var(--accent-ink)', marginTop: 4, fontWeight: 500 }}>{active.roleTag}</div>
            </div>
            <BookmarkButton id={active.id} route={`/people?id=${active.id}`} title={`人物｜${active.name}`} category="人物档案" />
          </div>

          <div className="archival-table-wrap" style={{ marginBottom: 18 }}>
            <table className="archival-table">
              <tbody>
                <tr><th style={{ width: '22%' }}>生平与长征前经历</th><td>{active.preLongMarchBio}</td></tr>
                <tr>
                  <th>长征期间职务变化</th>
                  <td>
                    {active.positionsDuringLongMarch.map((pos, i) => (
                      <div key={i} style={{ marginBottom: i < active.positionsDuringLongMarch.length - 1 ? 8 : 0 }}>
                        <strong className="tabular-nums" style={{ color: 'var(--accent-seal)' }}>{pos.period}</strong>：
                        {pos.partyPost && pos.partyPost !== '—' && <span>党政：{pos.partyPost}；</span>}
                        {pos.militaryPost && <span>军事：{pos.militaryPost}</span>}
                        {pos.note && <span style={{ color: 'var(--ink-secondary)' }}>（{pos.note}）</span>}
                      </div>
                    ))}
                  </td>
                </tr>
                <tr><th>所属部队与活动路线</th><td>{active.unitAndRoute}</td></tr>
                <tr><th>参与重要会议</th><td>{active.keyMeetings.length > 0 ? active.keyMeetings.join('、') : '未直接参加长征中中共中央核心会议'}</td></tr>
                <tr><th>参与主要军事行动</th><td>{active.keyOperations.length > 0 ? active.keyOperations.join('、') : '以政治/后勤/新闻观察工作为主'}</td></tr>
                <tr><th>主要政治与军事主张</th><td>{active.politicalMilitaryViews}</td></tr>
                <tr><th>合作对象与分歧冲突</th><td>{active.alliesAndConflicts}</td></tr>
                <tr><th>长征结束后的经历</th><td>{active.postLongMarchBio}</td></tr>
              </tbody>
            </table>
          </div>

          {(active.relatedMeetingIds.length > 0 || active.relatedBattleIds.length > 0) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {active.relatedMeetingIds.map((mid) => {
                const m = MEETING_MAP[mid];
                return m ? (
                  <Link key={mid} to={`/meetings?id=${mid}`} className="pill-link pressable">
                    会议｜{m.name.split('（')[0]}
                  </Link>
                ) : null;
              })}
              {active.relatedBattleIds.map((bid) => {
                const b = BATTLE_MAP[bid];
                return b ? (
                  <Link key={bid} to={`/battles/${bid}`} className="pill-link pressable">
                    战役｜{b.name.split('（')[0]}
                  </Link>
                ) : null;
              })}
            </div>
          )}

          <div>
            <strong style={{ fontSize: 13.5, marginRight: 6 }}>史料出处：</strong>
            <CitationLinks sourceIds={active.sourceIds} />
          </div>
        </article>
      )}
    </div>
  );
};
