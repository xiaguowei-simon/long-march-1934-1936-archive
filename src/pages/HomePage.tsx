import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldAlert, Scale, Layers } from 'lucide-react';
import type { ArmyBranch } from '../types/archive';
import {
  BATTLES,
  CONTROVERSIES,
  MEETINGS,
  PEOPLE,
  SIXTEEN_PORTALS,
  SOURCES,
  TIMELINE_EVENTS,
} from '../data';
import { InteractiveMap } from '../components/InteractiveMap';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { useArchiveStore } from '../hooks/useArchiveStore';

interface HeroStage {
  id: string;
  period: string;
  title: string;
  summary: string;
  dateMax: string;
  armies: ArmyBranch[];
  link: string;
  linkLabel: string;
}

const HERO_STAGES: HeroStage[] = [
  {
    id: 'stage-1',
    period: '1934.10 — 1934.12',
    title: '撤离中央苏区与湘江血战',
    summary: '第五次反“围剿”受挫后约8.6万人西征；湘江七日血战锐减至3万余人，通道与黎平会议否定湘西口袋阵，改向贵州。',
    dateMax: '1934-12',
    armies: ['first_front', 'twenty_fifth'],
    link: '/background',
    linkLabel: '研读背景与1934权力结构',
  },
  {
    id: 'stage-2',
    period: '1935.01 — 1935.03',
    title: '遵义会议、鸡鸣三省与四渡赤水',
    summary: '遵义会议增选毛泽东入常委；鸡鸣三省由张闻天负总责；苟坝成立周毛王新三人团，四渡赤水跳出川滇黔合围。',
    dateMax: '1935-03',
    armies: ['first_front'],
    link: '/mao-power',
    linkLabel: '进入毛泽东权力演变专题',
  },
  {
    id: 'stage-3',
    period: '1935.04 — 1935.06',
    title: '巧渡金沙江、飞夺泸定桥与懋功会师',
    summary: '佯攻贵阳调出滇军，7只木船渡金沙江；会理平息指挥风波；强渡大渡河、夺泸定桥、翻夹金山与红四方面军会师。',
    dateMax: '1935-06',
    armies: ['first_front', 'fourth_front'],
    link: '/military-command',
    linkLabel: '查看军事指挥与战役复盘',
  },
  {
    id: 'stage-4',
    period: '1935.06 — 1936.02',
    title: '左右路军与一、四方面军北上南下之争',
    summary: '两河口、芦花、沙窝三月拉锯；9月巴西分离、俄界北上与卓木碉另立中央；红四方面军南下百丈关受挫退守西康。',
    dateMax: '1936-02',
    armies: ['first_front', 'fourth_front'],
    link: '/first-fourth-dispute',
    linkLabel: '解剖北上南下与“密电争议”',
  },
  {
    id: 'stage-5',
    period: '1935.11 — 1936.07',
    title: '红二方面军长征与甘孜政治协调',
    summary: '贺龙、任弼时、萧克率红二、六军团转战湘黔滇，石鼓渡金沙江至甘孜会师，协同朱德、刘伯承促成取消第二中央并共同北上。',
    dateMax: '1936-07',
    armies: ['second_front', 'fourth_front'],
    link: '/second-front-army',
    linkLabel: '研读红二方面军长征专题',
  },
  {
    id: 'stage-6',
    period: '1935.10 — 1937.03',
    title: '陕北落脚、三大主力会师与西路军尾声',
    summary: '中央红军吴起镇会师、直罗镇奠基；1936年10月会宁、将台堡三大主力大会师；西路军奉命西渡黄河血战河西走廊。',
    dateMax: '1937-03',
    armies: ['first_front', 'second_front', 'fourth_front', 'twenty_fifth', 'west_route'],
    link: '/impact',
    linkLabel: '评估长征深远历史影响',
  },
];

