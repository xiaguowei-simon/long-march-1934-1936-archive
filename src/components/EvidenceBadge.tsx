import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Bookmark } from 'lucide-react';
import type { EvidenceTier } from '../types/archive';
import { EVIDENCE_LABELS } from '../utils/labels';
import { SOURCE_MAP } from '../data';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const EvidenceBadge: React.FC<{ tier: EvidenceTier; showTitle?: boolean }> = ({ tier, showTitle = true }) => {
  const info = EVIDENCE_LABELS[tier];
  return (
    <span className={`evidence-tag ${info.className}`} title={showTitle ? info.desc : undefined}>
      {info.label}
    </span>
  );
};

export const CitationLinks: React.FC<{ sourceIds: string[]; compact?: boolean }> = ({ sourceIds, compact = false }) => {
  if (!sourceIds || sourceIds.length === 0) return null;
  const unique = Array.from(new Set(sourceIds));
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
      {unique.map((sid, idx) => {
        const src = SOURCE_MAP[sid];
        if (!src) return null;
        return (
          <Link
            key={sid}
            to={`/sources?id=${sid}`}
            className="citation-chip pressable"
            title={`${src.title}（${src.authorOrOrg}）`}
          >
            <BookOpen size={11} strokeWidth={1.6} />
            {compact ? `[${idx + 1}]` : `[${idx + 1}] ${src.title.slice(0, 14)}${src.title.length > 14 ? '…' : ''}`}
          </Link>
        );
      })}
    </span>
  );
};

export const BookmarkButton: React.FC<{
  id: string;
  route: string;
  title: string;
  category: string;
}> = ({ id, route, title, category }) => {
  const { isBookmarked, toggleBookmark } = useArchiveStore();
  const saved = isBookmarked(id);
  return (
    <button
      type="button"
      className={`chip-btn pressable ${saved ? 'active' : ''}`}
      onClick={() => toggleBookmark({ id, route, title, category })}
      aria-pressed={saved}
    >
      <Bookmark size={14} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
      {saved ? '已收藏' : '收藏'}
    </button>
  );
};
