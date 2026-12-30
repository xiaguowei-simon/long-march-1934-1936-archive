import React, { useEffect } from 'react';
import { InteractiveMap } from '../components/InteractiveMap';
import { BookmarkButton } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

export const MapPage: React.FC = () => {
  const { setRailContext } = useArchiveStore();

  useEffect(() => {
    setRailContext({
      pageTitle: '长征动态路线地图',
      targetType: 'general',
      targetId: 'interactive-map',
      sourceIds: ['src-red-army-1-history', 'src-red-army-2-history', 'src-red-army-4-history', 'src-red25-northern-shaanxi', 'src-west-route-army-studies'],
      personIds: ['mao-zedong', 'zhu-de', 'zhou-enlai', 'xu-xiangqian', 'he-long', 'ren-bishi', 'liu-bocheng'],
      battleIds: ['btl-xiangjiang', 'btl-chishui-4', 'btl-jinshajiang', 'btl-luding-bridge', 'btl-fourth-southward'],
    });
  }, [setRailContext]);

  return (
    <div className="wide-column">
      <header className="archival-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: 8 }}>
          <span className="evidence-tag evidence-contemporaneous">100% 离线矢量地图 · 零外部付费 API</span>
          <BookmarkButton id="portal-map" route="/map" title="长征动态路线地图" category="时空工具" />
        </div>
        <h1>长征动态路线地图（1934—1937）</h1>
        <p className="archival-subtitle">
          支持红一、红二、红四方面军、红二十五军与西路军分层切换，按月份播放行军演进，对照 1930 年代历史行政地名与现代地名。虚线明确标识高密度迂回或仅能确定大致方向之示意路线。
        </p>
      </header>

      <InteractiveMap />

      <div className="archival-callout" style={{ marginTop: 22 }}>
        <div className="archival-callout-title">制图与坐标严谨性声明</div>
        <p>
          长征行军横跨十余省、各师团常分多路昼夜穿插，现存史料对部分山区小道与草地行军仅能确认宿营地与大致行进方向。本图在四渡赤水、红四方面军南下折返、红六军团先遣西征、红二十五军与西路军河西行军等路段统一使用<strong>虚线示意轨迹</strong>，绝不凭空伪造米级行军轨迹；点击各历史节点可查看古今地名对照与坐标精度标注。
        </p>
      </div>
    </div>
  );
};
