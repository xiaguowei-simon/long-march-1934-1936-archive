import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileWarning, GitBranch, Radio, ShieldCheck } from 'lucide-react';
import {
  BATTLES,
  BATTLE_MAP,
  CHAPTER_MAP,
  CONTROVERSY_MAP,
  JUNE_1935_FORCE_COMPARISON,
  KEY_TELEGRAMS_1935,
  LEFT_RIGHT_COLUMN_SNAPSHOTS,
  MAO_POWER_TIMELINE,
  MEETING_MAP,
  PERSON_MAP,
  PRE_DEPARTURE_POWER_STRUCTURE_1934,
  SOURCE_MAP,
  TIMELINE_EVENT_MAP,
} from '../data';
import { BookmarkButton, CitationLinks, EvidenceBadge } from '../components/EvidenceBadge';
import { InteractiveMap } from '../components/InteractiveMap';
import { useArchiveStore } from '../hooks/useArchiveStore';

const CHISHUI_BATTLES = BATTLES.filter((b) => typeof b.chishuiPhase === 'number').sort(
  (a, b) => (a.chishuiPhase ?? 0) - (b.chishuiPhase ?? 0)
);

const MULTIPARTY_VIEWS = [
  {
    party: '中共中央（毛泽东、张闻天、周恩来、博古等）',
    position: '坚持集中主力北上创建川陕甘根据地，后确定落脚陕北',
    reasons: '川北甘南背靠广大汉族人口区与抗日前线，战略纵深广阔且便于向东影响全国政局、向北打通国际联系；同时维护中共中央政治局的法统与组织纪律。',
    realConsequence: '虽仅余七八千人孤军北上极其艰险，但突破腊子口后依托刘志丹陕甘苏区与红二十五军成功立足，通过直罗镇大捷与西安事变迎来战略大转机。',
  },
  {
    party: '张国焘（红四方面军最高政治领导人）',
    position: '主张南下天全、芦山、雅安川康产粮区或西进青宁，并要求改组中央与军委',
    reasons: '担忧胡宗南精锐把守松潘且草地断粮；四方面军川籍士兵渴望进入产粮区休整；自恃兵强马壮，质疑遵义会议未经全党大会与共产国际批准的程序合法性。',
    realConsequence: '南下直击刘湘川军核心税赋命脉引发倾巢反扑，百丈关血战失利、兵力由8万骤减至4万被迫退守贫瘠西康；卓木碉另立“第二中央”遭共产国际与全军抵制而彻底破产。',
  },
  {
    party: '红四方面军军事将领（徐向前、王树声、李先念等）',
    position: '服从大局、极力避免红军自相残杀，南下受挫后坚决要求北上会师',
    reasons: '一线将领对川西阵地消耗战的残酷体会最深；8月底亲手打赢包座战役深知北上可行；9月10日徐向前喝止追击中央部队保住了党内底线。',
    realConsequence: '在艰难处境中稳住了四方面军精锐骨干，1936年甘孜与朱德、任弼时联手促成北上会师，随后又奉中央命西渡黄河执行西路军任务惨烈牺牲。',
  },
  {
    party: '朱德、刘伯承及红二方面军领导人（任弼时、贺龙、关向应、萧克）',
    position: '坚定反对分裂、维护陕北中央权威，以耐心协调替代内部火并',
    reasons: '深知“天下红军是一家”，公开武力决裂只会令国民党渔翁得利；坚持在高层讲清原则、在基层团结官兵、不在下级扩散中央分歧。',
    realConsequence: '在1936年6—7月甘孜会师与9月甘南风波中起到决定性稳定器作用，和平瓦解“第二中央”并促成10月三大主力大会师。',
  },
];

