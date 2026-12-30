import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Users, FileCheck } from 'lucide-react';
import { MEETINGS, PERSON_MAP, TIMELINE_EVENT_MAP } from '../data';
import { BookmarkButton, CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const MeetingsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') || 'mtg-zunyi-1935';
  const [selectedId, setSelectedId] = useState<string>(initialId);
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId && MEETINGS.some((m) => m.id === paramId)) {
      setSelectedId(paramId);
    }
  }, [searchParams]);

  const active = MEETINGS.find((m) => m.id === selectedId) ?? MEETINGS[0];

  useEffect(() => {
    if (!active) return;
    setRailContext({
      pageTitle: active.name,
      targetType: 'meeting',
      targetId: active.id,
      sourceIds: active.sourceIds,
      personIds: active.relatedPersonIds,
      meetingIds: [active.id],
    });
  }, [active, setRailContext]);

  const selectMeeting = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id });
  };

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>重要会议与战略决策档案馆</h1>
        <p className="archival-subtitle">
          收录从 1932 年宁都会议至 1936 年甘孜会师联席会议共 <span className="tabular-nums">{MEETINGS.length}</span> 场关键会议。严格区分现存正式政治局决议文本与事后亲历者回忆。
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="会议列表">
        {MEETINGS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active.id}
            className={`chip-btn pressable ${m.id === active.id ? 'active' : ''}`}
            onClick={() => selectMeeting(m.id)}
          >
            <span className="tabular-nums" style={{ opacity: 0.78 }}>{m.date.slice(0, 7)}</span>
            {m.name.split('（')[0]}
          </button>
        ))}
      </div>

      {active && (
        <article className="archival-panel" style={{ background: 'var(--bg-surface)', borderTop: '3px solid var(--accent-ink)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--accent-seal)' }}>{active.displayDate}</span>
                <EvidenceBadge tier={active.evidenceTier} />
              </div>
              <h2 style={{ fontSize: '1.5rem' }}>{active.name}</h2>
              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <MapPin size={14} />
                <span>{active.locationHistorical}（今：{active.locationModern}）</span>
              </div>
            </div>
            <BookmarkButton id={active.id} route={`/meetings?id=${active.id}`} title={active.name} category="会议档案" />
          </div>

          <div className="archival-callout" style={{ marginBottom: 18 }}>
            <div className="archival-callout-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <FileCheck size={14} />
              文献依据与回忆甄别
            </div>
            <p>{active.documentaryBasisNote}</p>
          </div>

          <div className="archival-table-wrap" style={{ marginBottom: 18 }}>
            <table className="archival-table">
              <tbody>
                <tr>
                  <th style={{ width: '18%' }}>参会者</th>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <Users size={15} style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{active.participants.join('；')}</span>
                    </div>
                  </td>
                </tr>
                <tr><th>历史背景</th><td>{active.background}</td></tr>
                <tr><th>核心议题</th><td>{active.agenda}</td></tr>
                <tr><th>会场不同意见与争论</th><td>{active.differingViews}</td></tr>
                <tr><th>正式决定与结果</th><td style={{ fontWeight: 500, color: 'var(--ink-primary)' }}>{active.formalDecisions}</td></tr>
                <tr><th>后续历史影响</th><td>{active.subsequentImpact}</td></tr>
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 14 }}>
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 14 }}>
              <strong style={{ fontSize: 13.5 }}>关联时间线：</strong>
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
            <strong style={{ fontSize: 13.5, marginRight: 6 }}>史料出处：</strong>
            <CitationLinks sourceIds={active.sourceIds} />
          </div>
        </article>
      )}
    </div>
  );
};
