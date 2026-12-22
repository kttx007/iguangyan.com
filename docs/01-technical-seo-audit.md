# 01 · 技术 SEO 审计与修复清单

审计工具：`scripts/audit_site.py`；最近快照：`data/site-crawl/audit-2026-12-22.{json,md}`（64 个 sitemap URL，抓取时间 2026-12-22T17:03Z）。

## 1. 基线总览

| 项目 | 实测 | 状态 |
|---|---|---|
| sitemap URL 数 | 64 | — |
| HTTP 200 | 64/64 | ✅ |
| 断链 | 0 | ✅ |
| canonical | 64/64 且与 URL 一致 | ✅ |
| 唯一 H1 | 64/64 | ✅ |
| 重复 title/description | 0 / 0 | ✅ |
| JSON-LD | 64/64 | ✅ |
| Product Schema | 58 | ✅（产品页） |
| BreadcrumbList | 59 | ✅ |
| FAQPage | 2（/、/faq） | ⚠️ 可扩展 |
| 图片缺 alt | 0 | ✅ |
| 内链目标 | 64 | ✅ 无孤岛 |
| 断链 | 0 | ✅ |
| description ≤160 | 1/64（均长 284） | ❌ 63 页超长 |
| title ≤60 | 57/64 | ⚠️ 7 页超长 |
| 正文 ≥300 词 | 16/64（均长 297.6） | ❌ 48 页偏薄 |
| hreflang | 0/64 | ➖ 单语言可暂缓 |
| robots.txt | 200，AI bot 放行 | ✅ |
| llms.txt | 200（3,521 B） | ✅ |
| llms-full.txt | 404 | ⚠️ |
| /blog | 404 | ❌ |
| /feed.xml | 404 | ⚠️ |
| sitemap 图片标记 | 有 `<image:image>`（31 行） | ✅ |

站点技术栈：Next.js（`x-powered-by: Next.js`）、nginx 1.24、HSTS、CSP Report-Only、X-Content-Type-Options 等安全头齐全；首页平均响应约 1.5s（从本机跨网抓取，非 CrUX 真实用户数据）。

## 2. 问题清单与修复方案

### P0-1 博客内容阵地缺失（/blog 404）
**影响**：无法承载比较/教程/问题类长尾关键词，也无法产出可被 AI 引用的文章；错失 top-of-funnel 流量。
**修复**：
1. 新增路由：`/blog`（列表页，分页）与 `/blog/[slug]`（文章页）。
2. 列表页：每篇显示 title、description、date、reading time；`ItemList` Schema；内链到 5 个品类页。
3. 文章页：`Article` / `BlogPosting` + `BreadcrumbList` +（有 FAQ 时）`FAQPage` Schema；显示 author、datePublished、dateModified；图片 alt；相关文章。
4. 生成 `/feed.xml`（RSS 2.0）；把文章 URL 加入 sitemap（含 lastmod）并更新 `llms.txt`。
5. 首批内容：`content/blog/` 下 4 篇草稿，见 `docs/04-content-plan.md`。

### P0-2 48/64 页面正文 < 300 词（均长 297.6）
**影响**：产品页与品类页可排名文本不足，AI 引擎难以抽取规格之外的解释性内容。
**修复模板**（不堆砌关键词，每页新增 250–600 词）：
- 100–150 词：这个品类/型号解决什么问题、适合谁、关键差异
- 规格解读：3–5 个关键参数「是什么/为什么重要」（如 6-motor core alignment、splice time 6s、electrode life）
- 选型建议：2–4 个场景 + 内链到对应型号
- 3–5 条真实 FAQ（来自 /faq 与销售问答，不编造）
- 2–4 条内链到博客指南与相邻品类

**优先页**：所有 13 个品类页（当前 168–250 词）+ OTDR、cleaver、fiber identifier、transceiver、network tester、rangefinder telescope 及 P1 型号页。

### P0-3 度量数据未接入
**影响**：无法判断收录/排名/转化变化。
**修复**：接入 GSC（域名资源）、Bing Webmaster Tools、GA4，按 `docs/07-indexing.md` 与 `docs/08-analytics.md` 执行。

### P1-1 description 过长（63/64，均长 284）
**修复**：统一压缩到 **140–155 字符**，保留核心词 + 卖点 + 行动词；模板：
`[品类/型号] — [1 个关键规格]，[1 个关键卖点]。[认证/工厂/交期信任点]。Request a quote.`
批量改写顺序：首页 → 13 品类 → 45 产品页。改写后跑审计确认。

