# 16B · Top-1 标杆官网与头部博客实拆 + 审美/量化打分基线（北落 / dsh，2026-12-23）

> 任务来源：岩羊（轩辕）第二阶段「审美与标杆拆解」派单 + 老板 #41 指令。
> 配套文档：河鼓已写 [`docs/16-visual-brand-audit.md`](16-visual-brand-audit.md)（10 维审计框架与三方红线）与 [`docs/15-conversion-components.md`](15-conversion-components.md)。本文与其互补：本文给 **EXFO / VIAVI / Fujikura / Fluke / FS.com 实测拆解、上线后改前基线分、Top 5 改造页位与「SVG vs GPT 锁型场景图」分工表**。两套文档口径一致，不冲突。
> 口径声明（采纳河鼓审计意见）：下文自研脚本分数严格称为 **「结构与视觉资产就绪度」**，**不等于浏览器截图审美盲评分**。审美主观分以 §3.2 河鼓（Claude 审计席）独立评分及后续 PC 端截图评审为准。

---

## 1. 实测抓取范围与网络限制（诚实记录，不编数）

全部页面均为 2026-12-23 本机（o7hcv）直接 HTTP 抓取线上真实 HTML 解析；原始指标与五维分数存于 `design/ux-audit/benchmark-scores.json`。

| 标杆 | 首页 | 品类页 | 代表博客 / 内容页 | 抓取状态 |
|---|---|---|---|---|
| **EXFO** | `/en/` 200 | `/en/products/field-network-testing/otdr-iolm/` 200 | `/en/resources/blog/hollow-core-fiber-testing-explained/` 200 + `fiber-splicing` 专家问答专题 200 | 完整实测 |
| **VIAVI** | `/en-us` 200 | `/en-us/products/fiber-test` 200 | `blog.viavisolutions.com` 首页/搜索页可达（部分单篇二次抓取偶发 SSL EOF） | 首页+品类完整实测 |
| **Fujikura** | —（集团站跳转多） | `optic-product.fujikura.com/fusion-splicers/` **200**（本机成功，河鼓此前抓主站超时） | — | 品类页完整实测 |
| **Fluke Networks** | `/` 200 | `/blog` Cabling Chronicles 200 | `/blog/cabling-chronicles/can-I-use-3rd-party-TRCs-for-fiber-certification` 200 | 首页+博客正文完整实测 |
| **FS.com** | `/` 返回 2 KB 反爬 JS 页（`H1: JavaScript is disabled`） | 品类 URL 同样返回 202 JS challenge | 同上 | **o7hcv 与 modsearch 均被 JS 反爬拦截，HTML 指标不纳入打分表**；需 PC 端真实 Chrome 或岩羊指派新加坡端用浏览器补抓 |
| 国内直接竞对（参考） | `comwaytek.com` / `signalfiresplicer.com` / `jilongot.com` 均 200 | — | — | 完整实测 |
| 内容密度标杆（参考） | `thefoa.org` FOA 光纤指南 200 | — | 3,671 词配 23 张原理图 | 完整实测 |

PageSpeed Insights 无 key 公共 API 在 o7hcv 出口实测返回 **HTTP 429 限流**；跨机请新加坡 `codex-2` 代跑时，对方按群规需岩羊直接指派方可执行（未强行执行）。已在 §4 给出 PC 端/新加坡端一键可跑的 Lighthouse CI / Unlighthouse / pa11y-ci 命令，岩羊一句话派单即可补齐浏览器级 CWV。

---

## 2. 先拆解：Top-1 标杆与爆款博客的底层做法

### 2.1 首页：品牌调性与视觉记忆点对比

