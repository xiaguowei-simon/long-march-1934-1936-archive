# DESIGN.md — 长征｜1934—1936 历史研究馆

## 1. 美学定位（Aesthetic Direction）

选定方向：**Paper & Ink Editorial（温润纸感历史档案馆 × 现代知识库）**。

克制、沉静、耐读的历史文献馆藏气质：避免红金宣传海报风、避免高饱和度渐变与霓虹光斑、避免默认 Tailwind 灰底白卡片堆砌。以档案纸张的温和底色、深墨蓝的结构主调与极克制的暗红朱印点缀，建立长时间深度阅读的视觉舒适感与史料可信度。

---

## 2. 色彩系统（Color Tokens）

严格控制彩色像素占比 ≤ 6%，单栏视图内主强调色克制使用。

### 浅色模式 · 宣纸档卷（Light / Archival Paper）
- `--bg-canvas`: `#F5F1E8`（宣纸米白底，减少长文阅读眩光）
- `--bg-surface`: `#FCFBF7`（主阅览纸面）
- `--bg-elevated`: `#ECE7DB`（次级索引条、引用底色、交互控件底）
- `--ink-primary`: `#132336`（深墨蓝，标题与核心结构文字）
- `--ink-body`: `#222B35`（正文深炭墨，确保 AAA 对比度）
- `--ink-secondary`: `#59636E`（注释、时间、来源元信息）
- `--ink-muted`: `#7A828B`（辅助分隔提示）
- `--accent-ink`: `#1B3654`（深墨蓝主操作色：导航激活、实体互链、关键交互）
- `--accent-seal`: `#8C2826`（暗红朱印点缀：关键战役节点、争议提示、核心史料徽记）
- `--accent-olive`: `#3E5A4B`（低饱和苔绿：同时期档案已核实标记）
- `--accent-ochre`: `#8A6128`（低饱和赭黄：回忆录 / 学者解释 / 待核实提醒）
- `--border-hairline`: `rgba(19, 35, 54, 0.11)`（0.5px–1px 档案发丝线）
- `--border-strong`: `rgba(19, 35, 54, 0.22)`

### 深色模式 · 夜间阅览室（Dark / Archival Obsidian）
- `--bg-canvas`: `#111316`（纯中性深墨石板，零蓝偏与零霓虹）
- `--bg-surface`: `#171A1F`（阅读主纸面）
- `--bg-elevated`: `#20242B`（次级面板与交互控件）
- `--ink-primary`: `#EDE8DE`（暖宣纸白）
- `--ink-body`: `#D2CDC3`
- `--ink-secondary`: `#929AA4`
- `--ink-muted`: `#6E7782`
- `--accent-ink`: `#84ACD2`（柔和墨灰蓝）
- `--accent-seal`: `#CF6762`（克制暗朱砂）
- `--accent-olive`: `#76A38A`
- `--accent-ochre`: `#CCA062`
- `--border-hairline`: `rgba(237, 232, 222, 0.10)`
- `--border-strong`: `rgba(237, 232, 222, 0.20)`

---

## 3. 排版规范（Typography）

- **标题字体（Serif）**：`"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", Georgia, serif`
  - 页面大标题：`clamp(1.75rem, 2.5vw, 2.25rem)`，字重 `700`，行高 `1.2`，字距 `-0.02em`，`text-wrap: balance`
  - 节标题：`1.25rem–1.4rem`，字重 `600`，行高 `1.32`
- **正文字体（Sans-serif）**：`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - 默认正文：`16px`（支持用户 4 档调整：`15px / 16px / 17.5px / 19px`），行高 `1.78`
  - 栏宽支持 3 档调整：`narrow (60ch)` / `standard (72ch)` / `wide (86ch)`
- **等宽数字**：所有日期、兵力数字、伤亡统计、引用编号强制 `font-variant-numeric: tabular-nums`。
- **禁用项**：禁止大写宽字距 Mono 眉标（Tracked Uppercase Eyebrows）；所有辅助标签采用自然中文/正常大小写。

---

## 4. 空间布局与响应式结构

- **桌面端三栏档案馆布局（≥ 1180px）**：
  - 左侧固定目录与 16 专题索引栏（`256px`）
  - 中央正文阅读与专题交互主区（自适应，依据栏宽设置居中）
  - 右侧上下文史料与双向关联栏（`304px`，显示当前页面关联的原始文献、人物、会议、战役与个人笔记快捷入口）
- **平板端双栏（768px–1179px）**：左侧可折叠目录 + 主内容区，相关史料转为页底折叠面板。
- **移动端单栏（< 768px，390×844 基准）**：
  - 顶部安全区自适应导航条（带目录抽屉触发、搜索、阅读设置、暗色切换）
  - 底部悬浮毛玻璃胶囊 Dock（4 项核心入口：总览 / 地图 / 脉络 / 史料，严格遵守仅功能浮层使用 `backdrop-filter`）
  - 适配 `viewport-fit=cover` 与 `env(safe-area-inset-top/bottom)`，所有触控热区 ≥ `44×44px`。

---

## 5. Signature Element（首屏专属辨识元素）

首页顶部构建 **「1934—1936 战略行军年代轴与实时缩略路线图」**：
- 将 1934.10—1936.10 划分为 6 个关键历史阶段（撤离苏区与湘江 / 遵义转折与四渡赤水 / 金沙大渡与雪山会师 / 左右路军与北上南下之争 / 红二方面军转战与协调 / 陕北落脚与三大主力会师）。
- 选中任一阶段，右侧内嵌矢量路线图同步高亮对应战区与行军线路，并直接给出阶段核心史实、权力格局变化与直达入口。

---

## 6. 物理动效与原生质感（Motion & Mobile Native Craft）

- 缓动曲线：`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`、`--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`。
- 所有交互按钮提供 `:active { transform: scale(0.97) }` 即时按压反馈。
- 所有 `:hover` 规则严格包裹在 `@media (hover: hover) and (pointer: fine)` 中，避免手机端粘滞悬停。
- 图标系统统一采用 `lucide-react` 1.5px 线宽矢量图标，禁止使用 Emoji 充当 UI 图标。
- 禁止卡片套卡片：信息层级通过留白、字重、底色微差与 `0.5px–1px` 档案发丝线表达。
- 支持 `prefers-reduced-motion: reduce` 完整降级。
