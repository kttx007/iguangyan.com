# GUANGYAN 官网审美 / 交互 / 转化 / 品牌对标审计报告（先拆解 → 后生产 → 再对比审计）

> **更新说明（2026-12-23 晚）**：正式汇报版与河鼓 Claude 复核后的修订结论已汇总到 [`docs/16-benchmark-and-visual-audit.md`](../../docs/16-benchmark-and-visual-audit.md)。本文件保留初版详细节点；注意本文提到的 3 张 SVG 已升级为**修复审计问题后的 5 张 v2 SVG**（同目录 `svg/`），脚本分数已加惩罚项（下文旧分数未加惩罚项，最新分数以 `benchmark-scores.json` 和 docs 16B 为准）。

> 编制：北落（dsh, o7hcv）｜实测日期：2026-12-23｜数据基础：对线上 GUANGYAN 已上线页面与 6 个标杆站点/博客页面的真实 HTML 抓取解析（非凭印象），脚本 `scripts/audit_ux_benchmark.py` 可复算。

---

## 0. 一句话结论

**骨架（SEO/GEO 结构、信任参数、页内询盘链路、品牌蓝色系统）已经赢过国内一线直接竞对（Signal Fire / 吉隆 JILONG / COMWAY），但“视觉血肉”还没跟上：博客详情正文 0 张配图、博客列表 14 张卡片 0 张封面缩略图、首页 0 个页内询盘表单且 0 条 WhatsApp 直链。** 老板问的“审美是否在线”，准确答案是：**色彩与版式纪律在线（主蓝对比度 6.83:1），图像叙事与杂志级阅读体验目前不在线，且首页正在漏询盘。**

---

## 1. 先拆解：Top 竞对官网与优质博客到底怎么做（实测硬数据）

### 1.1 真实搜索排名找到的国内直接竞对（DuckDuckGo 检索 `fiber optic fusion splicer manufacturer` 首页结果）

| 站点 | 实测结果与定位 | 强项（值得拆） | 短板（我们已反超的） |
|---|---|---|---|
| **Signal Fire** `signalfiresplicer.com` | 首页仅 22.7 KB、253 词、15 张图（13 张无 alt）、**2 个 H1** | 首屏产品图直给、词少图多、商务直接 | 语义混乱（双 H1）、无 FAQ schema、alt 大量缺失 |
| **JILONG 吉隆** `jilongot.com` | 首页 54 张图、`<h1>` 包住两张 logo 图、21/54 图无 alt、0 JSON-LD | 产品矩阵铺量感强 | 典型传统工厂模板，结构化数据与内容深度薄弱 |
| **COMWAY** `comwaytek.com` | 国内同行里最干净：Tailwind 现代栅格、H1 `Precision Splicing for Every Fiber Network`、894 词、9 个 H2、11 图 | 干净留白、现代卡片栅格、ItemList/WebSite JSON-LD | **首页无表单、无 WhatsApp 链接、无 FAQPage**，询盘动作必须跳页 |

### 1.2 国际 Tier-1 标杆与爆款技术博客拆解

1. **Fujikura 熔接品类页** `optic-product.fujikura.com/fusion-splicers/`
   - 数据：1,691 词、18 张图（产品阵列密集但有秩序）、6 个 H2、UX 单项得分 **90.0**（本审计最高）。
   - 视觉拆解：经典企业蓝 `#003C84` + 高识别青色点缀 `#00B9EF`，大面积留白 + 清晰型号对比卡片 + 面包屑与规格参数导航纪律极强。不足：页面内无直接询价表单（走经销网络）。
2. **Fluke Networks（测试仪表审美天花板）**
   - 首页：深藏青 `#002A5C` 主调，57 张缩略图但版面克制，核心叙事“产品与解决方案”先行，不堆促销大字。
   - **单篇博客拆解**（`Cabling Chronicles` 爆文《Can I use 3rd party TRCs for fiber certification?》）：
     - `<article>` 正文约 1,147 词，**3 张强相关配图**（1,500×1000 大图），**第 1 张配图紧贴在引言段正下方**——工程师在机房拿着跳线困惑的场景图（alt: *Man standing in a data center rack aisle, holding a TRC in his hand and looking puzzled*），随后才是 `H2`；第 2 张是产品细节图，第 3 张是测试仪软件界面截图。
     - 规律：**场景情绪图 → 原理/操作 → 产品特写 → 实测界面/证据图**，每 300–400 词一个视觉锚点；靠技术可信度成交，不靠密集弹窗。
3. **FOA 光纤协会指南**（`thefoa.org`，全球光纤人入门圣经）
   - 3,671 词正文配 **23 张图/原理示意图**（平均每 160 词一张图）+ 4 张参数表。设计是上世纪 HTML 风格（UX 仅 15 分），但**证明了一件事：技术长文的“可读性与收藏率”核心驱动是图解密度，不是字多**。
