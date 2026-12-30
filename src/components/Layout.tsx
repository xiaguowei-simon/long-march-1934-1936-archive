import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Search,
  Sun,
  Moon,
  SlidersHorizontal,
  BookMarked,
  Compass,
  Clock,
  FileText,
  Map as MapIcon,
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  PenLine,
  BookOpen,
} from 'lucide-react';
import { SIXTEEN_PORTALS, SOURCE_MAP, PERSON_MAP, MEETING_MAP, BATTLE_MAP } from '../data';
import { useArchiveStore } from '../hooks/useArchiveStore';
import { searchArchive } from '../utils/labels';

const GROUP_TITLES: Record<string, string> = {
  overview: '全景与时空工具',
  core: '三大深度核心专题',
  armies: '各大方面军史',
  archives: '馆藏实体档案库',
  perspectives: '争议、社会与历史影响',
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    settings,
    updateSettings,
    resolvedTheme,
    bookmarks,
    toggleBookmark,
    notes,
    saveNote,
    deleteNote,
    exportUserData,
    importUserData,
    progress,
    markVisited,
    saveScrollPos,
    searchOpen,
    setSearchOpen,
    settingsOpen,
    setSettingsOpen,
    railContext,
  } = useArchiveStore();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [quickNote, setQuickNote] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const routeKey = location.pathname + location.search;

  // Record visit & restore scroll position when returning
  useEffect(() => {
    markVisited(location.pathname);
    const savedY = progress.scrollPositions[routeKey];
    window.scrollTo({ top: typeof savedY === 'number' ? savedY : 0, behavior: 'auto' });

    const onScroll = () => {
      saveScrollPos(routeKey, window.scrollY);
    };
    let ticking = false;
    const throttled = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', throttled, { passive: true });
    return () => {
      window.removeEventListener('scroll', throttled);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  const searchResults = query.trim() ? searchArchive(query) : [];

  const handleSaveQuickNote = () => {
    if (!quickNote.trim()) return;
    saveNote({
      targetType: railContext.targetType,
      targetId: railContext.targetId,
      targetTitle: railContext.pageTitle,
      content: quickNote.trim(),
    });
    setQuickNote('');
  };

  const handleExport = () => {
    const data = exportUserData();
    const blob = new Blob([data], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `long-march-archive-notes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importUserData(String(reader.result || ''));
      setImportFeedback(res.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentNotes = notes.filter((n) => n.targetId === railContext.targetId);
  const readCompletion = Math.min(100, Math.round((progress.visitedRoutes.length / 16) * 100));

  const renderNavList = (onSelect?: () => void) => {
    const groups = ['overview', 'core', 'armies', 'archives', 'perspectives'] as const;
    return (
      <nav aria-label="馆藏专题目录">
        <div style={{ padding: '4px 10px 10px', borderBottom: '1px solid var(--border-hairline)', marginBottom: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-secondary)' }}>
            <span>研读进度</span>
            <span className="tabular-nums">{readCompletion}%（{progress.visitedRoutes.length}/16）</span>
          </div>
          <div style={{ height: 4, borderRadius: 2, background: 'var(--bg-elevated)', marginTop: 6, overflow: 'hidden' }}>
            <div style={{ width: `${readCompletion}%`, height: '100%', background: 'var(--accent-seal)', transition: 'width 240ms var(--ease-out)' }} />
          </div>
        </div>
        {groups.map((grp) => (
          <div key={grp}>
            <div className="nav-group-label">{GROUP_TITLES[grp]}</div>
            {SIXTEEN_PORTALS.filter((p) => p.group === grp).map((portal) => {
              const active =
                portal.path === '/'
                  ? location.pathname === '/'
                  : location.pathname === portal.path || location.pathname.startsWith(`${portal.path}/`);
              const visited = progress.visitedRoutes.includes(portal.path);
              return (
                <Link
                  key={portal.path}
                  to={portal.path}
                  className={`nav-item pressable ${active ? 'active' : ''} ${portal.isCore ? 'core-badge' : ''}`}
                  onClick={onSelect}
                >
                  <span className="nav-num">{String(portal.number).padStart(2, '0')}</span>
                  <span style={{ flex: 1 }}>{portal.shortTitle}</span>
                  {portal.isCore && <span className="core-dot" title="核心重点专题" />}
                  {!portal.isCore && visited && <CheckCircle2 size={12} color="var(--accent-olive)" />}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    );
  };

  return (
    <div className="app-shell">
      {/* Top Frosted Archival Bar */}
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-lockup">
            <button
              type="button"
              className="icon-btn pressable mobile-only"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开专题目录"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
            <Link to="/" className="brand-lockup" aria-label="返回长征历史研究馆首页">
              <span className="brand-seal" aria-hidden="true">史</span>
              <span className="brand-title">长征｜1934—1936 历史研究馆</span>
              <span className="brand-sub">离线史料深度研读版</span>
            </Link>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn bordered pressable"
              onClick={() => setSearchOpen(true)}
              aria-label="全文检索（Ctrl+K）"
            >
              <Search size={16} strokeWidth={1.6} />
              <span className="brand-sub" style={{ marginLeft: 0 }}>检索</span>
            </button>

            <button
              type="button"
              className="icon-btn bordered pressable"
              onClick={() => setSettingsOpen(true)}
              aria-label="阅读设置、书签与笔记"
            >
              <SlidersHorizontal size={16} strokeWidth={1.6} />
              <span className="brand-sub" style={{ marginLeft: 0 }}>
                设置与笔记{bookmarks.length + notes.length > 0 ? ` (${bookmarks.length + notes.length})` : ''}
              </span>
            </button>

            <button
              type="button"
              className="icon-btn pressable"
              onClick={() => updateSettings({ theme: resolvedTheme === 'dark' ? 'light' : 'dark' })}
              aria-label="切换深浅阅读模式"
            >
              {resolvedTheme === 'dark' ? <Sun size={17} strokeWidth={1.6} /> : <Moon size={17} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main 3-Column Archival Workspace */}
      <div className="workspace-grid">
        <aside className="left-rail">{renderNavList()}</aside>

        <main className="main-stage">{children}</main>

        <aside className="right-rail" aria-label="上下文史料与个人笔记">
          <div className="right-rail-section">
            <div className="right-rail-title">
              <BookOpen size={14} strokeWidth={1.6} />
              本页关联核心史料（{railContext.sourceIds.length}）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {railContext.sourceIds.slice(0, 6).map((sid) => {
                const src = SOURCE_MAP[sid];
                if (!src) return null;
                return (
                  <Link
                    key={sid}
                    to={`/sources?id=${sid}`}
                    className="pressable"
                    style={{
                      display: 'block',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-hairline)',
                      background: 'var(--bg-surface)',
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-primary)', lineHeight: 1.4 }}>
                      {src.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
                      {src.authorOrOrg} · {src.createdDate}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {railContext.personIds && railContext.personIds.length > 0 && (
            <div className="right-rail-section">
              <div className="right-rail-title">关联关键人物</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {railContext.personIds.slice(0, 10).map((pid) => {
                  const p = PERSON_MAP[pid];
                  if (!p) return null;
                  return (
                    <Link key={pid} to={`/people?id=${pid}`} className="pill-link pressable" style={{ fontSize: 12.5 }}>
                      {p.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {((railContext.meetingIds && railContext.meetingIds.length > 0) ||
            (railContext.battleIds && railContext.battleIds.length > 0)) && (
            <div className="right-rail-section">
              <div className="right-rail-title">关联会议与战役</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {(railContext.meetingIds ?? []).slice(0, 4).map((mid) => {
                  const m = MEETING_MAP[mid];
                  if (!m) return null;
                  return (
                    <Link key={mid} to={`/meetings?id=${mid}`} className="inline-link" style={{ fontSize: 13 }}>
                      会议｜{m.name}
                    </Link>
                  );
                })}
                {(railContext.battleIds ?? []).slice(0, 4).map((bid) => {
                  const b = BATTLE_MAP[bid];
                  if (!b) return null;
                  return (
                    <Link key={bid} to={`/battles/${bid}`} className="inline-link" style={{ fontSize: 13 }}>
                      战役｜{b.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="right-rail-section">
            <div className="right-rail-title">
              <PenLine size={14} strokeWidth={1.6} />
              随手研读笔记（本地离线保存）
            </div>
            <textarea
              className="note-textarea"
              placeholder={`为《${railContext.pageTitle}》记录史料疑点或心得…`}
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
            />
            <button
              type="button"
              className="primary-btn pressable"
              style={{ width: '100%', marginTop: 8 }}
              onClick={handleSaveQuickNote}
            >
              保存笔记到本地
            </button>
            {currentNotes.length > 0 && (
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {currentNotes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: 10,
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-hairline)',
                      fontSize: 13,
                    }}
                  >
                    <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{n.content}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11.5, color: 'var(--ink-muted)' }}>
                      <span className="tabular-nums">{n.updatedAt.slice(0, 10)}</span>
                      <button type="button" onClick={() => deleteNote(n.id)} style={{ color: 'var(--accent-seal)' }}>
                        删除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Floating Glass Bottom Dock */}
      <nav className="mobile-dock" aria-label="移动端主导航">
        <Link to="/" className={`dock-item pressable ${location.pathname === '/' ? 'active' : ''}`}>
          <Compass size={18} strokeWidth={1.6} />
          <span>总览</span>
        </Link>
        <Link to="/map" className={`dock-item pressable ${location.pathname === '/map' ? 'active' : ''}`}>
          <MapIcon size={18} strokeWidth={1.6} />
          <span>地图</span>
        </Link>
        <Link to="/timeline" className={`dock-item pressable ${location.pathname === '/timeline' ? 'active' : ''}`}>
          <Clock size={18} strokeWidth={1.6} />
          <span>脉络</span>
        </Link>
        <Link to="/sources" className={`dock-item pressable ${location.pathname === '/sources' ? 'active' : ''}`}>
          <FileText size={18} strokeWidth={1.6} />
          <span>史料</span>
        </Link>
      </nav>

      {/* Mobile Left TOC Drawer */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16, color: 'var(--ink-primary)' }}>
                馆藏目录（16专题）
              </strong>
              <button type="button" className="icon-btn pressable" onClick={() => setDrawerOpen(false)} aria-label="关闭目录">
                <X size={20} />
              </button>
            </div>
            {renderNavList(() => setDrawerOpen(false))}
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3>全馆史料与条目检索</h3>
              <button type="button" className="icon-btn pressable" onClick={() => setSearchOpen(false)} aria-label="关闭检索">
                <X size={18} />
              </button>
            </div>
            <div className="search-input-wrap" style={{ marginBottom: 14 }}>
              <Search size={16} className="search-input-icon" />
              <input
                type="search"
                autoFocus
                className="search-input"
                placeholder="检索人物、会议、战役、地名或史料（如：遵义、密电、张闻天、百丈关、陈云手稿）…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {!query.trim() ? (
              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                试试检索：
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {['遵义会议', '张闻天', '苟坝', '四渡赤水', '密电', '百丈关', '红二方面军', '陈云手稿', '西路军'].map((kw) => (
                    <button key={kw} type="button" className="chip-btn pressable" onClick={() => setQuery(kw)}>
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>未找到与“{query}”直接匹配的本地馆藏条目。</p>
            ) : (
              <div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 8 }}>
                  共找到 {searchResults.length} 条相关记录
                </div>
                {searchResults.map((hit) => (
                  <button
                    key={`${hit.type}-${hit.id}`}
                    type="button"
                    className="list-row pressable"
                    style={{ width: '100%', textAlign: 'left', padding: '10px 8px', borderRadius: 'var(--radius-sm)' }}
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(hit.route);
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="evidence-tag evidence-scholarship">{hit.type}</span>
                      <strong style={{ color: 'var(--ink-primary)', fontSize: 14.5 }}>{hit.title}</strong>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{hit.subtitle}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reading Settings, Bookmarks & Notes Export/Import Modal */}
      {settingsOpen && (
        <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>阅读排版设置 · 书签与笔记库</h3>
              <button type="button" className="icon-btn pressable" onClick={() => setSettingsOpen(false)} aria-label="关闭设置">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: 14, paddingBottom: 18, borderBottom: '1px solid var(--border-hairline)' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>阅读主题</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { id: 'light' as const, label: '宣纸浅色' },
                    { id: 'dark' as const, label: '夜间阅览' },
                    { id: 'system' as const, label: '跟随系统' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`chip-btn pressable ${settings.theme === t.id ? 'active' : ''}`}
                      onClick={() => updateSettings({ theme: t.id })}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>正文字号</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { id: 'sm' as const, label: '紧凑 15px' },
                    { id: 'md' as const, label: '标准 16px' },
                    { id: 'lg' as const, label: '舒适 17.5px' },
                    { id: 'xl' as const, label: '大字 19px' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`chip-btn pressable ${settings.fontSize === f.id ? 'active' : ''}`}
                      onClick={() => updateSettings({ fontSize: f.id })}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>桌面阅读栏宽</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { id: 'narrow' as const, label: '窄栏（精读）' },
                    { id: 'standard' as const, label: '标准栏宽' },
                    { id: 'wide' as const, label: '宽栏（对照）' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      className={`chip-btn pressable ${settings.readingWidth === w.id ? 'active' : ''}`}
                      onClick={() => updateSettings({ readingWidth: w.id })}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ padding: '16px 0', borderBottom: '1px solid var(--border-hairline)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong style={{ fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <BookMarked size={15} />
                  我的收藏书签（{bookmarks.length}）
                </strong>
              </div>
              {bookmarks.length === 0 ? (
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: 0 }}>
                  暂未收藏条目。在任意专题、战役、会议、人物或史料页点击“收藏”即可离线保存。
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {bookmarks.map((bm) => (
                    <div key={bm.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                      <Link
                        to={bm.route}
                        className="inline-link"
                        onClick={() => setSettingsOpen(false)}
                      >
                        [{bm.category}] {bm.title}
                      </Link>
                      <button type="button" onClick={() => toggleBookmark(bm)} aria-label="移除收藏" style={{ color: 'var(--ink-muted)' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ paddingTop: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <strong style={{ fontSize: 14 }}>个人研究笔记（{notes.length}）</strong>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="secondary-btn pressable" onClick={handleExport} style={{ minHeight: 34, fontSize: 12.5 }}>
                    <Download size={14} />
                    导出 JSON
                  </button>
                  <button type="button" className="secondary-btn pressable" onClick={() => fileInputRef.current?.click()} style={{ minHeight: 34, fontSize: 12.5 }}>
                    <Upload size={14} />
                    导入备份
                  </button>
                  <input ref={fileInputRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImportFile} />
                </div>
              </div>
              {importFeedback && (
                <div style={{ fontSize: 13, color: 'var(--accent-olive)', marginBottom: 10 }}>{importFeedback}</div>
              )}
              {notes.length === 0 ? (
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: 0 }}>
                  暂无笔记。可在桌面端右侧栏或史料页直接添加个人笔记，数据完全保存于本地浏览器。
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {notes.map((n) => (
                    <div key={n.id} style={{ padding: 10, borderRadius: 'var(--radius-sm)', background: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 4 }}>
                        <strong>{n.targetTitle}</strong>
                        <button type="button" onClick={() => deleteNote(n.id)} style={{ color: 'var(--accent-seal)' }}>
                          删除
                        </button>
                      </div>
                      <p style={{ margin: 0, fontSize: 13.5, whiteSpace: 'pre-wrap' }}>{n.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