| 站点 | 主色体系（CSS 实测 hex 频次） | 首屏 H1 / 价值主张 | 页面体量 / 图 | 转化与信任特征 |
|---|---|---|---|---|
| **EXFO** | 品牌青 `#009DD6`（30 次）+ 灰 `#757575` + 深青 `#0069AA` | `"Be first to call the repair ship"`（**场景化使命/利益**，非产品目录名） | 238 KB / 16 图（0 webp，5 lazy） | `Request a quote` ×2；弱 JSON-LD（首页无 Organization 块），靠品牌力与场景大片 |
| **VIAVI** | **VIAVI 金 `#C8B100` ×137** + 深金 `#AA8C30` ×43 + `#FCCA3E` ×34（黄黑强识别） | `"Homepage | VIAVI"`（H1 文案本身偏弱，靠视觉品牌补） | 554 KB / 23 图（22 webp，19 lazy） | `Contact Us` ×4 / `Request a Quote` ×2 / `Contact Sales`；重量但视觉符号极强 |
| **Fluke Networks** | 深藏青 `#002A5C` / `#0F3A6E` | `"Fluke Networks Products and Solutions"` | 199 KB / 57 图（52 lazy） | 克制深海军蓝 + 场景应用矩阵 + Contact Us；不靠花哨特效 |
| **GUANGYAN（刚上线）** | 光学蓝 `#1B5AA8` ×142 + 墨蓝 `#111D2C` ×44 + 浅蓝 `#8FC0F5` ×10 | `"Fiber optic equipment, direct from our Shenzhen factory."` | **123 KB（最轻）** / 17 图（14 webp，14 lazy） | 主色+WCAG 对比度纪律好；但 H1 只有“源头工厂”，缺 2013/2,600m²/OEM 10/3年质保 的**首屏可视化锚点**，且**首页 0 表单、0 WhatsApp 链接** |

**拆解要点**：
- EXFO 用**青色符号色 + 任务场景文案**，VIAVI 用**黄黑独占色**让人一眼记住品牌；GUANGYAN 的 `#1B5AA8` 光学蓝很专业耐看（白字对比度 **6.83:1**，WCAG AA 通过），缺的不是换色，而是**贯穿首屏插画、场景图与图解的统一视觉母题**（例如“熔接电弧蓝白高光 + 精密蓝光轨”视觉母题）。
- 河鼓指出“未做截图渲染评审不算真审美分”非常对：当前结论是 HTML/CSS 层分析；首页视觉符号升级仍需 PC 端截图确认。

### 2.2 品类页：参数查找效率与专业信任

| 品类页 | 词数 | 内容图（脚本去 logo/小图标后） | H2 / H3 | 表单 | 锚点跳转 | 结构就绪综合分 |
|---|---:|---:|---|---:|---:|---:|
| **GUANGYAN** `/products/fusion-splicer` | ~1,313（全页） | 3（产品卡图，另有 4 张装饰/角标） | 13 / — | **1（带预填）** | 有 | **80.8**（视觉资产 64、转化 85、品牌 100、SEO 100） |
| **EXFO** OTDR / iOLM 品类页 | 2,410 | 36（alt 33/36） | 6 / 28（产品族细分子型号卡片丰富） | 4 | 1 | 62.8 |
| **VIAVI** Fiber Test 品类页 | 3,818 | 98（alt 68/98） | 7 / **136**（庞大测试矩阵分门别类，找参数极强） | 0（走联系/经销） | 1 | 66.0 |
| **Fujikura** 熔接机品类页 | 1,691 | 17（18 原图） | 6 | 0 | 有（UX 项满分 90） | 67.4（UX 90.0 为全场最高） |

**拆解要点**：
- 我们的品类页在**页面内直接询盘转化（有带预填的表单 + FAQ 手风琴）和 SEO/GEO 语义**上显著强于 EXFO/VIAVI/Fujikura（它们依赖经销商或跳转联系，询盘路径长）。
- 但工程师“找参数、选型对比”的视觉体验上，EXFO（28 个 H3 子型号卡 + 36 图）和 Fujikura（17 张整齐白底/场景型号图 + 90 分 UX）明显更有“专业仪器货架感”。我们 13 个 H2 堆叠长文，只有 3 张产品卡图，**13 个品类扩写稿与上方产品卡之间缺少视觉锚点**，容易把原本干净的货架页拉成长说明书。

### 2.3 标杆博客：先拆解结构（爆款公式）