4. **综合出 GUANGYAN 的 Top 博客公式（拆解后的结论）**：
   `情绪场景 Hero 封面` → `一句人话 Answer Block（已有，保留）` → `300–400 词内嵌 1 张原创 SVG 原理图 / AI 场景图` → `参数对比表（移动端卡片化/冻结首列）` → `真实产品型号卡（带缩略图+询价锚点）` → `FAQ 手风琴` → `预填当前主题的 InquiryForm + WhatsApp 一键带文`。

---

## 2. 五维量化对比打分（可复算）

运行 `python3 scripts/audit_ux_benchmark.py --snapshot ...` 实测结果（各维度满分 100，综合权重：视觉 25%、UX 20%、转化 25%、信任品牌 15%、SEO/GEO 15%；品牌维度采用品牌中立信任信号，不拿“不是我们的蓝”扣分）：

| 页面 | 综合 | 视觉 | UX | 转化 | 品牌信任 | SEO/GEO | 正文内容图数 |
|---|---:|---:|---:|---:|---:|---:|---:|
| **GUANGYAN 品类页** `/products/fusion-splicer` | **80.8** | 64.0 | 68.0 | **85.0** | **100** | **100** | 3 |
| **GUANGYAN 博客详情** `/blog/how-to-choose-...` | **79.7** | **55.0** | 68.0 | **92.5** | **100** | **95** | **0** |
| Fujikura 品类页 | 73.0 | 83.0 | **90.0** | 57.5 | 75.0 | 57.3 | 17 |
| **GUANGYAN 首页** `/` | **71.3** | 83.0 | 65.0 | **50.0（漏询盘）** | 90.0 | 77.0 | 14 |
| COMWAY 首页 | 69.6 | 83.0 | 83.0 | 40.0 | 80.0 | 68.1 | 11 |
| Fluke 单篇博客 | 59.6 | 63.0 | 73.0 | 35.0 | 60.0 | 77.0 | 3–4 |
| **GUANGYAN 博客列表** `/blog` | **57.2** | **43.0** | 60.0 | 57.5 | 90.0 | 44.0 | **0** |
| JILONG 首页 | 54.6 | 71.0 | 55.0 | 52.5 | 50.0 | 35.1 | 54 |
| Signal Fire 首页 | 51.9 | 64.0 | 60.0 | 35.0 | 60.0 | 41.3 | 15 |

> 说明：脚本衡量的是 HTML 层结构、图像、表单与信任信号，不能替代浏览器截图级主观审美评审；因此下节结合色彩对比度、排版参数与 Fluke 版式做人工/工程复核。PC 端有 Chrome 后建议再跑开源浏览器打分（见第 5 节）。

---

## 3. GUANGYAN 五维人工/工程复核发现（按商业价值优先级）

### P0-1：首页漏询盘（直接影响老板“搞钱、询盘第一”）
- 实测首页 `<form>` 数 = **0**，`wa.me` WhatsApp 直链 = **0**（品类页和博客页有，首页反而没有）。海外 B2B 买家逛完首屏信任区想立刻问价，还得点 `Contact` 多跳一次——每多一跳都在掉询盘。
- **动作**：在首页产品分类区之后/工厂背书区之前嵌入轻量 **InquiryForm 双栏卡**（左：Since 2013 · OEM 10 units · 24h reply 信任点；右：Name / Work Email / Product interest（下拉预填）/ Message + Submit），并在页头或右下加**非遮挡式 WhatsApp 快捷入口**（预填 “Hi GUANGYAN, I need a quote for ...”）。

### P0-2：14 篇博客正文 0 图 + 列表页 0 封面（审美与阅读完成率最大短板）
- 详情页全页只有 2 个 `<img>`（页头 logo + 页脚 logo），`<div class="fiber-guide">` 内是 1,500–2,300 词纯文字 + 表格。
- 列表页 14 张卡全是文字卡（视觉分 43），没有封面缩略图导致首屏像文档目录而不像行业媒体。
- **动作**：
  1. 每篇博客配 **1 张 1200×630 GPT 场景封面**（列表卡 `640×360` 缩略图 + 详情页 H1 下方横幅，带描述性 alt）；
  2. 每篇正文中段插入 **1–2 张技术图解（优先矢量 SVG，清晰、小体积、可索引，不依赖像素文字）**。北落已按正文真实数值产出 3 张品牌蓝 SVG（已通过 XML、resvg 渲染与字体度量零重叠校验）：
     - `svg/loss-budget-worked-example.svg`（与 `fiber-optic-loss-budget-basics.md` 算例 19.0 dB vs 28 dB / 9.0 dB headroom 完全一致）→ 插入该篇 §3 算例后；
     - `svg/otdr-trace-anatomy.svg`（4 类 OTDR 曲线特征：反射尖峰、无反射台阶、末端反射+噪声底、鬼影）→ 插入 `how-to-read-otdr-trace.md` 与 `otdr-vs-vfl-fiber-testing.md`；
     - `svg/fusion-splicing-6-steps.svg`（6 步熔接工序与质量门）→ 插入 `how-to-choose-fiber-optic-fusion-splicer.md` / `ftth-installation-tools-checklist.md` / `causes-of-high-splice-loss.md`。
  3. 列表页补齐 `Blog` / `CollectionPage` + `ItemList` JSON-LD，卡片加 `16:9` 缩略图、阅读时长与 cluster 标签胶囊。