### P1-2 title 过长（7 页，>60 字符）
| URL | 当前 title（长度） | 建议（≤60） |
|---|---|---|
| `/` | GUANGYAN \| Fiber Optic Fusion Splicers, OTDR & Test Equipment Manufacturer (78) | GUANGYAN — Fiber Optic Splicers, OTDR & Test Equipment (58) |
| `/products` | Products — Fiber Optic Fusion Splicers, OTDR, OPM, VFL & Test Instruments \| GUANGYAN (88) | Fiber Optic Test Equipment & Splicers \| GUANGYAN (48) |
| `/solutions` | Solutions — FTTH, Backbone, Field Testing & OEM \| GUANGYAN (62) | FTTH, Backbone & Field Test Solutions \| GUANGYAN (49) |
| `/faq` | FAQ — Ordering, MOQ, OEM, Certifications & Warranty \| GUANGYAN (66) | FAQ: MOQ, OEM, Certifications & Warranty \| GUANGYAN (53) |
| `/about` | About — Shenzhen Fiber Optic Equipment Manufacturer Since 2013 \| GUANGYAN (73) | About: Fiber Optic Equipment Manufacturer Since 2013 (55) |
| `/products/fusion-splicer/k6-k6a-...` | ... (61) | K6/K6A Fusion Splicer Specs & Price \| GUANGYAN (49) |
| `/products/fusion-splicer/m6-m6a-...` | ... (61) | M6/M6A Fusion Splicer Specs & Price \| GUANGYAN (49) |

### P1-3 FAQPage Schema 仅 2 页
**修复**：为核心品类页与 Top 型号页补 3–5 条 **页面可见的真实 FAQ**，并同步 FAQPage JSON-LD（内容需与页面一致，不写页面没有的问答）。优先级：fusion-splicer、otdr、opm、vfl、multimeter、pon-opm 品类页 + K5、M5、K3S 详情页。

### P1-4 内链不足（产品页入链 1–2）
详见 `docs/05-internal-links.md`。要点：
- 品类页增加「Related models / Compare」模块与文字内链
- 产品页增加「相关指南」指向博客
- 博客文章稳定链接到 1 个品类页 + 2–3 个型号页
- 全站 footer 增加「Guides」入口（博客上线后）

### P1-5 llms-full.txt 404
**修复**：用构建脚本从 sitemap + 页面摘要生成 `llms-full.txt`（完整可引用内容版），与 `llms.txt` 同步发布；在 `llms.txt` 顶部加入 `> Full content: https://www.iguangyan.com/llms-full.txt`。

### P2-1 hreflang / 多语言
当前只有英文（64/64 无 hreflang）。单语言站点无需 hreflang；计划第二语言（建议西语或阿语，依据 GSC 国家分布决定）时再增加：
- `/es/...`、`/ar/...` 独立 URL + 语言切换 + 互相 hreflang + x-default
- 各语言独立 sitemap 与 llms.txt
- 先看 GSC 国家/语言数据再决定，不盲目上多语言。

### P2-2 sitemap lastmod 全站同一天（2026-08-17）
**修复**：内容更新时自动更新该页 lastmod；博客文章 lastmod = dateModified；避免每次全量刷成同一天。

### P2-3 Core Web Vitals / 性能
本次审计为跨网 TTFB（约 1.5s），不能替代 CrUX。上线博客后接入：
- `PageSpeed Insights` / CrUX（移动端 LCP、INP、CLS）
- 图片统一 WebP + 明确宽高（现 Next Image 已处理）→ 关注 LCP 图片
- 若 LCP > 2.5s，优先优化首屏 hero 图与 JS。

### P2-4 RSS / 结构化补充
- `/feed.xml`：最新 20 篇博客
- `WebSite` + `SearchAction`（站点搜索上线后）
- 产品页 `Product` 增加 `sku`、`image`、`offers`（若无公开价格用 `availability` + `url`，不写虚价）、`manufacturer`
- `Organization.sameAs` 加入 LinkedIn、YouTube、Wikidata（账号确认真实存在后）
- 不使用虚假 `aggregateRating` / 评论。

## 3. 修复优先级汇总

| 优先级 | 项目 | 预估工作量 | 验收标准 |
|---|---|---|---|
| P0 | /blog 上线（列表+文章+RSS+sitemap） | 3–5 天 | /blog 200，≥4 篇文章有 Article schema 且被收录 |
| P0 | 48 个薄页面扩容 | 2–3 周（分批） | 审计中 `<300 词` ≤10 |
| P0 | GSC/Bing/GA4 接入 | 0.5 天（需权限） | 数据看板可用 |
| P1 | 63 条 description 重写 | 1–2 天 | 审计 `description 过长` ≤5 |
| P1 | 7 条 title 缩短 | 0.5 天 | 审计 `title 过长` = 0 |
| P1 | FAQ schema 扩展 | 2–3 天 | 核心品类页 + Top 5 型号有 FAQPage |
| P1 | 内链模块 | 1–2 天 | 产品页平均入链 ≥5 |
| P1 | llms-full.txt | 0.5 天 | 200 且覆盖全部产品/文章 |
| P2 | hreflang（按需） | 3–5 天 | 依语言决策 |
| P2 | CWV / 性能优化 | 按测量结果 | LCP ≤2.5s（移动 CrUX） |

## 4. 复测命令

```bash
python3 scripts/audit_site.py --resolve 47.82.146.173   # 本机
python3 scripts/audit_site.py                           # CI / 普通网络
python3 scripts/linkgraph.py
```

复测后把新报告提交，并在 `CHANGELOG.md` 记录变更。
