# iguangyan.com — GUANGYAN 官网 SEO / GEO 运营仓库

> 维护 **GUANGYAN（光衍）官网 <https://www.iguangyan.com>** 的 SEO、GEO（Generative Engine Optimization / AI 搜索排名）、内容、内链外链、收录与数据分析。
>
> 运营主体：Shenzhen Kaiteng Communication Co., Ltd.（深圳开腾通信），品牌 GUANGYAN，2013 年成立于深圳。
>
> 说明：请求中提到的 `iguangyuan.com` 当前无 DNS 记录（NXDOMAIN），可解析并正在运行的品牌官网为 **iguangyan.com**，本仓库按该域名建立与维护。

## 当前基线（2026-12-22 全站审计）

数据来源：`data/site-crawl/audit-2026-12-22.json`（`python3 scripts/audit_site.py` 实测，64 个 sitemap URL）。

| 指标 | 实测值 | 判断 |
|---|---|---|
| sitemap 页面数 | 64 | 首页 1 + 品类页 13 + 产品页 45 + solutions/faq/about/contact/products 5 |
| HTTP 200 页面 | 64/64 | 无死链、无 404 |
| 断链（内链） | 0 | 正常 |
| JSON-LD 覆盖 | 64/64 | Organization/Product/BreadcrumbList 已上线 |
| 每页 H1 数 | 全部 = 1 | 正常 |
| 重复 title / description | 0 / 0 | 正常 |
| 图片缺失 alt | 0 | 正常 |
| title > 60 字符 | 7 页 | P1 待优化 |
| description > 160 字符 | 63 页（均长 284） | P1 待压缩 |
| 正文 < 300 词 | 48 页（均长 297.6） | **P0 内容偏薄** |
| FAQPage Schema | 仅 2 页（/、/faq） | P1 待扩展 |
| hreflang | 0/64（仅英文） | 现状可接受，多语言阶段再上 |
| robots.txt AI 爬虫放行 | GPTBot/OAI-SearchBot/ClaudeBot/PerplexityBot/Google-Extended 等已放行 | 良好 |
| llms.txt | 200（3.5 KB） | 已上线，待纳入博客内容 |
| llms-full.txt | 404 | P1 待补齐 |
| /blog | 404 | **P0 内容阵地缺失** |
| /feed.xml | 404 | P2 待补 RSS |
| 产品详情页入链 | 1–2 条（仅来自品类页） | P1 内链不足 |

结论：技术底座（URL、canonical、schema、robots、sitemap、llms.txt）已经比较扎实；最大缺口是 **内容厚度（48/64 页偏薄）、没有博客内容集群、产品页内链与 FAQ 结构化不足**，以及没有接入/沉淀收录与流量数据。

## 90 天目标（可量化）

1. **收录**：Google / Bing 已收录页 ≥ 90%，新博客 12 篇 100% 收录（GSC + Bing Webmaster + IndexNow）。
2. **内容**：上线 `/blog`，发布 12 篇集群文章（每篇 ≥ 1200 词），48 个薄页面补到 ≥ 500 词。
3. **关键词**：建立 100+ 关键词地图；非品牌词进入前 30 的数量每月 +20%；进入前 10 的 ≥ 10 个。
4. **GEO**：AI 引用监测基线（20 条 prompt × 4 个引擎）；产品页/文章被 ChatGPT、Perplexity、AI Overviews 引用的比例从基线提升到 ≥ 30%。
5. **外链**：新增 10–15 个可验证的行业/目录/媒体外链，得到 ≥ 5 个 referring domains。
6. **数据**：GA4 + GSC + Bing + 周报机制上线，所有汇报数字可追溯。

## 仓库结构