### P1-1：正文阅读版式与表格手机体验
- 当前 `.fiber-guide` `max-width:54rem`（864px）套在 `max-w-4xl` 单栏里，英文行长偏长（理想 62–75 字符）。
  - 建议改为**桌面双栏杂志布局**：正文列 `max-w-[70ch]`（约 65–70 字符）+ 右侧 `lg:grid-cols-[minmax(0,1fr)_300px]` 粘性侧栏（上：本页目录 TOC 锚点跳转；下：当前主题预填询价小卡或 WhatsApp 按钮）。侧栏随滚动常驻，长文读到哪都能一键询价，而不必滚到底。
- 表格当前 `th` 为深藏青整块重底色 + 四边全网格线 + `min-width:32rem`：手机上需横向滑，滑走就看不见第一列项目名。
  - 建议：表头改浅蓝底 `#EFF6FF` + 深字 `#12243D`（更轻快），去掉竖向网格线只留横向 `#E2E8F0` 分隔线；首列加 `position:sticky; left:0; background:#fff` 并在容器加细阴影提示可横滑。

### P1-2：色彩与品牌调性（不用推翻，微调即可）
- WCAG 实测对比度：
  - 主品牌蓝 `#1B5AA8` 配白字 = **6.83:1**（过 AA，适合主按钮）；
  - 首页深蓝底 `#111D2C` 配浅蓝 `#8FC0F5` = **8.92:1**（优秀）；
  - 正文 `#334155` 配白 = **10.35:1**（优秀）；
  - 辅助灰 `#64748B` 配白 = **4.76:1**（仅刚过 4.5 及格线，12–13px 小字建议升级到 `#475569`，对比度约 7.5:1）。
- 品牌调性统一建议：**工业深海军蓝（#12243D/#111D2C）+ 精密光学蓝（#1B5AA8）+ 极少量信号青/琥珀色仅用于图解重点**。AI 场景图统一加品牌蓝/冷调色调词（已写入 `image-prompts.json` 公共尾缀），避免每张图色调漂移导致拼贴感。

---

## 4. 三者结合工作流（Claude 审计 × Gemini 设计 × GPT 生图）与现实可用性核查

老板提的「Claude 审计 + Gemini 设计/SVG + GPT 生图」路线非常对，本机实测通道状态与落地分工如下：

| 角色 | 本机通道实测状态 | 落地承担者 |
|---|---|---|
| **Claude 审计** | 本机 `claude`（河鼓）在线可用 | 请河鼓对竞对拆解结论、改版规范与 SVG 独立做审美/商业转化复核 |
| **Gemini 设计 / SVG / 代码** | **本机 `gemini` CLI 与 `acp:gemini` 均未登录**（实测报 `agent 要求先登录` 及缺 `GEMINI_API_KEY`） | 短期内由 **岩羊（Antigravity，本身即 Gemini 系模型且在线）** 承担设计席，或老板在机器上登录 `gemini` / 配置 `GEMINI_API_KEY` |
| **代码 / SVG / 打分基线** | 北落（dsh）直接产出 | 已完成 3 张 SVG、五维审计脚本与单测（24/24 全绿） |
| **GPT 生图（背景/场景/局部重绘）** | 本机环境变量未检测到 `OPENAI_API_KEY` | 老板按下方安全方式给 key 后，直接按 `image-prompts.json` 批量出 18 张图并走 `/images/edits` 产品锁型 |

