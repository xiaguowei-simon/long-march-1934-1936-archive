import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, RotateCcw, MapPin, Compass, ArrowRight, Info } from 'lucide-react';
import type { ArmyBranch, MapLocationNode, MapRouteSegment } from '../types/archive';
import {
  MAP_LOCATIONS,
  MAP_ROUTE_SEGMENTS,
  PROVINCE_LABELS,
  RIVERS,
  TERRAIN_ZONES,
} from '../maps/mapData';
import { ARMY_LABELS } from '../utils/labels';

const MONTHS_TIMELINE = [
  '1934-08', '1934-10', '1934-11', '1934-12',
  '1935-01', '1935-02', '1935-03', '1935-04', '1935-05', '1935-06', '1935-07', '1935-08', '1935-09', '1935-10', '1935-11',
  '1936-02', '1936-04', '1936-06', '1936-07', '1936-10', '1937-03',
];

const TRACKED_ARMIES: ArmyBranch[] = ['first_front', 'fourth_front', 'second_front', 'twenty_fifth', 'west_route'];

interface InteractiveMapProps {
  compact?: boolean;
  highlightDateMax?: string;
  highlightArmies?: ArmyBranch[];
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  compact = false,
  highlightDateMax,
  highlightArmies,
}) => {
  const [visibleArmies, setVisibleArmies] = useState<ArmyBranch[]>(highlightArmies ?? TRACKED_ARMIES);
  const [monthIdx, setMonthIdx] = useState<number>(MONTHS_TIMELINE.length - 1);
  const [playing, setPlaying] = useState(false);
  const [selectedNode, setSelectedNode] = useState<MapLocationNode | null>(MAP_LOCATIONS[3]); // 默认遵义
  const [selectedSegment, setSelectedSegment] = useState<MapRouteSegment | null>(null);
  const [showModernNames, setShowModernNames] = useState(false);

  const activeDate = highlightDateMax ?? MONTHS_TIMELINE[monthIdx];

  useEffect(() => {
    if (highlightArmies) {
      setVisibleArmies(highlightArmies);
    }
  }, [highlightArmies]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setMonthIdx((prev) => {
        if (prev >= MONTHS_TIMELINE.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing]);

  const toggleArmy = (army: ArmyBranch) => {
    setVisibleArmies((prev) =>
      prev.includes(army) ? (prev.length > 1 ? prev.filter((a) => a !== army) : prev) : [...prev, army]
    );
  };

  const activeSegments = useMemo(
    () =>
      MAP_ROUTE_SEGMENTS.filter(
        (seg) => visibleArmies.includes(seg.army) && seg.startDate <= activeDate
      ),
    [visibleArmies, activeDate]
  );

  const activeNodes = useMemo(
    () =>
      MAP_LOCATIONS.filter(
        (n) => visibleArmies.includes(n.army) && n.date <= activeDate
      ),
    [visibleArmies, activeDate]
  );

  return (
    <div>
      {!compact && (
        <div className="archival-panel" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {TRACKED_ARMIES.map((army) => {
                const active = visibleArmies.includes(army);
                const meta = ARMY_LABELS[army];
                return (
                  <button
                    key={army}
                    type="button"
                    className={`chip-btn pressable ${active ? 'active' : ''}`}
                    style={active ? { backgroundColor: meta.color, borderColor: meta.color, color: '#FCFBF7' } : undefined}
                    onClick={() => toggleArmy(army)}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: active ? '#FCFBF7' : meta.color,
                      }}
                    />
                    {meta.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`chip-btn pressable ${showModernNames ? 'active' : ''}`}
              onClick={() => setShowModernNames((v) => !v)}
            >
              <Compass size={14} strokeWidth={1.6} />
              {showModernNames ? '当前显示：现代行政地名' : '切换对照现代地名'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="primary-btn pressable"
              onClick={() => {
                if (monthIdx >= MONTHS_TIMELINE.length - 1) setMonthIdx(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? '暂停演进' : '按月播放行军'}
            </button>
            <button
              type="button"
              className="secondary-btn pressable"
              onClick={() => {
                setPlaying(false);
                setMonthIdx(MONTHS_TIMELINE.length - 1);
              }}
            >
              <RotateCcw size={14} />
              显示全程
            </button>

            <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="range"
                min={0}
                max={MONTHS_TIMELINE.length - 1}
                value={monthIdx}
                onChange={(e) => {
                  setPlaying(false);
                  setMonthIdx(Number(e.target.value));
                }}
                aria-label="选择历史时间节点"
                style={{ flex: 1, accentColor: 'var(--accent-seal)' }}
              />
              <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--ink-primary)', minWidth: 74, textAlign: 'right' }}>
                {activeDate}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="svg-canvas-frame" role="region" aria-label="1934—1936 红军长征离线交互历史地图">
        <svg viewBox="190 95 760 540" xmlns="http://www.w3.org/2000/svg">
          {/* 宣纸底图网格 */}
          <defs>
            <pattern id="archivalGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="190" y="95" width="760" height="540" fill="url(#archivalGrid)" />

          {/* 根据地与高寒生态区 */}
          {TERRAIN_ZONES.map((z) => (
            <g key={z.id}>
              <ellipse
                cx={z.cx}
                cy={z.cy}
                rx={z.rx}
                ry={z.ry}
                fill={
                  z.type === 'base'
                    ? 'var(--accent-seal)'
                    : z.type === 'grassland'
                    ? 'var(--accent-olive)'
                    : 'var(--accent-ink)'
                }
                fillOpacity={z.type === 'base' ? 0.11 : 0.10}
                stroke={
                  z.type === 'base'
                    ? 'var(--accent-seal)'
                    : z.type === 'grassland'
                    ? 'var(--accent-olive)'
                    : 'var(--accent-ink)'
                }
                strokeOpacity={0.32}
                strokeWidth={1}
                strokeDasharray={z.type === 'base' ? undefined : '4 3'}
              />
              <text
                x={z.cx}
                y={z.cy + (z.type === 'base' ? z.ry + 12 : 4)}
                textAnchor="middle"
                fontSize="10"
                fill="var(--ink-secondary)"
                fontWeight="500"
              >
                {z.label}
              </text>
            </g>
          ))}

          {/* 省域标注 */}
          {PROVINCE_LABELS.map((p) => (
            <text
              key={p.id}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              fontSize="12"
              fill="var(--ink-muted)"
              fillOpacity="0.58"
              fontFamily="var(--font-serif)"
              style={{ pointerEvents: 'none' }}
            >
              {p.name}
            </text>
          ))}

          {/* 主要江河 */}
          {RIVERS.map((r) => (
            <g key={r.id}>
              <path
                d={r.d}
                fill="none"
                stroke="var(--accent-ink)"
                strokeOpacity="0.24"
                strokeWidth={r.id === 'riv-yangtze' || r.id === 'riv-yellow' ? 2.2 : 1.4}
                strokeLinecap="round"
              />
              <text
                x={r.labelX}
                y={r.labelY}
                fontSize="9.5"
                fill="var(--accent-ink)"
                fillOpacity="0.56"
              >
                {r.name}
              </text>
            </g>
          ))}

          {/* 行军路线（虚线严格标注示意路线） */}
          {activeSegments.map((seg) => {
            const color = ARMY_LABELS[seg.army].color;
            const isSelected = selectedSegment?.id === seg.id;
            return (
              <g
                key={seg.id}
                style={{ cursor: compact ? 'default' : 'pointer' }}
                onClick={() => {
                  if (!compact) {
                    setSelectedSegment(seg);
                    setSelectedNode(null);
                  }
                }}
              >
                <path
                  d={seg.path}
                  fill="none"
                  stroke={color}
                  strokeWidth={isSelected ? 5 : compact ? 2.6 : 3.2}
                  strokeOpacity={isSelected ? 1 : 0.85}
                  strokeDasharray={seg.schematic ? '7 5' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {!compact && (
                  <path
                    d={seg.path}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={14}
                  />
                )}
              </g>
            );
          })}

          {/* 历史地标与事件节点 */}
          {activeNodes.map((node) => {
            const color = ARMY_LABELS[node.army].color;
            const isSelected = !compact && selectedNode?.id === node.id;
            return (
              <g
                key={node.id}
                style={{ cursor: compact ? 'default' : 'pointer' }}
                onClick={() => {
                  if (!compact) {
                    setSelectedNode(node);
                    setSelectedSegment(null);
                  }
                }}
              >
                {isSelected && (
                  <circle cx={node.x} cy={node.y} r={11} fill={color} fillOpacity={0.22} />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.type === 'meeting' || node.type === 'reunion' ? 5.5 : 4.2}
                  fill={isSelected ? color : 'var(--bg-surface)'}
                  stroke={color}
                  strokeWidth={2.2}
                />
                {!compact && (
                  <text
                    x={node.x + 8}
                    y={node.y + 3}
                    fontSize="10.5"
                    fontWeight={isSelected ? '700' : '500'}
                    fill="var(--ink-primary)"
                    style={{ paintOrder: 'stroke', stroke: 'var(--bg-canvas)', strokeWidth: 3 }}
                  >
                    {showModernNames ? node.nameModern.split(' ')[0].slice(0, 10) : node.nameHistorical.split('（')[0].split(' / ')[0]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {!compact && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 10, alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 22, height: 2.5, background: 'var(--accent-seal)', display: 'inline-block' }} />
              实线：主要史料明确行军轴线
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 22, borderTop: '2.5px dashed var(--accent-ink)', display: 'inline-block' }} />
              虚线：迂回往返或精确轨迹待考之示意路线
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Info size={13} />
              点击地图圆点查看古今地名与事件详情，点击路线查看指挥者与阶段说明
            </span>
          </div>

          {selectedNode && (
            <div className="archival-panel" style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={16} strokeWidth={1.7} color={ARMY_LABELS[selectedNode.army].color} />
                  {selectedNode.nameHistorical}
                </h3>
                <span className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {selectedNode.date} · {ARMY_LABELS[selectedNode.army].label}
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 6 }}>
                现代地名对照：{selectedNode.nameModern}
                {selectedNode.certainty === 'approximate' && '（注：该节点涉及多村镇往返，地图圆点为区域示意坐标）'}
              </div>
              <p style={{ marginTop: 10, marginBottom: 12, fontSize: 14.5 }}>{selectedNode.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selectedNode.relatedEventId && (
                  <Link to={`/timeline?id=${selectedNode.relatedEventId}`} className="pill-link pressable">
                    查看时间线事件 <ArrowRight size={13} />
                  </Link>
                )}
                {selectedNode.relatedMeetingId && (
                  <Link to={`/meetings?id=${selectedNode.relatedMeetingId}`} className="pill-link pressable">
                    查阅关联会议档案 <ArrowRight size={13} />
                  </Link>
                )}
                {selectedNode.relatedBattleId && (
                  <Link to={`/battles/${selectedNode.relatedBattleId}`} className="pill-link pressable">
                    进入战役复盘详情 <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          )}

          {selectedSegment && (
            <div className="archival-panel" style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
                <h3>{selectedSegment.label}</h3>
                <span className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {selectedSegment.startDate} 至 {selectedSegment.endDate}
                </span>
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 6 }}>
                主要指挥者与领导人：{selectedSegment.commanders}
              </div>
              <p style={{ marginTop: 8, marginBottom: 0, fontSize: 14.5 }}>
                {selectedSegment.note}
                {selectedSegment.schematic ? '（地图以虚线标示，提醒读者该段为大范围迂回或史料仅确定大致方向之示意路线。）' : ''}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
