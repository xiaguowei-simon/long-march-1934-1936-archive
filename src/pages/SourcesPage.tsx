import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Columns2, List, PenLine, AlertTriangle } from 'lucide-react';
import { PERSON_MAP, SOURCES } from '../data';
import { SOURCE_TYPE_LABELS } from '../utils/labels';
import { BookmarkButton, EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const SourcesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const focusId = searchParams.get('id');
  const [keyword, setKeyword] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'parallel'>('list');
  const [activeNoteSourceId, setActiveNoteSourceId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const { setRailContext, saveNote, notes } = useArchiveStore();

  useEffect(() => {
    setRailContext({
      pageTitle: '原始文献与参考书目库',
      targetType: 'source',
      targetId: focusId || 'sources-all',
      sourceIds: focusId ? [focusId] : ['src-zunyi-resolution-1935', 'src-chenyun-outline-1935', 'src-zhang-sept-telegrams-1935', 'src-mao-chronicle'],
    });
  }, [focusId, setRailContext]);

  useEffect(() => {
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusId]);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return SOURCES.filter((s) => {
      if (typeFilter !== 'all' && s.sourceType !== typeFilter) return false;
      if (tierFilter !== 'all' && s.verificationStatus !== tierFilter) return false;
      if (q) {
        const blob = `${s.title} ${s.authorOrOrg} ${s.createdDate} ${s.supportedFacts} ${s.perspectiveAndLimits} ${s.editionAndPage}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [keyword, typeFilter, tierFilter]);

  const primaryDocs = filtered.filter((s) => s.sourceType === 'contemporary_document' || s.sourceType === 'chronicle');
  const memoirAndOthers = filtered.filter((s) => s.sourceType !== 'contemporary_document' && s.sourceType !== 'chronicle');

  const renderSourceCard = (s: typeof SOURCES[number]) => {
    const isFocused = focusId === s.id;
    const itemNotes = notes.filter((n) => n.targetId === s.id);
    const hasPendingPage = s.editionAndPage.includes('待核对') || s.editionAndPage.includes('待核实');
    return (
      <article
        key={s.id}
        id={s.id}
        className="archival-panel"
        style={{
          marginBottom: 14,
          background: isFocused ? 'var(--accent-seal-soft)' : 'var(--bg-surface)',
          borderColor: isFocused ? 'var(--accent-seal)' : 'var(--border-hairline)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 6 }}>
              <span className="evidence-tag evidence-scholarship">{SOURCE_TYPE_LABELS[s.sourceType]}</span>
              <EvidenceBadge tier={s.verificationStatus} />
              {hasPendingPage && (
                <span className="evidence-tag evidence-unverified" title="具体纸本页码尚待对照馆藏实本逐页补核">
                  <AlertTriangle size={11} /> 具体页码待核对实本
                </span>
              )}
            </div>
            <h3 style={{ fontSize: 16.5 }}>{s.title}</h3>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <BookmarkButton id={s.id} route={`/sources?id=${s.id}`} title={s.title} category="史料出处" />
            <button
              type="button"
              className="chip-btn pressable"
              onClick={() => {
                setActiveNoteSourceId(activeNoteSourceId === s.id ? null : s.id);
                setNoteDraft('');
              }}
            >
              <PenLine size={13} />
              笔记{itemNotes.length > 0 ? ` (${itemNotes.length})` : ''}
            </button>
          </div>
        </div>

        <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 8, display: 'grid', gap: 3 }}>
          <div><strong>作者 / 形成机关：</strong>{s.authorOrOrg}</div>
          <div className="tabular-nums"><strong>形成时间：</strong>{s.createdDate} ｜ <strong>出版或公布：</strong>{s.publishedDate}</div>
          <div><strong>版本及页码说明：</strong>{s.editionAndPage}</div>
        </div>

        {s.excerpt && (
          <blockquote
            style={{
              margin: '10px 0',
              padding: '8px 12px',
              borderLeft: '2px solid var(--accent-ink)',
              background: 'var(--bg-canvas)',
              fontSize: 13.5,
              color: 'var(--ink-body)',
            }}
          >
            <strong>文献要旨摘录：</strong>{s.excerpt}
          </blockquote>
        )}

        <p style={{ fontSize: 14, marginBottom: 6 }}>
          <strong style={{ color: 'var(--ink-primary)' }}>支持的具体事实：</strong>{s.supportedFacts}
        </p>
        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 8 }}>
          <strong style={{ color: 'var(--accent-seal)' }}>立场与史料局限：</strong>{s.perspectiveAndLimits}
        </p>

        {s.relatedPersonIds && s.relatedPersonIds.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {s.relatedPersonIds.map((pid) => {
              const p = PERSON_MAP[pid];
              return p ? (
                <Link key={pid} to={`/people?id=${pid}`} className="pill-link pressable" style={{ fontSize: 12 }}>
                  {p.name}
                </Link>
              ) : null;
            })}
          </div>
        )}

        {activeNoteSourceId === s.id && (
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
            <textarea
              className="note-textarea"
              placeholder={`为《${s.title}》写下考证笔记或页码补充…`}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button
                type="button"
                className="primary-btn pressable"
                onClick={() => {
                  if (!noteDraft.trim()) return;
                  saveNote({ targetType: 'source', targetId: s.id, targetTitle: s.title, content: noteDraft.trim() });
                  setNoteDraft('');
                  setActiveNoteSourceId(null);
                }}
              >
                保存史料笔记
              </button>
              <button type="button" className="secondary-btn pressable" onClick={() => setActiveNoteSourceId(null)}>
                取消
              </button>
            </div>
          </div>
        )}

        {itemNotes.length > 0 && (
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px dashed var(--border-hairline)', fontSize: 13 }}>
            <strong style={{ color: 'var(--accent-ink)' }}>我的个人笔记：</strong>
            {itemNotes.map((n) => (
              <div key={n.id} style={{ marginTop: 4 }}>{n.content}</div>
            ))}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="wide-column">
      <header className="archival-header">
        <h1>原始文献与参考书目检索库（{SOURCES.length} 种）</h1>
        <p className="archival-subtitle">
          遵守版权规范，不收录未经授权的现代出版物全文；优先索引公开档案、同时期电报决议、权威年谱、亲历者回忆录、国民政府档案及海内外学者研究。所有具体纸本页码凡未在本离线库逐页核对实本者，均如实标注“待核对”，绝不编造。
        </p>
      </header>

      <div className="archival-panel" style={{ marginBottom: 20 }}>
        <div className="filter-bar" style={{ marginBottom: 10 }}>
          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="按史料名、作者、年份或关键词检索（如：陈云、张闻天、李德、密电、蒋介石、斯诺）…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={`chip-btn pressable ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List size={14} /> 列表阅览
          </button>
          <button
            type="button"
            className={`chip-btn pressable ${viewMode === 'parallel' ? 'active' : ''}`}
            onClick={() => setViewMode('parallel')}
          >
            <Columns2 size={14} /> 原始文献 ⇄ 回忆/研究并列对照
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          <button type="button" className={`chip-btn pressable ${typeFilter === 'all' ? 'active' : ''}`} onClick={() => setTypeFilter('all')}>
            全部类型
          </button>
          {Object.entries(SOURCE_TYPE_LABELS).map(([k, label]) => (
            <button key={k} type="button" className={`chip-btn pressable ${typeFilter === k ? 'active' : ''}`} onClick={() => setTypeFilter(k)}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[
            { id: 'all', label: '全部证据层级' },
            { id: 'contemporaneous', label: '同时期文件支持' },
            { id: 'memoir', label: '当事人事后回忆' },
            { id: 'scholarship', label: '学者研究与解释' },
            { id: 'disputed', label: '存在争议 / 待核实材料' },
          ].map((t) => (
            <button key={t.id} type="button" className={`chip-btn pressable ${tierFilter === t.id ? 'active' : ''}`} onClick={() => setTierFilter(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'parallel' ? (
        <div className="two-col-compare">
          <div>
            <h2 style={{ marginBottom: 12 }}>同时期原始文件与编年档案（{primaryDocs.length}）</h2>
            {primaryDocs.map(renderSourceCard)}
          </div>
          <div>
            <h2 style={{ marginBottom: 12 }}>事后回忆录、国府资料与学者研究（{memoirAndOthers.length}）</h2>
            {memoirAndOthers.map(renderSourceCard)}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 10 }}>
            当前匹配 <strong className="tabular-nums" style={{ color: 'var(--ink-primary)' }}>{filtered.length}</strong> 条史料出处
          </div>
          {filtered.map(renderSourceCard)}
        </div>
      )}
    </div>
  );
};