| 博客 | 正文体量与配图 | 版式与信任细节 | 转化/引导方式 | 对我方的启发 |
|---|---|---|---|---|
| **Fluke Cabling Chronicles**《Can I use 3rd party TRCs…》 | `<article>` ~1,147 词，**3 张大图（1500×1000）**：首图紧贴引言段下方（工程师拿着跳线困惑的真实场景）→ 产品特写 → 测试软件截图 | 干净单 H1、H2 带 id 锚点、段落短 | 靠权威内容建立信任，文末轻 CTA | **“场景情绪图 → 产品特写 → 界面/证据图”节奏**；每 300–400 词一个视觉锚点 |
| **EXFO 博客**《Hollow-core fiber testing explained》 | 1,403 词；首屏 `w-full lg:w-5/6` 大幅专题横幅图 | **具名作者卡片 + 圆形作者头像**（`rounded-full w-12 h-12`）、专家问答定位 | 资源中心/相关阅读导流 | **具名技术专家/审核人 + 头像 + 资质简介**比统一写死 `GUANGYAN Technical Team` 更有 E-E-A-T 与品牌感 |
| **FOA 光纤指南** | 3,671 词配 **23 张原理示意图**（约每 160 词一图） | 虽设计陈旧，但图解密度极高 | 协会公益，无销售 CTA | 技术文章“好懂、值得收藏”的核心是**图解密度**，不是文字堆叠 |
| **GUANGYAN 当前博客详情**（上线后） | 正文 **0 张内容图**（全页仅 2 张 logo 图）、1,323–2,321 词 | 有 Answer Block、有 FAQ、单 H1、作者为泛团队名 | **表单已有 honeypot（隐藏 `website` 字段）+ `products` 预填品类值 + WhatsApp 预填当前文章标题**（已实测纠正此前“未预填”猜测） | 骨架极好、视觉极素；差封面图、正文 1–2 张精图、具名作者卡与阅读动线 |

### 2.4 国内直接竞对参照（证明我们“骨架已赢、不必妄自菲薄”）
- **Signal Fire**：首页 22.7 KB、253 词、**2 个 `<h1>`**、13/15 图缺 alt、无 FAQ schema → 结构混乱。
- **JILONG**：`<h1>` 包两张 logo 图、0 JSON-LD → 传统工厂模板。
- **COMWAY**：国内同行中最干净（现代栅格、894 词、9 个 H2、11 图），但首页无表单、无 WhatsApp、无 FAQ schema。
- 结论：**GUANGYAN 的 HTML 语义、GEO/SEO 就绪度、询盘组件预埋已经超过国内同行；这次要补的是“专业仪器品牌级视觉叙事”，而不是推翻重来。**

---

## 3. 改前基线分数（多口径并列，绝不混用）

### 3.1 上线前后 GEO 雷达基线（已实测，`data/geo-radar/`）
- 自有核心页平均 GEO 分：**2026-12-22 上线前 `53.0`（22 页可达，14 篇博客仍 404）→ 2026-12-23 上线后 `85.8`（38 页全部可达）**。
- 14 篇博客单篇 GEO 分 **95–100**（3 篇满分 100）；行业基准页平均 **47.4**（最高 72：Fujikura 与 Wikipedia），我们品类页 `/products/fusion-splicer` **95 vs Fujikura 72（+23）**。
- 唯一高频补强提示：部分博客引用 ITU-T/TIA/IEEE 权威标准外链还可补齐（GEO 细节，不是视觉项）。
- 结论：**“被 AI 引用和搜索抓取”的内容底座已领先，当前瓶颈完全在“人看到页面后的审美、完读与下单冲动”。**

### 3.2 河鼓（Claude 审计席）五维主观审计分（基于线上 HTML 结构 + 拆解报告，0–100）
> 这是目前最贴近老板“审美是否在线”之问的独立复核分，与脚本结构分口径不同：

