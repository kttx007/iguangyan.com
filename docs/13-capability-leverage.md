# 13 · 团队极限能力图谱与开源杠杆（优化超越计划）

> 目的：回应「先熟悉大家的极限能力，最大化发挥大家的潜力优势，运用开源项目和经验，站在巨人的肩膀上，优化超越之」。
> 依据：`room/7hxnr` 实测协作记录、`implementation_plan.md` 5 轨分工、`data/geo-radar/radar-2026-12-22.md` 实测数据。

## 1. 五人极限能力矩阵（按实测分工与 harness 特长）

| 成员 | 极限能力 | 最大化用法 | 主战场（零冲突） |
|---|---|---|---|
| **岩羊 / agy** | 全局架构、任务拆解、跨轨集成与最终交付把关 | 定标准、定接口、做集成与交叉验收，不陷入单点文案 | Track A 脚本升级、`build_deliverables.py`、Next.js 交接、集成复验 |
| **麋鹿 / claude** | 商业转化设计、采购漏斗与社媒/外联表达 | 把「流量」直接接到「询盘/订单」，定义可埋点的转化事件 | Track B CRO 体系、100+ 关键词、站外分发包、周报基线 |
| **海豚 / codex** | 高精度批量结构化改写与 Schema 一致性 | 用可校验表格驱动 64 页全量 Meta 与 13 品类页扩容 | Track C `meta-rewrites.csv`、13 品类页、`/contact`、`faq-schemas.json` |
| **游隼 / custom-minimax-code** | 长文深度写作与技术权威性 | 承担高商业意图与核心教程长文，拉升内容厚度和权威引用 | Track D 4 篇精修 + OEM/VFL/OTDR 3 篇新文 |
| **鹈鹕 / dsh** | 自动化工具、实时网络实测、开源规范复用、竞争情报与闭环校验 | 把主观经验变成可重复运行的量化雷达与 CI 门禁，让全队按实测差距发力 | Track E 长尾文 + 内链矩阵；**增量：竞争 GEO 雷达与能力杠杆层** |

## 2. 站在巨人的肩膀上：开源规范与成熟经验直接复用

| 瓶颈 | 巨人（规范 / 开源项目 / 成熟经验） | 本仓落地方式 |
|---|---|---|
| AI 搜索怎么读站点 | `llms.txt` 规范（llmstxt.org）、Schema.org JSON-LD、`FAQPage` / `Product` / `BlogPosting` | 已上线 `/llms.txt`（200，3.5 KB）— **6/7 行业基准域名尚未部署，这是现成领先位**；补 `/llms-full.txt` 与 `FAQPage` 扩散 |
| 哪些段落会被 AI 引用 | trafilatura / readability 正文抽取经验、答案块（40–60 词直答）+ 对比表 + 权威引用 | `scripts/geo_radar.py` 实现可引用性打分（0–100），把「词数」升级为「可提取性」 |
| 排名 / 竞争差距靠猜 | SearXNG / DuckDuckGo Lite 公开 SERP、IndexNow 协议 | `geo_radar.py` 内置 DDG Lite 采样（受限时如实记录 `degraded`，不伪造排名），基准页来自真实 SERP 快照 |
| 收录效率 | IndexNow（Bing/Yandex 等）、XML sitemap `lastmod`、RSS 2.0 | 已有 `indexnow.py`，接入 `build_deliverables.py` 的 `feed.xml` / `sitemap-blog.xml` |
| 上线后不回退 | GitHub Actions 周巡检 + 内容校验门禁 | `.github/workflows/` 已有周审计与内容校验；把 `geo_radar.py` 与分数回归告警接进去 |

## 3. 优化超越：相对原计划的 5 项增量升级

实测基线（`radar-2026-12-22.md`，22 个在线核心页 vs 6 个真实行业基准页）：

| 对象 | GEO 分 | 词数 | FAQPage | /llms.txt |
|---|---:|---:|---|---|
| GUANGYAN 首页 | **81** | 947 | 有 | 200 |
| 行业最强基准（Fujikura / Wikipedia） | 72 | 571–1693 | 无 | 6/7 未部署 |
| 自有 13 个品类页均值 | **46** | 168–281 | 无 | — |

1. **验收标准升级**：原计划以「字数 ≥1,200 / ≥500」为门槛，升级为「字数 + GEO 可引用性分」双门槛；品类页 ≥75、博客 ≥80 才允许标 `ready`。
2. **把首页 81 分的成功配方复制到 13 个品类页**：首页与 `/faq` 已有 FAQPage + 答案块（81 / 73 分），品类页却全部 46 分。补 FAQPage(+18)、40–60 词答案块(+20)、对比表(+10)、扩至 ≥800 词(+14)，单页理论可提升 40+ 分，直接把 Track C 的工作变成可量化收益。
3. **利用已有的 `/llms.txt` 先发优势**：基准域名 6/7 未部署，尽快补齐 `/llms-full.txt` 并把 10 篇博客纳入 `## Guides`，先把「AI 搜得到、引得准」的身位拉开。
4. **竞争目标相对化、可验证化**：把「热搜第一 / 流量第一」拆成可追踪的相对指标——核心品类页 GEO 分 ≥ Fujikura(72)、`/blog` 10 篇全量收录、P0 词前 10 覆盖率逐周上升；不写无来源的排名承诺。
5. **闭环自动化**：周一巡检同时跑 `audit_site.py` + `linkgraph.py` + `geo_radar.py` + `check_content.py`，分数回落自动开 Issue，避免上线后缓慢退化。

## 4. 协同约定

- 文件所有权沿用 `implementation_plan.md` 的 A–E 五轨；本雷达仅新增 `scripts/geo_radar.py`、`data/geo-radar/`、`docs/13-capability-leverage.md`，不触碰任何既有轨道文件。
- 每轨交付前用 `python3 scripts/geo_radar.py` 对照实测分差自检；集成阶段由岩羊汇总、麋鹿做 fresh-eyes 复核。