export const ChapterPage: React.FC<{ slug: string }> = ({ slug }) => {
  const chapter = CHAPTER_MAP[slug];
  const { setRailContext } = useArchiveStore();
  const [maoIdx, setMaoIdx] = useState(3); // 默认选中 1935.01 遵义会议
  const [lrIdx, setLrIdx] = useState(2); // 默认选中 1935.09.10 巴西分离
  const [chishuiIdx, setChishuiIdx] = useState(0);

  useEffect(() => {
    if (!chapter) return;
    setRailContext({
      pageTitle: chapter.title,
      targetType: 'chapter',
      targetId: chapter.id,
      sourceIds: chapter.sourceIds,
      personIds: chapter.keyPersonIds,
      meetingIds: chapter.relatedMeetingIds,
      battleIds: chapter.relatedBattleIds,
      controversyIds: chapter.relatedControversyIds,
    });
  }, [chapter, setRailContext]);

  if (!chapter) {
    return (
      <div className="reader-column">
        <h1>未找到该专题</h1>
        <p>请返回 <Link to="/" className="inline-link">长征全景首页</Link> 选择专题。</p>
      </div>
    );
  }

  const activeMaoStage = MAO_POWER_TIMELINE[maoIdx];
  const activeLr = LEFT_RIGHT_COLUMN_SNAPSHOTS[lrIdx];
  const activeChishui = CHISHUI_BATTLES[chishuiIdx];

  return (
    <article className="reader-column">
      <header className="archival-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="evidence-tag evidence-scholarship">
              专题 {String(chapter.portalNumber).padStart(2, '0')}
            </span>
            {chapter.isCoreTopic && <span className="evidence-tag evidence-disputed">全站核心深度专题</span>}
          </div>
          <BookmarkButton
            id={chapter.id}
            route={`/${chapter.slug}`}
            title={chapter.title}
            category="深度专题"
          />
        </div>
        <h1>{chapter.title}</h1>
        <p className="archival-subtitle">{chapter.subtitle}</p>
        <div className="archival-panel" style={{ marginTop: 16 }}>
          <strong style={{ fontSize: 13.5, color: 'var(--ink-primary)' }}>专题导读与核心问题</strong>
          <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--ink-body)' }}>{chapter.summary}</p>
        </div>
      </header>

      {/* 专题 2 专属可视化：1934年出发前权力结构图 + 军事形势图 */}
      {slug === 'background' && (
        <section style={{ marginBottom: 30 }} aria-label="1934年长征出发前权力结构与军事形势">
          <h2 style={{ marginBottom: 12 }}>1934年10月长征出发前中共中央最高权力结构图</h2>
          <div style={{ display: 'grid', gap: 10, marginBottom: 22 }}>
            {PRE_DEPARTURE_POWER_STRUCTURE_1934.map((node, idx) => (
              <div
                key={node.id}
                className="archival-panel"
                style={{
                  borderLeft: `4px solid ${
                    node.tier === 'highest'
                      ? 'var(--accent-seal)'
                      : node.tier === 'marginalized'
                      ? 'var(--ink-muted)'
                      : 'var(--accent-ink)'
                  }`,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6 }}>
                  <strong style={{ color: 'var(--ink-primary)', fontSize: 15 }}>
                    层级 {idx + 1}｜{node.bodyName}
                  </strong>
                  <span className="evidence-tag evidence-contemporaneous">1934年秋实态</span>
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--accent-ink)', marginTop: 6, fontWeight: 500 }}>
                  主要成员：{node.keyMembers}
                </div>
                <p style={{ fontSize: 14, margin: '6px 0 4px' }}>{node.actualAuthority}</p>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>史料注记：{node.note}</div>
              </div>
            ))}
          </div>

          <h3 style={{ marginBottom: 10 }}>1934年秋—冬撤离中央苏区与湘江军事形势图</h3>
          <InteractiveMap compact highlightDateMax="1934-12" highlightArmies={['first_front', 'twenty_fifth']} />
        </section>
      )}

      {/* 专题 5 专属可视化：毛泽东权力演变交互矩阵 */}
      {slug === 'mao-power' && (
        <section style={{ marginBottom: 32 }} aria-label="毛泽东权力变化交互矩阵">
          <div style={{ marginBottom: 12 }}>
            <h2>毛泽东权力演变交互时间轴（1932—1936）</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4, marginBottom: 0 }}>
              本表严格依据同时期文献与多方回忆，展示党内正式职务、军队正式职务与实际军事决策参与范围，拒绝将复杂政治影响力伪装为精确的“权力百分比”。
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="选择关键日期节点">
            {MAO_POWER_TIMELINE.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={idx === maoIdx}
                className={`chip-btn pressable tabular-nums ${idx === maoIdx ? 'active' : ''}`}
                onClick={() => setMaoIdx(idx)}
              >
                {st.date}
              </button>
            ))}
          </div>

          {activeMaoStage && (
            <div className="archival-panel" style={{ borderTop: '3px solid var(--accent-seal)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                <div>
                  <div className="tabular-nums" style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-seal)' }}>
                    {activeMaoStage.displayDate}
                  </div>
                  <h3 style={{ fontSize: 18, marginTop: 2 }}>{activeMaoStage.stageTitle}</h3>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="evidence-tag evidence-scholarship">{activeMaoStage.decisionScopeLabel}</span>
                  <EvidenceBadge tier={activeMaoStage.evidenceTier} />
                </div>
              </div>

              <div className="archival-table-wrap" style={{ marginBottom: 12 }}>
                <table className="archival-table">
                  <tbody>
                    <tr>
                      <th style={{ width: '24%' }}>党内正式职务</th>
                      <td>{activeMaoStage.partyFormalPost}</td>
                    </tr>
                    <tr>
                      <th>军队正式职务</th>
                      <td>{activeMaoStage.militaryFormalPost}</td>
                    </tr>
                    <tr>
                      <th>实际军事决策参与</th>
                      <td>{activeMaoStage.actualDecisionRole}</td>
                    </tr>
                    <tr>
                      <th>主要合作对象</th>
                      <td>{activeMaoStage.keyAllies.join('、')}</td>
                    </tr>
                    <tr>
                      <th>主要分歧对象</th>
                      <td>{activeMaoStage.keyOpponents.join('、')}</td>
                    </tr>
                    <tr>
                      <th>所依据文献或回忆</th>
                      <td>{activeMaoStage.evidenceBasis}</td>
                    </tr>
                    <tr>
                      <th>尚存争议与辨析</th>
                      <td style={{ color: 'var(--accent-seal)' }}>{activeMaoStage.openControversies}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                <CitationLinks sourceIds={activeMaoStage.sourceIds} />
                {activeMaoStage.relatedMeetingId && (
                  <Link to={`/meetings?id=${activeMaoStage.relatedMeetingId}`} className="pill-link pressable">
                    查阅该节点会议档案 <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 专题 6 专属可视化：四渡赤水逐次渡河交互复盘 */}
      {slug === 'military-command' && activeChishui && (
        <section style={{ marginBottom: 32 }} aria-label="四渡赤水逐次交互复盘">
          <div style={{ marginBottom: 12 }}>
            <h2>四渡赤水逐次渡河交互复盘（1935年1月—3月）</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4, marginBottom: 0 }}>
              逐次检视每次渡河前的真实战略目标、受挫原因、敌我部署与临机调整，破除“一步到位预设剧本”的倒推视角。
            </p>
          </div>

          <div className="filter-bar">
            {CHISHUI_BATTLES.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                className={`chip-btn pressable ${idx === chishuiIdx ? 'active' : ''}`}
                onClick={() => setChishuiIdx(idx)}
              >
                第 {b.chishuiPhase} 渡｜{b.name.split('（')[0]}
              </button>
            ))}
          </div>

          <div className="archival-panel" style={{ borderTop: '3px solid var(--accent-ink)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
              <div>
                <h3 style={{ fontSize: 18 }}>{activeChishui.name}</h3>
                <div className="tabular-nums" style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 2 }}>
                  {activeChishui.dateRange} · {activeChishui.locationHistorical}
                </div>
              </div>
              <EvidenceBadge tier={activeChishui.evidenceTier} />
            </div>

            <div className="archival-callout" style={{ marginTop: 10 }}>
              <div className="archival-callout-title">决策性质辨析（预设 vs 受挫变阵 vs 临机调整）</div>
              <p>{activeChishui.planTypeNote}</p>
            </div>

            <div className="archival-table-wrap" style={{ marginBottom: 12 }}>
              <table className="archival-table">
                <tbody>
                  <tr><th style={{ width: '22%' }}>战前原定目标</th><td>{activeChishui.originalPlan}</td></tr>
                  <tr><th>敌我部署与情报</th><td>{activeChishui.intelligenceAvailable}</td></tr>
                  <tr><th>行动经过</th><td>{activeChishui.executionProcess}</td></tr>
                  <tr><th>结果与代价</th><td>{activeChishui.outcome}（伤亡注记：{activeChishui.casualtiesAndDisputes}）</td></tr>
                  <tr><th>对下一渡的影响</th><td>{activeChishui.impactOnNextStage}</td></tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
              <CitationLinks sourceIds={activeChishui.sourceIds} />
              <Link to={`/battles/${activeChishui.id}`} className="primary-btn pressable">
                打开完整 12 维战役复盘 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 专题 9 专属可视化：一四方面军实力对比 + 左右路军日期切换 + 电报核查 + 多方观点对照 */}
      {slug === 'first-fourth-dispute' && (
        <section style={{ marginBottom: 34 }} aria-label="一四方面军分歧专题图表与电报档案">
          <h2 style={{ marginBottom: 10 }}>1935年6月懋功会师：实力与组织结构对照</h2>
          <div className="archival-table-wrap" style={{ marginBottom: 24 }}>
            <table className="archival-table">
              <thead>
                <tr>
                  <th style={{ width: '20%' }}>对比维度</th>
                  <th style={{ width: '32%' }}>红一方面军（中央红军）</th>
                  <th style={{ width: '32%' }}>红四方面军</th>
                  <th style={{ width: '16%' }}>史料口径注记</th>
                </tr>
              </thead>
              <tbody>
                {JUNE_1935_FORCE_COMPARISON.map((row) => (
                  <tr key={row.dimension}>
                    <th>{row.dimension}</th>
                    <td>{row.firstFrontArmy}</td>
                    <td>{row.fourthFrontArmy}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>{row.sourceNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginBottom: 26 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <GitBranch size={18} strokeWidth={1.6} />
              左右路军编制与态势演进图（按日期切换）
            </h2>
            <div className="filter-bar">
              {LEFT_RIGHT_COLUMN_SNAPSHOTS.map((snap, idx) => (
                <button
                  key={snap.id}
                  type="button"
                  className={`chip-btn pressable ${idx === lrIdx ? 'active' : ''}`}
                  onClick={() => setLrIdx(idx)}
                >
                  {snap.label}
                </button>
              ))}
            </div>

            {activeLr && (
              <div className="archival-panel">
                <p style={{ fontSize: 14.5, marginBottom: 14 }}>{activeLr.context}</p>
                <div className="two-col-compare" style={{ marginBottom: 12 }}>
                  <div style={{ padding: 14, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderTop: '3px solid var(--accent-ink)' }}>
                    <h3 style={{ marginBottom: 6 }}>左路军 / 南下及后期北上系统</h3>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>司令与政委：</strong>{activeLr.leftColumn.commander} / {activeLr.leftColumn.politicalCommissar}</div>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>编成部队：</strong>{activeLr.leftColumn.units.join('；')}</div>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>所在位置：</strong>{activeLr.leftColumn.location}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}><strong>动向：</strong>{activeLr.leftColumn.movement}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)', borderTop: '3px solid var(--accent-seal)' }}>
                    <h3 style={{ marginBottom: 6 }}>右路军 / 中央北上系统</h3>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>指挥与政委：</strong>{activeLr.rightColumn.commander} / {activeLr.rightColumn.politicalCommissar}</div>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>随行中央领导：</strong>{activeLr.rightColumn.centralLeadersPresent.join('、')}</div>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>编成部队：</strong>{activeLr.rightColumn.units.join('；')}</div>
                    <div style={{ fontSize: 13.5, marginBottom: 4 }}><strong>所在位置：</strong>{activeLr.rightColumn.location}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}><strong>动向：</strong>{activeLr.rightColumn.movement}</div>
                  </div>
                </div>
                <CitationLinks sourceIds={activeLr.sourceIds} />
              </div>
            )}
          </div>

          <div style={{ marginBottom: 26 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Radio size={18} strokeWidth={1.6} />
              1935年9月关键往来电报档案核验表（含“密电争议”甄别）
            </h2>
            <div className="archival-table-wrap">
              <table className="archival-table">
                <thead>
                  <tr>
                    <th style={{ width: '14%' }}>日期</th>
                    <th style={{ width: '22%' }}>发报 ⇄ 收报</th>
                    <th style={{ width: '36%' }}>电文主旨与历史意义</th>
                    <th style={{ width: '28%' }}>档案状态核验</th>
                  </tr>
                </thead>
                <tbody>
                  {KEY_TELEGRAMS_1935.map((tel) => (
                    <tr key={tel.id}>
                      <td className="tabular-nums" style={{ fontWeight: 600 }}>{tel.date}</td>
                      <td>
                        <div><strong>发：</strong>{tel.sender}</div>
                        <div style={{ marginTop: 4 }}><strong>收：</strong>{tel.recipient}</div>
                      </td>
                      <td>
                        <div>{tel.summary}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 5 }}>{tel.significance}</div>
                      </td>
                      <td>
                        {tel.archivalStatus === 'extant_published' && (
                          <span className="evidence-tag evidence-contemporaneous">
                            <ShieldCheck size={12} /> 现存公开档案可证
                          </span>
                        )}
                        {tel.archivalStatus === 'partial_or_paraphrased' && (
                          <span className="evidence-tag evidence-memoir">档案摘要与编年转述</span>
                        )}
                        {tel.archivalStatus === 'memoir_only_disputed' && (
                          <span className="evidence-tag evidence-disputed">
                            <FileWarning size={12} /> 仅见事后回忆 · 尚缺原件
                          </span>
                        )}
                        <div style={{ marginTop: 8 }}>
                          <CitationLinks sourceIds={tel.sourceIds} compact />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 style={{ marginBottom: 10 }}>各方立场与后果多维对照</h2>
            <div className="archival-table-wrap">
              <table className="archival-table">
                <thead>
                  <tr>
                    <th style={{ width: '22%' }}>立场群体</th>
                    <th style={{ width: '24%' }}>核心主张</th>
                    <th style={{ width: '27%' }}>当时现实理由与考量</th>
                    <th style={{ width: '27%' }}>历史实践后果</th>
                  </tr>
                </thead>
                <tbody>
                  {MULTIPARTY_VIEWS.map((v) => (
                    <tr key={v.party}>
                      <th>{v.party}</th>
                      <td>{v.position}</td>
                      <td>{v.reasons}</td>
                      <td>{v.realConsequence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 连续正文分节阅读 */}
      {chapter.sections.map((sec) => (
        <section key={sec.id} id={sec.id} style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <h2>{sec.heading}</h2>
            <EvidenceBadge tier={sec.evidenceTier} />
          </div>
          {sec.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          {sec.callout && (
            <div className={`archival-callout tone-${sec.callout.tone}`}>
              <div className="archival-callout-title">{sec.callout.title}</div>
              <p>{sec.callout.content}</p>
            </div>
          )}
          <div style={{ marginTop: 10 }}>
            <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginRight: 6 }}>本节史料依据：</span>
            <CitationLinks sourceIds={sec.sourceIds} />
          </div>
        </section>
      ))}

      <hr className="section-divider" />

      {/* 双向关联：关键人物、时间线事件、关联争议、参考书目与延伸阅读 */}
      <section aria-label="专题关联索引与延伸阅读">
        <h2 style={{ marginBottom: 14 }}>本专题双向关联档案</h2>

        <div style={{ marginBottom: 18 }}>
          <h3 style={{ marginBottom: 8 }}>关键历史人物</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {chapter.keyPersonIds.map((pid) => {
              const p = PERSON_MAP[pid];
              if (!p) return null;
              return (
                <Link key={pid} to={`/people?id=${pid}`} className="pill-link pressable">
                  {p.name}
                </Link>
              );
            })}
          </div>
        </div>

        {chapter.relatedEventIds.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ marginBottom: 8 }}>关联时间线节点</h3>
            <div>
              {chapter.relatedEventIds.map((eid) => {
                const evt = TIMELINE_EVENT_MAP[eid];
                if (!evt) return null;
                return (
                  <div key={eid} className="list-row" style={{ padding: '10px 0' }}>
                    <Link to={`/timeline?id=${eid}`} className="inline-link" style={{ fontWeight: 600 }}>
                      <span className="tabular-nums" style={{ marginRight: 8, color: 'var(--accent-seal)' }}>{evt.displayDate}</span>
                      {evt.title}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {((chapter.relatedMeetingIds && chapter.relatedMeetingIds.length > 0) ||
          (chapter.relatedBattleIds && chapter.relatedBattleIds.length > 0) ||
          (chapter.relatedControversyIds && chapter.relatedControversyIds.length > 0)) && (
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ marginBottom: 8 }}>延伸会议、战役与争议专题</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {(chapter.relatedMeetingIds ?? []).map((mid) => {
                const m = MEETING_MAP[mid];
                return m ? (
                  <Link key={mid} to={`/meetings?id=${mid}`} className="pill-link pressable">
                    会议｜{m.name}
                  </Link>
                ) : null;
              })}
              {(chapter.relatedBattleIds ?? []).map((bid) => {
                const b = BATTLE_MAP[bid];
                return b ? (
                  <Link key={bid} to={`/battles/${bid}`} className="pill-link pressable">
                    战役｜{b.name}
                  </Link>
                ) : null;
              })}
              {(chapter.relatedControversyIds ?? []).map((cid) => {
                const c = CONTROVERSY_MAP[cid];
                return c ? (
                  <Link key={cid} to={`/controversies?id=${cid}`} className="pill-link pressable">
                    争议｜{c.title}
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        )}

        <div className="archival-panel">
          <h3 style={{ marginBottom: 10 }}>参考史料与延伸阅读</h3>
          <ul style={{ margin: '0 0 12px', paddingLeft: 20, fontSize: 14 }}>
            {chapter.sourceIds.map((sid) => {
              const src = SOURCE_MAP[sid];
              if (!src) return null;
              return (
                <li key={sid} style={{ marginBottom: 6 }}>
                  <Link to={`/sources?id=${sid}`} className="inline-link" style={{ fontWeight: 500 }}>
                    {src.title}
                  </Link>
                  <span style={{ color: 'var(--ink-secondary)' }}> — {src.authorOrOrg}（{src.createdDate}）</span>
                </li>
              );
            })}
          </ul>
          <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            <strong>延伸阅读建议：</strong>{chapter.furtherReading.join('；')}
          </div>
        </div>
      </section>
    </article>
  );
};