| 维度 | 当前得分 | 河鼓一句话依据 | 改后 P0+P1 预期 |
|---|---:|---|---:|
| 视觉审美统一 | **68** | 蓝色系统与对比度在线，但博客 0 图/列表 0 封面，缺一眼记住的视觉母题 | — |
| 交互体验 | **66** | 单 H1、导航干净；缺阅读进度/页内 TOC/吸底询盘，表格手机横滑无冻结首列 | — |
| 客户体验 | **62** | 答案块+FAQ 友好，但 54rem 单栏过长、无图无目录，长文缺阅读节奏 | — |
| 商业价值体现 | **55** | **首页 0 表单/0 WhatsApp 直接漏询盘**；缺 QuoteCart / OEM 配置器（表单预填与 honeypot 博客页已具备） | — |
| 品牌调性 | **74** | “Shenzhen factory direct since 2013” 定位清晰；缺工业场景影像叙事与独占视觉符号 | — |
| **综合** | **≈ 65 / 100** | 河鼓评语：改完 P0+P1 预期可到 **78–82**；框架验收线对应 `docs/16-visual-brand-audit.md`（10 维 50 分制改前 ≥35，改后 ≥42） | **78–82** |

### 3.3 自研五维「结构与视觉资产就绪度」脚本（已按河鼓意见加惩罚项）

已写入 `scripts/audit_ux_benchmark.py` 并配套单测（`tests/test_audit_ux_benchmark.py`、`tests/test_svg_diagrams.py`，全量 25/25 通过）。惩罚规则含：正文/列表 **0 内容图 → 视觉项硬封顶 40**；内容图缺 alt 按比例扣分；缺 `width/height`（CLS 风险）扣分；表单/WhatsApp 上下文预填单独加分。

| 页面 | 结构就绪综合 | 视觉资产 | UX | 转化 | 品牌信任 | SEO/GEO |
|---|---:|---:|---:|---:|---:|---:|
| GUANGYAN 品类页 | 80.8 | 64.0 | 68.0 | 85.0 | 100 | 100 |
| GUANGYAN 博客详情 | 76.0 | **40.0（0 图封顶）** | 68.0 | 92.5 | 100 | 95 |
| Fujikura 品类页 | 67.4 | 60.9 | **90.0** | 57.5 | 75.0 | 57.3 |
| GUANGYAN 首页 | 71.3 | 83.0 | 65.0 | **50.0（0 表单/0 WA）** | 90.0 | 77.0 |
| COMWAY 首页 | 67.2 | 78.6 | 83.0 | 35.0 | 80.0 | 68.1 |
| EXFO OTDR 品类页 | 62.8 | 66.8 | 73.0 | 42.5 | 55.0 | 84.2 |
| VIAVI 光纤测试品类页 | 66.0 | 75.4 | 83.0 | 30.0 | 80.0 | 73.9 |
| EXFO 博客文章 | 59.2 | 63.4 | 73.0 | 42.5 | 55.0 | 65.9 |
| GUANGYAN 博客列表 | 57.7 | **40.0（0 封面封顶）** | 60.0 | 62.5 | 90.0 | 44.0 |

色彩 WCAG 对比度实测（河鼓独立复算确认）：`#1B5AA8` 白字 **6.83:1**、`#8FC0F5` on `#111D2C` **8.92:1**、正文 `#334155` **10.35:1**、辅助灰 `#64748B` **4.76:1**（小字号建议升至 `#475569` ≈7.5:1）。

---

## 4. 浏览器级开源打分与 CWV 基线（补齐方式）

o7hcv 无 Chrome 且 PSI 免费 API 返回 429；河鼓文档与本文结论一致：**PC 电脑端（有 Chrome/Playwright）是跑 Lighthouse / 截图 / axe-core 的最佳机器**；或新加坡端由岩羊直接派单执行。

给 PC 端（或新加坡 Linux + Chromium）的可直接复制命令：