export const HomePage: React.FC = () => {
  const [stageIdx, setStageIdx] = useState(1);
  const { setRailContext } = useArchiveStore();
  const currentStage = HERO_STAGES[stageIdx];

  useEffect(() => {
    setRailContext({
      pageTitle: '长征全景总览',
      targetType: 'general',
      targetId: 'home',
      sourceIds: [
        'src-zunyi-resolution-1935',
        'src-chenyun-outline-1935',
        'src-zhang-sept-telegrams-1935',
        'src-mao-chronicle',
        'src-chiang-diary-kmt',
      ],
      personIds: ['mao-zedong', 'zhou-enlai', 'zhang-wentian', 'zhang-guotao', 'zhu-de', 'xu-xiangqian', 'he-long', 'ren-bishi'],
      meetingIds: ['mtg-zunyi-1935', 'mtg-gouba-1935', 'mtg-lianghekou-1935', 'mtg-ganzi-reunion-1936'],
    });
  }, [setRailContext]);

  return (
    <div className="wide-column">
      <header className="archival-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span className="evidence-tag evidence-scholarship">离线历史研究馆 · 1934—1936</span>
          <span className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
            收录 {TIMELINE_EVENTS.length} 时间线事件 · {PEOPLE.length} 人物档案 · {BATTLES.length} 战役复盘 · {MEETINGS.length} 会议记录 · {CONTROVERSIES.length} 争议考辨 · {SOURCES.length} 史料出处
          </span>
        </div>
        <h1>长征｜1934—1936 历史研究馆</h1>
        <p className="archival-subtitle">
          面向历史爱好者的离线深度自学知识库。本馆不将长征写成单一人物的英雄传记，也不预设所有决策天然正确，而是交叉核对同时期电报决议、当事人事后回忆、国民政府档案与海内外研究，还原决策者当时掌握的信息、可选方案、激烈争论与真实代价。
        </p>
      </header>

      {/* Signature Element: 1934–1936 年代轴 + 实时缩略路线图 */}
      <section aria-label="1934—1936 战略行军年代轴与缩略路线图">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
          <h2>1934—1936 战略行军年代轴与态势缩略图</h2>
          <Link to="/map" className="inline-link" style={{ fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            进入完整动态地图 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="hero-atlas-box">
          <div className="hero-atlas-grid">
            <div className="hero-stage-list" role="tablist" aria-label="长征六大历史阶段">
              {HERO_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === stageIdx}
                  className={`hero-stage-btn pressable ${idx === stageIdx ? 'active' : ''}`}
                  onClick={() => setStageIdx(idx)}
                >
                  <span className="tabular-nums" style={{ fontSize: 12, color: idx === stageIdx ? 'var(--accent-seal)' : 'var(--ink-secondary)', fontWeight: 600 }}>
                    {st.period}
                  </span>
                  <strong style={{ fontSize: 14.5, color: 'var(--ink-primary)', fontFamily: 'var(--font-serif)' }}>
                    {st.title}
                  </strong>
                </button>
              ))}
            </div>

            <div className="hero-map-preview">
              <InteractiveMap
                compact
                highlightDateMax={currentStage.dateMax}
                highlightArmies={currentStage.armies}
              />
              <div>
                <p style={{ fontSize: 14, color: 'var(--ink-body)', marginBottom: 10 }}>
                  {currentStage.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  <Link to={currentStage.link} className="primary-btn pressable">
                    {currentStage.linkLabel} <ArrowRight size={14} />
                  </Link>
                  <Link to="/timeline" className="secondary-btn pressable">
                    查看完整时间线
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 三大核心专题突出入口 */}
      <section style={{ marginTop: 28 }} aria-label="三大深度核心专题">
        <div style={{ marginBottom: 14 }}>
          <h2>三大深度核心专题</h2>
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 4, marginBottom: 0 }}>
            全站核心研读主线：聚焦最高领导权演变、实战军事指挥与红一、红四方面军战略及组织分歧。
          </p>
        </div>

        <div className="core-triad-grid">
          <Link to="/mao-power" className="triad-item pressable">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="evidence-tag evidence-disputed">核心专题 01</span>
                <Scale size={16} color="var(--accent-seal)" strokeWidth={1.6} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>毛泽东的上位与领导权变化</h3>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>
                从1932年宁都失势、湘江后通道黎平转折、遵义增选常委与张闻天负总责、苟坝新三人团，到应对张国焘挑战与1936年底任军委主席的五阶段权力演变史。
              </p>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              进入长文与权力交互矩阵 <ArrowRight size={14} />
            </span>
          </Link>

          <Link to="/military-command" className="triad-item pressable">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="evidence-tag evidence-disputed">核心专题 02</span>
                <Layers size={16} color="var(--accent-seal)" strokeWidth={1.6} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>长征军事指挥与四渡赤水复盘</h3>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>
                还原原“三人团”到新“三人团”的指挥体制重塑，逐次拆解四渡赤水四次渡河的原始电报与受挫变阵，严格区分预先部署、临机调整与事后总结。
              </p>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              进入军事指挥与四渡赤水专题 <ArrowRight size={14} />
            </span>
          </Link>

          <Link to="/first-fourth-dispute" className="triad-item pressable">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="evidence-tag evidence-disputed">核心专题 03</span>
                <ShieldAlert size={16} color="var(--accent-seal)" strokeWidth={1.6} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>北上与南下：一、四方面军分歧</h3>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>
                对照1万余与8万实力失衡、可切换日期的左右路军编制图、1935年9月往来电报及专门“密电争议”史料考辨页，立体呈现各方理由与后果。
              </p>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              进入一四方面军分歧专题 <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      <hr className="section-divider" />

      {/* 十六大馆藏专题全入口 */}
      <section aria-label="十六大馆藏入口">
        <div style={{ marginBottom: 14 }}>
          <h2>十六大馆藏专题与档案入口</h2>
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 4, marginBottom: 0 }}>
            所有文字、地图、关系图与史料数据均本地打包随站缓存，支持无网环境下离线深度研读。
          </p>
        </div>
        <div className="portal-grid">
          {SIXTEEN_PORTALS.map((p) => (
            <Link key={p.path} to={p.path} className="portal-item pressable">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="tabular-nums" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-seal)' }}>
                    {String(p.number).padStart(2, '0')}
                  </span>
                  <strong style={{ fontSize: 15, color: 'var(--ink-primary)', fontFamily: 'var(--font-serif)' }}>
                    {p.title}
                  </strong>
                </div>
                {p.isCore && <span className="evidence-tag evidence-disputed">核心</span>}
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{p.description}</div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* 史料证据分级与批判原则 */}
      <section className="archival-panel" aria-label="史料标注原则说明">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <BookOpen size={16} strokeWidth={1.6} />
          本馆史料证据分级原则
        </h3>
        <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginBottom: 12 }}>
          不同史料存在冲突时，本馆并列呈现各自证据而绝不强行统一；未直接核对到纸本页码或原件尚未公开的线索均如实标注，绝不编造密电原文、人物对话或伤亡精确数字：
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <EvidenceBadge tier="contemporaneous" />
          <EvidenceBadge tier="memoir" />
          <EvidenceBadge tier="scholarship" />
          <EvidenceBadge tier="disputed" />
          <EvidenceBadge tier="unverified" />
        </div>
      </section>
    </div>
  );
};
