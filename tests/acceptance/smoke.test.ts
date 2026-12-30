import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  BATTLES,
  CHAPTERS,
  CONTROVERSIES,
  MEETINGS,
  PEOPLE,
  SIXTEEN_PORTALS,
  SOURCES,
  TIMELINE_EVENTS,
} from '../../src/data';
import { searchArchive } from '../../src/utils/labels';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

describe('Acceptance Smoke Tests — 长征｜1934—1936 历史研究馆', () => {
  it('builds dist/index.html with valid GitHub Pages subpath asset URLs', () => {
    const indexPath = path.join(DIST, 'index.html');
    expect(fs.existsSync(indexPath)).toBe(true);
    const html = fs.readFileSync(indexPath, 'utf8');
    expect(html).toContain('长征｜1934—1936 历史研究馆');
    expect(html).toContain('viewport-fit=cover');
    // Must not leak root-absolute /assets/ when built with VITE_BASE_PATH="/long-march-1934-1936-archive/"
    expect(html).not.toMatch(/(?:src|href)="\/assets\//);
  });

  it('emits valid PWA manifest, precache manifest, and offline service worker', () => {
    const manifestPath = path.join(DIST, 'manifest.webmanifest');
    const swPath = path.join(DIST, 'sw.js');
    const precachePath = path.join(DIST, 'precache-manifest.json');

    expect(fs.existsSync(manifestPath)).toBe(true);
    expect(fs.existsSync(swPath)).toBe(true);
    expect(fs.existsSync(precachePath)).toBe(true);

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    expect(manifest.name).toContain('长征');
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('./');

    const precache = JSON.parse(fs.readFileSync(precachePath, 'utf8'));
    expect(Array.isArray(precache.files)).toBe(true);
    expect(precache.files.length).toBeGreaterThan(4);
  });

  it('meets content coverage & archival integrity targets', () => {
    expect(SIXTEEN_PORTALS.length).toBe(16);
    expect(TIMELINE_EVENTS.length).toBeGreaterThanOrEqual(80);
    expect(PEOPLE.length).toBeGreaterThanOrEqual(50);
    expect(BATTLES.length).toBeGreaterThanOrEqual(20);
    expect(MEETINGS.length).toBeGreaterThanOrEqual(15);
    expect(CONTROVERSIES.length).toBeGreaterThanOrEqual(20);
    expect(SOURCES.length).toBeGreaterThanOrEqual(25);
    expect(CHAPTERS.length).toBeGreaterThanOrEqual(7);
  });

  it('supports offline cross-entity search across people, meetings, battles, controversies, and sources', () => {
    const zunyiHits = searchArchive('遵义');
    expect(zunyiHits.some((h) => h.type === '会议')).toBe(true);
    expect(zunyiHits.some((h) => h.type === '史料')).toBe(true);

    const telegramHits = searchArchive('密电');
    expect(telegramHits.some((h) => h.type === '争议')).toBe(true);

    const emptyHits = searchArchive('   ');
    expect(emptyHits.length).toBe(0);
  });
});