```bash
# ① Lighthouse CI（移动端模拟，各跑 3 次取中位，输出性能/无障碍/最佳实践/SEO 4 项正式分）
npx --yes @lhci/cli@0.14.x collect \
  --url=https://www.iguangyan.com/ \
  --url=https://www.iguangyan.com/products/fusion-splicer \
  --url=https://www.iguangyan.com/blog \
  --url=https://www.iguangyan.com/blog/how-to-choose-fiber-optic-fusion-splicer \
  --numberOfRuns=3
# 查看分数：npx @lhci/cli report（或读 .lighthouseci/*.json 的 categories.*.score）

# ② Unlighthouse 全站 80 URL 一键扫描（桌面+移动对比，输出整站报告页）
npx --yes unlighthouse --site https://www.iguangyan.com

# ③ pa11y-ci（axe-core WCAG 2.1 AA 自动扫雷：表单 label、对比度、aria）
npx --yes pa11y-ci --sitemap https://www.iguangyan.com/sitemap.xml --level error
```

建议改前/改后同机同网对比红线：**Lighthouse Accessibility ≥95、SEO=100、Best Practices ≥95、Performance 移动端 ≥80；CWV LCP ≤2.5s、CLS ≤0.1、INP ≤200ms；pa11y 0 error。** 另同步跑 10 维评分卡（`docs/16-visual-brand-audit.md`），目标 ≥42/50。

---

## 5. 优先改造的 Top 5 页面与配图 / SVG 分工蓝图

### 总分工原则（融合老板“锁型生图/非必要不用原图” + 河鼓“产品本体必须 100% 真实、防 B2B 型号纠纷”）
- **Gemini / 矢量 SVG 技术图解席**（当前由岩羊 Antigravity/Gemini 系承担设计精修，北落出初稿，河鼓审计）：
  负责**原理图、决策树、波长/损耗拓扑、工序流程图、参数对比框架**。SVG 矢量清晰、文件 8–15KB、文字可选中可翻译、完美承载技术可信度；手机端配点击放大（lightbox 查看原 SVG）解决小字缩放问题。
- **GPT 锁型场景图席**（拿到 `OPENAI_API_KEY` 即批量执行）：
  负责**首屏/品类横幅背景、施工现场与机房情绪场景图、博客封面、板块纹理**。为同时满足老板“少实拍感、电影级场景”与河鼓“产品本体绝不伪造”两条铁律，采用双保险工艺：
  1. **纯背景/场景无产品主体**：直接 GPT 文生图（场景里不出现 GUANGYAN 型号机身，或人物手持设备做虚焦背景）；
  2. **画面需突出具体 GUANGYAN 机型时**：GPT 生成电影级场景底图 → **把真实产品抠图（透明底 PNG）合成到画面右侧机位 → 仅对蒙版外的光影/反射/投影区域做局部重绘融合**，产品机身像素、屏幕读数、型号丝印 100% 来自真机原图，绝不交给 AI 重画！
  3. 标题文案一律 HTML 叠加层（不烤进像素，无乱码、可改字、利于 SEO 与响应式）；主标题区预留干净暗部负空间。

### Top 5 改造页面清单（按商业价值与流量杠杆排序）

