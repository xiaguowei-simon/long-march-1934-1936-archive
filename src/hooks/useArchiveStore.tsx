import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReaderSettings, ReadingProgress, UserBookmark, UserNote } from '../types/archive';

const STORAGE_KEYS = {
  settings: 'lm_archive_settings_v1',
  bookmarks: 'lm_archive_bookmarks_v1',
  notes: 'lm_archive_notes_v1',
  progress: 'lm_archive_progress_v1',
};

export interface RightRailContextData {
  pageTitle: string;
  targetType: UserNote['targetType'];
  targetId: string;
  sourceIds: string[];
  personIds?: string[];
  meetingIds?: string[];
  battleIds?: string[];
  controversyIds?: string[];
}

interface ArchiveStoreValue {
  settings: ReaderSettings;
  updateSettings: (patch: Partial<ReaderSettings>) => void;
  resolvedTheme: 'light' | 'dark';
  bookmarks: UserBookmark[];
  toggleBookmark: (item: Omit<UserBookmark, 'savedAt'>) => void;
  isBookmarked: (id: string) => boolean;
  notes: UserNote[];
  saveNote: (note: Omit<UserNote, 'id' | 'updatedAt'> & { id?: string }) => void;
  deleteNote: (id: string) => void;
  exportUserData: () => string;
  importUserData: (jsonText: string) => { ok: boolean; message: string };
  progress: ReadingProgress;
  markVisited: (route: string) => void;
  saveScrollPos: (route: string, y: number) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  railContext: RightRailContextData;
  setRailContext: (ctx: RightRailContextData) => void;
}

const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'light',
  fontSize: 'md',
  readingWidth: 'standard',
};

const DEFAULT_PROGRESS: ReadingProgress = {
  visitedRoutes: ['/'],
  lastRoute: '/',
  scrollPositions: {},
};

const DEFAULT_RAIL: RightRailContextData = {
  pageTitle: '长征｜1934—1936 历史研究馆',
  targetType: 'general',
  targetId: 'home',
  sourceIds: ['src-zunyi-resolution-1935', 'src-chenyun-outline-1935', 'src-mao-chronicle', 'src-zhang-sept-telegrams-1935'],
  personIds: ['mao-zedong', 'zhou-enlai', 'zhang-wentian', 'zhang-guotao', 'zhu-de'],
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const ArchiveStoreContext = createContext<ArchiveStoreValue | null>(null);

export const ArchiveStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ReaderSettings>(() => readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS));
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>(() => readJson(STORAGE_KEYS.bookmarks, []));
  const [notes, setNotes] = useState<UserNote[]>(() => readJson(STORAGE_KEYS.notes, []));
  const [progress, setProgress] = useState<ReadingProgress>(() => readJson(STORAGE_KEYS.progress, DEFAULT_PROGRESS));
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [railContext, setRailContext] = useState<RightRailContextData>(DEFAULT_RAIL);
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : settings.theme;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    root.setAttribute('data-font-size', settings.fontSize);
    root.setAttribute('data-reading-width', settings.readingWidth);
    const metaTheme = document.querySelector('meta[name="theme-color"]:not([media])') as HTMLMetaElement | null;
    const color = resolvedTheme === 'dark' ? '#111316' : '#F5F1E8';
    if (metaTheme) {
      metaTheme.content = color;
    } else {
      const metas = document.querySelectorAll('meta[name="theme-color"]');
      metas.forEach((m) => m.setAttribute('content', color));
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // ignore quota error
    }
  }, [settings, resolvedTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateSettings = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleBookmark = useCallback((item: Omit<UserBookmark, 'savedAt'>) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === item.id)) {
        return prev.filter((b) => b.id !== item.id);
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const isBookmarked = useCallback((id: string) => bookmarks.some((b) => b.id === id), [bookmarks]);

  const saveNote = useCallback((note: Omit<UserNote, 'id' | 'updatedAt'> & { id?: string }) => {
    const now = new Date().toISOString();
    setNotes((prev) => {
      if (note.id) {
        return prev.map((n) => (n.id === note.id ? { ...n, ...note, updatedAt: now } : n));
      }
      const newNote: UserNote = {
        ...note,
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        updatedAt: now,
      };
      return [newNote, ...prev];
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const exportUserData = useCallback(() => {
    return JSON.stringify(
      {
        app: 'long-march-1934-1936-archive',
        exportedAt: new Date().toISOString(),
        bookmarks,
        notes,
        progress,
      },
      null,
      2
    );
  }, [bookmarks, notes, progress]);

  const importUserData = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed.app !== 'long-march-1934-1936-archive') {
        return { ok: false, message: '文件格式不匹配：请导入本馆导出的 JSON 备份文件。' };
      }
      if (Array.isArray(parsed.bookmarks)) setBookmarks(parsed.bookmarks);
      if (Array.isArray(parsed.notes)) setNotes(parsed.notes);
      if (parsed.progress && Array.isArray(parsed.progress.visitedRoutes)) {
        setProgress(parsed.progress);
      }
      return { ok: true, message: `已成功导入 ${parsed.bookmarks?.length ?? 0} 条书签与 ${parsed.notes?.length ?? 0} 条研究笔记。` };
    } catch {
      return { ok: false, message: 'JSON 解析失败，请检查文件内容是否完整。' };
    }
  }, []);

  const markVisited = useCallback((route: string) => {
    setProgress((prev) => {
      const visited = prev.visitedRoutes.includes(route) ? prev.visitedRoutes : [...prev.visitedRoutes, route];
      return { ...prev, visitedRoutes: visited, lastRoute: route };
    });
  }, []);

  const saveScrollPos = useCallback((route: string, y: number) => {
    setProgress((prev) => ({
      ...prev,
      scrollPositions: { ...prev.scrollPositions, [route]: Math.round(y) },
    }));
  }, []);

  return (
    <ArchiveStoreContext.Provider
      value={{
        settings,
        updateSettings,
        resolvedTheme,
        bookmarks,
        toggleBookmark,
        isBookmarked,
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
        setRailContext,
      }}
    >
      {children}
    </ArchiveStoreContext.Provider>
  );
};

export function useArchiveStore() {
  const ctx = useContext(ArchiveStoreContext);
  if (!ctx) throw new Error('useArchiveStore must be used inside ArchiveStoreProvider');
  return ctx;
}
