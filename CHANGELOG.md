# Changelog

本文件记录两类变更：
- **站点发布日志**：iguangyan.com 线上页面/结构/内容变更（按日期倒序）。
- **仓库维护日志**：本仓库文档、脚本、数据与自动化变更。

格式参考 Keep a Changelog；日期为北京时间（UTC+8）。

## 2026-12-23 — 仓库维护日志（麋鹿 / claude）

### Added
- 上线资产管线：`scripts/build_assets.py` 从审计 JSON + `content/` 生成 `dist/llms-full.txt`、`dist/feed.xml`、`dist/jsonld/*.json`（BlogPosting + BreadcrumbList + FAQPage）、`dist/meta-rewrite.csv`（64 页 title ≤60 / description ≤155）、`dist/sitemap.xml`（79 URL，含 `/blog` 与 14 篇文章 lastmod）、`dist/routes.txt`。
- 校验与测试：`scripts/verify_dist.py`（含 `--live` 探测）、`scripts/check_pages.py`、`tests/`（19 项 unittest）；CI `content-check.yml` 增加测试、品类页校验与资产包构建校验。
- 内容交付：新增 W3–W12 共 10 篇博客（1452–2246 词），4 篇既有草稿补足至 ≥1200 词；新增 13 个品类页扩写稿（780–1100 词，含表格与 FAQ）。
- `data/meta-rewrites.csv`：64 页人工审校 meta 重写稿。
- `docs/11-deploy-handoff.md`：建站侧上线步骤与验收清单。

### Verification
- `python3 -m unittest discover tests` → 19 项通过。
- `python3 scripts/check_content.py` → 14 篇 0 问题；`check_pages.py` → 13 页 0 问题。
- `python3 scripts/build_assets.py && python3 scripts/verify_dist.py` → 通过。
- `verify_dist.py --live` → `/blog`、`/llms-full.txt`、`/feed.xml` 仍为 404（待建站侧部署）。

## 2026-12-22 — 站点发布日志

### 新增
- 建立 `iguangyan.com` 运营仓库，完成首次全站技术审计（64 页）。
- 产出 SEO/GEO 全套运营文档：战略、技术审计、GEO 手册、关键词地图、内容计划、内链、外链、收录、数据、90 天路线、站点事实库。
- 建立数据资产：关键词库、内容日历、外链目标、AI 搜索监测 prompt 集。
- 上线 4 篇博客草稿（待建站侧发布）：选型指南、熔接 vs 机械接续、FTTH 测试工具指南、OPM vs PON 功率计。

### 已知待办（站点侧）
- [P0] `/blog` 返回 404，需上线博客路由与 Article Schema。
- [P0] 48/64 页面正文 < 300 词，需补充选购/应用/FAQ 内容。
- [P1] 63/64 页面 meta description 超过 160 字符。
- [P1] 7 个页面 title 超过 60 字符。
- [P1] FAQPage Schema 仅 2 页，需扩展到核心产品页。
- [P1] `llms-full.txt` 404；`/feed.xml` 404。
- [P2] 接入 GSC / Bing Webmaster / GA4 数据（待权限）。

## 2026-12-22 — 仓库维护日志

### Added
- 审计脚本 `scripts/audit_site.py`、内链分析 `scripts/linkgraph.py`、内容校验 `scripts/check_content.py`、IndexNow `scripts/indexnow.py`、周报 `scripts/weekly_report.py`。
- GitHub Actions：每周 SEO 审计（自动提交报告）、内容校验。
- Issue 模板：SEO 任务、内容需求、关键词机会。
- 2026-12-22 全站审计基线（`data/site-crawl/audit-2026-12-22.{json,md}`）。