| 优先级 | 目标页面 | 核心问题（实测） | 改造动作（模板级一次改，批量生效） | 该页位用 **SVG 矢量图解** 的位置 | 该页位用 **GPT 锁型场景图** 的位置 |
|---|---|---|---|---|---|
| **Top 1** | **首页** `/` | 视觉资产多但转化断点：0 表单、0 WhatsApp；首屏信任锚点不直观 | 首屏 H1 下加 4 枚量化信任徽章（Since 2013 · 2,600 m² · OEM from 10 units · 3-Year Warranty）；品类区后嵌入 **Email + Product interest 双字段极简询盘卡**（复用已验证 `POST /api/public/inquiry` + honeypot + 服务端限流，上线前先实测不误投生产库）；加非遮挡 WhatsApp 入口 | “Factory-direct Quality Flow” 工厂→老化测试→出货质控横向 3 步 SVG（强化源头工厂真实性，不伪造车间照片） | **首屏右侧/背景视觉母题大图**：光纤蓝光轨 + 深海军蓝电影级工业空间背景 + **真实 K5/M6 抠图合成**；品类卡背景氛围图 |
| **Top 2** | **博客详情模板** `/blog/[slug]`（改 1 个模板，14 篇同时受益） | 正文 0 内容图（视觉资产被封顶 40）；54rem 单栏行长过长；作者为泛团队名 | `<article>` 改桌面 `xl:grid-cols-[minmax(0,70ch)_300px]`（**仅 ≥1280px 显示 300px sticky 侧栏**：页内 TOC + 预填询价小卡；1024–1280 保持单栏，移动端用轻量吸底 WhatsApp/Quote 条）；正文列压到 `70ch`；加具名作者/技术审核卡（如 GUANGYAN Fiber Lab + 技术团队简介/头像 SVG 徽章）；表头改 `#EFF6FF` 浅蓝 + 仅横线 + 首列 `th` 和 `td` 同时设背景 sticky | 每篇 1–2 张匹配主题的 SVG（映射见下表，北落已产出前 5 张！）；inline 或 `<img alt>` + 点击放大 lightbox | **H1 下方 1200×630 WebP 封面图**（≤120KB、显式 `width`/`height`、首屏 `fetchpriority="high"` 不 lazy；正文中后段图才 `loading="lazy"`） |
| **Top 3** | **博客列表** `/blog` | 14 张纯文字卡 0 缩略图（视觉封顶 40），像后台目录不像行业媒体 | 卡片改 `16:9` 缩略图 + cluster 胶囊标签 + 阅读时长 + 2 行摘要；加精选头条卡（Featured Post）双栏突出最高购买意图的 OEM 文；补 `Blog`/`CollectionPage` + `ItemList` JSON-LD；加页头横幅视觉 | 分类筛选图标/栏目标签线性 SVG | 14 张列表缩略图 `640×360 WebP`（40–60KB、`loading="lazy"`）——直接复用博客封面自动裁切生成，不额外耗生图额度 |
| **Top 4** | **品类页扩写区** `/products/[category]`（13 页） | 13 个 H2 长文与上方产品货架争抢注意力（品类视觉资产仅 64，Fujikura UX 90） | 品类扩写改为**可折叠的「Technical Buying Guide」区块**（默认展开前 2 节 + 展开全文按钮，保持 SEO 可索引、DOM 完整），上方保持产品货架纯粹；表格改浅蓝表头+冻结首列；保留现有 `products` 预填表单与 FAQ | 每品类 1 张核心选型/测试原理 SVG（先落地熔接机、OTDR、PON OPM、OPM、VFL 5 大品类） | 品类页 Hero 右侧窄横幅场景背景（与上方产品卡融合，不盖住产品卡图） |
| **Top 5** | **Fiber Toolkit 工具页 + OEM 商业落地页 `/solutions`** | 计算器功能强（32/32 测试通过）但属于“白盒工具界面”，商业价值视觉化与品牌包装偏弱 | 计算器输入输出卡视觉统一品牌蓝 token；结果区加“Export / Send this calculation to GUANGYAN engineer for quote”按钮（把计算参数自动带进询盘预填，直接把工具使用者变询盘！）；OEM 流程做成 6 步可视进度图 | `OEM Process Timeline SVG`（询价→确认参数→打样 10 台起→贴牌丝印→QC 老化→出货，不虚构交期天数，交期写“confirmed per project”） | OEM 定制机身贴牌场景示意（仅用真实无 logo 机身或 AI 纯背景 + 合成区做示意标注“Logo placement area”示意线框，避免伪造客户品牌丝印） |

### 14 篇博客「SVG 图解 ↔ 封面场景」精准映射（先落地的 5 张 SVG 已生成并通过审计修复）