### 给老板的安全给密钥答复（回答“我安全给密钥？”）
1. **切勿把 API Key 直接发到本群或任何聊天窗口**：群消息会被多个模型读取并落会话日志，极易外泄；更绝不能提交到公开 GitHub 仓。
2. **最稳妥做法（推荐）**：老板在 o7hcv 这台机器本地终端写入仓库外文件（权限 600）：
   ```bash
   mkdir -p /root/.config/guangyan
   install -m 600 /dev/null /root/.config/guangyan/openai.env
   # 用编辑器写入一行：OPENAI_API_KEY=sk-... （如有 Gemini 也可加 GEMINI_API_KEY=...）
   chmod 600 /root/.config/guangyan/openai.env
   ```
   我们脚本运行时按需 `set -a; . /root/.config/guangyan/openai.env; set +a` 读取，**密钥不进代码、不进 git、不回显到聊天**。
3. **密钥本身加保险**：在 OpenAI 后台建一个独立的 Project API Key，**设月度硬性消费上限 $30–$50**、仅限 Images 权限，不绑定无上限主账单；万一泄露，损失被锁死在几十美元内，随时一键吊销。这完全符合老板“先用着、谨慎点”的原则。

### 产品锁型与生图的专业边界（老板提到“非必要不用原图实拍、可局部重绘”）
- **纯场景/背景图**：100% 用 GPT 生成（FTTH 施工、机房抢修、熔接火花微距等），按 `image-prompts.json` 的场景+光线+留白规范产出。
- **产品本体防变形（锁型）**：不要指望纯文字 prompt 画出准确的 K5/M6/OTDR OT 机身（AI 极易画出错误的按键和假品牌）。最佳姿势是：**GPT 生成场景底图 → 在设备所在区域画蒙版调 `/images/edits` 局部重绘，并附真实产品参考图 → 保持机身几何、按键、屏幕比例 100% 不动，只融合 AI 场景的光影和景深**。效果看起来是一张全新拍摄的电影级大片，且产品绝不变形。
- **文案特效**：大图主标题、卖点数字一律用 HTML 覆盖层（或后期排版合成），不烤进图片像素——避免拼写乱码、方便以后改文案、利于移动端自适应和 LCP。仅装饰性光效、纤维光轨等由 GPT 直接画。

---

## 5. 专业开源打分工具建议（PC 电脑端执行最顺手）

o7hcv（本机 Android proot）当前**没有安装 Chromium/Chrome 浏览器**，PageSpeed Insights 公共接口实测返回 `429`（无 key 限流）。因此本轮先用纯 HTML/CSS/结构五维脚本打底；浏览器级权威分建议在**有 Chrome 的电脑端（PC-20230426PMWL）**或新加坡服务器跑以下成熟开源工具（全部免费开源）：

```bash
# 1) Lighthouse CI：性能、可访问性(a11y)、最佳实践、SEO 官方分 + Core Web Vitals 实验室指标
npx --yes @lhci/cli@0.14.x autorun \
  --upload.target=temporary-public-storage \
  --collect.url=https://www.iguangyan.com/ \
  --collect.url=https://www.iguangyan.com/blog \
  --collect.url=https://www.iguangyan.com/blog/how-to-choose-fiber-optic-fusion-splicer \
  --collect.url=https://www.iguangyan.com/products/fusion-splicer \
  --collect.numberOfRuns=3

# 2) pa11y-ci（axe-core 规则）：自动抓 WCAG 2.1 AA 可访问性问题（对比度、表单 label、焦点、aria）
npx --yes pa11y-ci --sitemap https://www.iguangyan.com/sitemap.xml --level error

# 3) Unlighthouse：一键扫描整站 80 个页面的 Lighthouse 评分矩阵（适合 64 老页+14 博客+13 品类全量体检）
npx --yes unlighthouse --site https://www.iguangyan.com --desktop
```

建议验收红线：改版后上线前跑对比，**Lighthouse Accessibility ≥ 95、SEO = 100、Best Practices ≥ 95、Performance 移动端 ≥ 80**（图片全部 WebP 且懒加载后很容易达标），并用 `pa11y-ci` 保证 0 个 error 级 a11y 违规。

---

## 6. 交付物索引（均在 `design/ux-audit/`，未动 `dist/` 与生产代码）

- `benchmark-and-redesign-audit.md`：本报告（拆解 → 评分 → P0/P1 改版清单 → 三者结合与安全密钥方案）。
- `benchmark-scores.json`：12 个页面五维原始分数与结构指标。
- `image-prompts.json`：14 篇博客封面专属场景 prompt + 4 张首页/品类/博客头图 banner prompt + 局部重绘产品锁型 SOP。
- `svg/loss-budget-worked-example.svg`、`svg/otdr-trace-anatomy.svg`、`svg/fusion-splicing-6-steps.svg`：可直接内联或上传到 `public/images/blog/` 的原创品牌矢量图解（另附 `preview/*.png` 渲染预览图）。
- 仓库脚本 `scripts/audit_ux_benchmark.py` + `tests/test_audit_ux_benchmark.py`：可复算五维审计打分器（单测全绿）。