```
.
├── README.md                     # 本文件：总览、基线、工作流
├── CHANGELOG.md                  # 站点发布 + 仓库变更日志
├── docs/
│   ├── 00-strategy.md            # 增长战略、受众、优先级模型
│   ├── 01-technical-seo-audit.md # 技术 SEO 基线与修复清单
│   ├── 02-geo-playbook.md        # GEO / AI 搜索优化手册
│   ├── 03-keyword-map.md         # 关键词地图（集群 → URL）
│   ├── 04-content-plan.md        # 内容集群与 12 周内容日历
│   ├── 05-internal-links.md      # 内链现状与建设方案
│   ├── 06-link-building.md       # 外链建设渠道与话术
│   ├── 07-indexing.md            # 搜索引擎收录 SOP（GSC/Bing/IndexNow）
│   ├── 08-analytics.md           # 数据统计、KPI 定义、周报模板
│   ├── 09-roadmap-90d.md         # 90 天逐周路线
│   └── 10-site-facts.md          # 站点事实库（实体一致性唯一来源）
├── data/
│   ├── site-crawl/               # 审计 JSON + Markdown 报告（每周自动更新）
│   ├── keywords.csv              # 关键词库
│   ├── content-calendar.csv      # 12 周内容日历
│   ├── link-prospects.csv        # 外链目标清单
│   └── geo-prompts.csv           # AI 搜索可见度监测 prompt 集
├── content/
│   ├── blog/                     # 博客文章（Markdown，可直接交付建站）
│   └── templates/                # 文章模板 + JSON-LD 模板
├── scripts/
│   ├── audit_site.py             # 全站抓取审计（仅标准库 + curl）
│   ├── linkgraph.py              # 内链入度 / 孤岛页分析
│   ├── check_content.py          # 文章 frontmatter / 字数 / 内链校验
│   ├── indexnow.py               # IndexNow 批量提交
│   └── weekly_report.py          # 周报骨架生成
└── .github/
    ├── workflows/                # 每周 SEO 审计 + 内容校验
    └── ISSUE_TEMPLATE/           # SEO 任务 / 内容需求 / 关键词机会
```

## 每周维护流程（周一 30 分钟）

1. **跑审计**：`python3 scripts/audit_site.py`（Workflow 也会每周一 02:00 UTC 自动跑），看 `data/site-crawl/audit-<date>.md`。
2. **处理问题**：把新增 P0/P1 问题录入 Issue（用 `.github/ISSUE_TEMPLATE/seo-task.yml`），排进本周。
3. **内容**：从 `data/content-calendar.csv` 取本周文章，按 `docs/04-content-plan.md` 规范写作，放 `content/blog/`，本地跑 `python3 scripts/check_content.py`。
4. **发布/提交**：文章与页面更新上线后，更新 sitemap `lastmod`、`llms.txt`，用 `scripts/indexnow.py` 提交新 URL，在 GSC/Bing 请求收录。
5. **外链**：`data/link-prospects.csv` 每周推进 3 个目标（联系/提交）。
6. **数据**：每周一记录 GSC/GA4 数据，按 `docs/08-analytics.md` 模板出周报；每月跑一次 AI 可见度监测（`data/geo-prompts.csv`）。
7. **记录**：所有站点改动写入 `CHANGELOG.md`。

## 快速开始

```bash
# 1. 全站审计（普通网络环境）
python3 scripts/audit_site.py

# 本机 DNS 被代理接管（fake-ip）时强制解析到源站 IP
python3 scripts/audit_site.py --resolve 47.82.146.173

# 2. 内链图谱
python3 scripts/linkgraph.py

# 3. 文章校验
python3 scripts/check_content.py

# 4. IndexNow 提交（需先在站点根目录放置 key 文件）
INDEXNOW_KEY=<key> python3 scripts/indexnow.py --dry-run
INDEXNOW_KEY=<key> python3 scripts/indexnow.py

# 5. 周报骨架
python3 scripts/weekly_report.py

# 6. 生成并校验上线资产包（dist/）
python3 scripts/build_assets.py && python3 scripts/verify_dist.py
python3 scripts/verify_dist.py --live   # 部署后探测 /blog /llms-full.txt /feed.xml

# 7. 测试
python3 -m unittest discover tests
```

> 依赖：Python 3.10+、curl；不需要安装第三方包。

## 核心原则

- **真实优先**：不编造认证、客户案例、参数或排名数据；所有产品声明以站点规格表与 `docs/10-site-facts.md` 为准。
- **先修复再扩量**：先解决收录/技术问题，再上内容与链接。
- **GEO 与 SEO 同源**：能被搜索引擎理解的页面，才更容易被 AI 引用；结构化数据、可提取答案块、实体一致性是共同底座。
- **数据可追溯**：每个结论都对应审计快照或 GSC/GA4 导出，缺少权限的指标标注「待接入」，不估算。

## 相关仓库

- `kttx007/Guangyan-GEO`：GUANGYAN 品牌 SEO/GEO 方法论、站点组合与试点项目管理（主仓）。
- 本仓库聚焦 **iguangyan.com 单站运营**：审计、内容、内链外链、收录、日志与数据。