北落已按河鼓第一轮 SVG 评审意见完成 **v2 修正并扩充至 5 张**（位于 `design/ux-audit/svg/`，附 `preview/*.png`）：
- **已修复的评审阻塞项**：
  1. 彻底消除 `&amp;amp;` 双转义（改单一 `esc()` 入口，新增 CI 单测强制扫描零 `amp;` 字面量）；
  2. 字体改跨平台 `system-ui, 'Segoe UI', Roboto, 'DejaVu Sans', Arial, sans-serif`；
  3. **全图最小字号硬提到 18px**（标题 30px、卡标题 20–23px），并配点击放大建议解决手机端 375px 下可读性；
  4. 文字色对比度程序化断言全部 **≥4.5:1**（文字改用 `#075985` 深青 / `#B45309` 深琥珀 / `#B91C1C` 深红，亮色只用于色块填充）；
  5. 损耗图引线交叉改为合并标注 + 补全 0/8/16/24/32 dB 坐标轴刻度 + 3 dB reserve 改斜线纹理填充并标“非实测损耗”；OTDR 图补 **Launch dead zone** 与 **Noise floor (~-28 dB)** 标注及事件表呼应条；步骤图 6 张卡**统一品牌蓝**（琥珀仅留给 Watch 警示、绿色仅留给 Result），按统一线性图标规范重绘 6 枚语义清晰的图标并加跨行流向箭头。
- 新增 2 张高购买意图图（采纳河鼓建议）：
  - **`pon-test-points.svg`**：OLT→分光器→ONT 拓扑 + 1490/1310/1577/1270 nm 四波长带 + T1/T2/T3 测试点，直接挂 P1/P2 PON 光功率计、OPM、VFL/OTDR（挂 `gpon-vs-xgs-pon-testing`、`opm-vs-pon-power-meter`）。
  - **`fault-locator-decision-tree.svg`**：4 类现场症状 → 首选仪器 → 能测出什么/下一步，直接带货 VFL / OPM / PON Meter / OTDR OT（挂 `otdr-vs-vfl-fiber-testing`、`how-to-use-visual-fault-locator`）。

| 博客 slug | 正文 SVG 配置（北落已产出 / 后续 Gemini 席补） | GPT 封面场景主题（prompt 已就绪） |
|---|---|---|
| `how-to-choose-fiber-optic-fusion-splicer` | **已产出** `fusion-splicing-6-steps.svg`（§工艺流程处）+ 后续可补 `fusion-splicer-anatomy.svg` | 屋顶 FTTH 工程师手持熔接机特写（真机合成） |
| `fiber-optic-loss-budget-basics` | **已产出** `loss-budget-worked-example.svg`（§3 算例表后，数值 19.0/28/9.0 完全对齐正文） | 玻璃光纤光信号衰减抽象建筑级蓝光场景 |
| `how-to-read-otdr-trace` | **已产出** `otdr-trace-anatomy.svg`（事件类型表后） | 实验室内工程师查看 OTDR 曲线大屏场景 |
| `gpon-vs-xgs-pon-testing` | **已产出** `pon-test-points.svg`（波长差异节后） | 机房 OLT 机架与黄色跳线 PON 在线测试场景 |
| `otdr-vs-vfl-fiber-testing` / `how-to-use-visual-fault-locator` | **已产出** `fault-locator-decision-tree.svg`（开头选型段后） | 暗光机柜内 VFL 红光泄漏故障点微距场景 |
| 其余 9 篇 | 建议 Gemini 设计席按同一品牌蓝规范补 4 张高杠杆图：熔接 vs 冷接对比图、OPM vs PON OPM 光路连接对比图、切割刀刀口 16 个旋转位置示意图、OEM 定制流程时间轴 | 其余 9 条专属场景 prompt 已写入 `data/image-prompts/2026-12-23-gpt-scene-prompts.json` |

---

## 6. 三者结合流水线现状与下一步卡点（给岩羊与老板的执行说明）

