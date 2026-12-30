import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CONTROVERSIES, PERSON_MAP, TIMELINE_EVENT_MAP } from '../data';
import { BookmarkButton, CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

const CATEGORY_LABELS: Record<string, string> = {
  all: '全部争议专题',
  strategy: '战略与政局',
  leadership: '权力与领导权',
  military: '军事指挥与战役',
  first_fourth: '一四方面军与密电',
  statistics: '人数与里程口径',
  society: '普通人与民族社会',
  historiography: '长征叙事史学',
};

export const ControversiesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cat, setCat] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(searchParams.get('id') || 'ctv-secret-telegram');
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    const cid = searchParams.get('id');
    if (cid && CONTROVERSIES.some((c) => c.id === cid)) {
      setSelectedId(cid);
    }
  }, [searchParams]);

  const filtered = cat === 'all' ? CONTROVERSIES : CONTROVERSIES.filter((c) => c.category === cat);
  const active = CONTROVERSIES.find((c) => c.id === selectedId) ?? filtered[0] ?? CONTROVERSIES[0];

  useEffect(() => {
    if (!active) return;
    setRailContext({
      pageTitle: active.title,
      targetType: 'controversy',
      targetId: active.id,
      sourceIds: active.sourceIds,
      personIds: active.relatedPersonIds,
      meetingIds: active.relatedMeetingIds,
      battleIds: active.relatedBattleIds,
    });
  }, [active, setRailContext]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id });
  };

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>争议史实与多方叙述（{CONTROVERSIES.length} 篇）</h1>
        <p className="archival-subtitle">
          每篇严格遵循“已知事实 — 主要证据 — 不同解释 — 证据局限”四段式历史考辨结构。当不同史料冲突时并列呈现证据与局限，不因来源身份自动判定真伪，也不为了叙事流畅强行统一。
        </p>
      </header>

      <div className="filter-bar">
        {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
          <button key={k} type="button" className={`chip-btn pressable ${cat === k ? 'active' : ''}`} onClick={() => setCat(k)}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
        {filtered.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            className={`chip-btn pressable ${c.id === active.id ? 'active' : ''}`}
            onClick={() => handleSelect(c.id)}
          >
            <span className="tabular-nums" style={{ opacity: 0.75 }}>{String(idx + 1).padStart(2, '0')}</span>
            {c.title.length > 22 ? `${c.title.slice(0, 22)}…` : c.title}
          </button>
        ))}
      </div>

      {active && (
        <article className="archival-panel" style={{ background: 'var(--bg-surface)', borderTop: '3px solid var(--accent-seal)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <span className="evidence-tag evidence-disputed" style={{ marginBottom: 8 }}>
                {CATEGORY_LABELS[active.category]}
              </span>
              <h2 style={{ fontSize: '1.48rem' }}>{active.title}</h2>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 6, marginBottom: 0 }}>{active.summary}</p>
            </div>
            <BookmarkButton id={active.id} route={`/controversies?id=${active.id}`} title={active.title} category="争议考辨" />
          </div>

          <section style={{ marginBottom: 18 }}>
            <h3 style={{ marginBottom: 6 }}>一、已知事实（多方史料基本公认）</h3>
            <p style={{ fontSize: 15 }}>{active.knownFacts}</p>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h3 style={{ marginBottom: 6 }}>二、主要证据</h3>
            <p style={{ fontSize: 15 }}>{active.primaryEvidence}</p>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h3 style={{ marginBottom: 10 }}>三、不同解释与史学分歧</h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {active.differentInterpretations.map((item, i) => (
                <div key={i} className="archival-panel">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                    <strong style={{ color: 'var(--ink-primary)' }}>{item.school}</strong>
                    <EvidenceBadge tier={item.evidenceTier} />
                  </div>
                  <p style={{ margin: 0, fontSize: 14.5 }}>{item.argument}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="archival-callout tone-caution" style={{ marginBottom: 18 }}>
            <div className="archival-callout-title">四、证据局限与待核实边界</div>
            <p>{active.evidenceLimitations}</p>
          </section>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: 13.5 }}>关联人物：</strong>
            {active.relatedPersonIds.map((pid) => {
              const p = PERSON_MAP[pid];
              return p ? (
                <Link key={pid} to={`/people?id=${pid}`} className="pill-link pressable" style={{ fontSize: 12.5 }}>
                  {p.name}
                </Link>
              ) : null;
            })}
          </div>

          {active.relatedEventIds.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <strong style={{ fontSize: 13.5 }}>关联事件：</strong>
              {active.relatedEventIds.map((eid) => {
                const evt = TIMELINE_EVENT_MAP[eid];
                return evt ? (
                  <Link key={eid} to={`/timeline?id=${eid}`} className="inline-link" style={{ fontSize: 13.5 }}>
                    {evt.displayDate} · {evt.title}
                  </Link>
                ) : null;
              })}
            </div>
          )}

          <div>
            <strong style={{ fontSize: 13.5, marginRight: 6 }}>支撑史料：</strong>
            <CitationLinks sourceIds={active.sourceIds} />
          </div>
        </article>
      )}
    </div>
  );
};