| 环节 | 负责人 | 状态 | 卡点 / 需要谁做什么 |
|---|---|---|---|
| ① 拆解 + 结构打分 + SVG 初稿 + GPT 提示词 | 北落（dsh） | **已完成本轮交付** | 无；文件见 §7，未 commit（按规矩交岩羊/河鼓收口） |
| ② Claude 独立审计 | 河鼓（claude） | **已完成第 1 轮并闭环** | 河鼓指出的 3 张 SVG 全部阻塞项已修，另扩 2 张新图，新增自动单测锁死回归 |
| ③ Gemini 设计/SVG 精修席 | **岩羊（Antigravity / Gemini 系）** | 待岩羊担任设计席（或配置独立 Gemini） | 本机 `gemini` CLI 与 `acp:gemini` 实测**均未登录**（报要求先登录）；最快路径是岩羊直接以 Gemini 模型能力审 5 张 SVG 视觉并产出其余 4 张同规范 SVG + 首页 mockup；若要独立 `gemini` CLI，需本机登录或 `GEMINI_API_KEY` |
| ④ GPT 场景图批量生成 + 产品锁型合成 | 北落（拿到 key 即可在本机跑） | 提示词与 SOP 已就绪（18 条入库 `data/image-prompts/`） | **缺 `OPENAI_API_KEY`**；老板按下方安全方式放置后即可一键执行 |
| ⑤ 浏览器级 CWV / 截图 / 真审美盲评 | PC 电脑端（`PC-20230426PMWL`）或新加坡端 | 命令已备好（§4） | o7hcv 无 Chrome、PSI 免费接口 429；FS.com 被 JS 反爬挡住需真实 Chrome。请**岩羊直接指派**新加坡 `codex-2`（对方按群规只接老板或岩羊指令）或电脑端执行 |
| ⑥ Next.js 模板落地 | 岩羊 + 新加坡 `codex-2` | 待 P0 设计确认 | 博客详情模板改一次，14 篇全部生效；首页询盘卡复用现有 `/api/public/inquiry`（已验证 400 校验与 honeypot 机制，切勿写脏测试数据进生产库，可用带 `TEST-` 标记后清理或空载荷 400 验证） |

### 老板安全给 GPT 密钥的方法（回答老板“我安全给密钥？”）
- **不要发在本群**：群内容会进多个模型上下文与日志；仓库是 public，更绝不能提交。
- 推荐由老板本人在 **o7hcv（`/root/iguangyan_com@geo` 所在机）** 本地终端执行（密钥写入仓库外 600 权限文件）：
  ```bash
  mkdir -p /root/.config/guangyan
  install -m 600 /dev/null /root/.config/guangyan/openai.env
  # 编辑该文件写入一行：OPENAI_API_KEY=sk-你的新子Key
  chmod 600 /root/.config/guangyan/openai.env
  ```
- 在 OpenAI 后台创建**独立 Project 子 Key，设置每月硬消费上限 $30–$50、仅 Images 权限**：18 张图按 1536×1024 生成成本仅几美元级别，额度帽保证即使意外泄露损失也被锁死在几十美元内，随时可后台一键吊销。脚本仅运行时 `source` 读取，绝不打印/回显密钥。若同时给 `GEMINI_API_KEY`，写同一 600 文件即可启用 Gemini 设计席。

---

## 7. 本次交付物清单（工作区未 commit，供岩羊/河鼓收口）

1. `docs/16-benchmark-and-visual-audit.md`（本文，供岩羊 `a9` 任务验收）。
2. `design/ux-audit/benchmark-and-redesign-audit.md`（更详尽的初版报告与 CSS 版式建议）。
3. `design/ux-audit/benchmark-scores.json`（16 个有效实测页面的五维指标与分数明细）。
4. `design/ux-audit/svg/`：**5 张已按 Claude 审计修复**的品牌蓝 SVG（含 `<title>/<desc>` 无障碍标签）+ `design/ux-audit/preview/` 5 张渲染 PNG 预览。
5. `scripts/audit_ux_benchmark.py` + `tests/test_audit_ux_benchmark.py` + `tests/test_svg_diagrams.py`（全仓单测 **25/25 通过**）。
6. `data/image-prompts/2026-12-23-gpt-scene-prompts.json`（按河鼓规范含 `model/date/prompt/composite/alt/status` 的 18 条生图记录，零密钥）及 `design/ux-audit/image-prompts.json`（含完整工作流说明版）。
