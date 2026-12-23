# Changelog

本文件记录两类变更：
- **站点发布日志**：iguangyan.com 线上页面/结构/内容变更（按日期倒序）。
- **仓库维护日志**：本仓库文档、脚本、数据与自动化变更。

格式参考 Keep a Changelog；日期为北京时间（UTC+8）。

## 2026-12-24 — 站点发布日志（Wave 2B Batch 1 电影级 AI 旗舰视觉正式上线，岩羊+Grok Bot+河鼓+毕宿）

### 线上部署（`https://www.iguangyan.com`，生产 commit `934bfcf`，回滚标签 `pre-wave2b1-20261223`）
- **全面切换纯 AI 参考图生图路线**（废止抠图拼图，按 `kt-image-forge` Brand OS v2.2 执行）：
  - **官网首页 Hero**：上线 `gemini-nano-banana-3` 带 K6 真机参考图直出的 Brand OS v2.2 明亮建筑棚拍主视觉 `homepage-hero-k6-v22.webp`（47KB），新加坡端 Chromium 实测桌面与手机双端截图确认机身完整、零漂浮、无文字遮挡。
  - **熔接机品类页 `/products/fusion-splicer`**：上线 Grok Bot 实出并经河鼓 8.0 分审定的宽幅电弧微距横幅 `category-fusion-splicer-banner.webp`（76KB）。
  - **博客头条与 2 篇核心长文**：`/blog`、`oem-custom-fiber-optic-instruments`（8.0 分）、`how-to-choose-fiber-optic-fusion-splicer`（8.5 分）上线满幅杂志级实景封面 WebP（51–59KB，缩略图 23–27KB），正文内保留工程 SVG 图解。
- **公网验收与状态**：公网两轮验收 **104/104 全绿**，`POST /api/public/inquiry` 正常，磁盘 77%（16G 可用），内存 3.6G 可用。

## 2026-12-23 — 站点发布日志（Wave 2A 审美/SVG/首页转化升级正式上线，岩羊设计+统筹 / 毕宿新加坡落地 / 北落标杆拆解 / 河鼓审计）

### 线上部署（`https://www.iguangyan.com`，生产 commit `a2a9d7f`，回滚标签 `pre-wave2a-20261223`）
- **首页 `/` 止漏询盘**：首屏 H1 下新增 4 枚工厂量化信任徽章（Since 2013 · 2,600 m² · OEM from 10 Units · 3-Year Warranty）；品类区下新增双栏「Factory-Direct Quote & OEM Customization」转化区，嵌入 `oem-customization-flow.svg`、WhatsApp 直达按钮、Email Sales 与 `<InquiryForm>`（修复原首页 0 表单 / 0 WhatsApp 断点）。
- **9 张品牌蓝工程矢量 SVG 全站入驻**（`/images/diagrams/*.svg`，全部通过 XML 无障碍 + 最小字号 18px + PIL 字体宽度零溢出单测）：
  - 5 张由北落按河鼓一轮评审重做 + 岩羊复检微调：`loss-budget-worked-example.svg`、`otdr-trace-anatomy.svg`、`fusion-splicing-6-steps.svg`、`pon-test-points.svg`、`fault-locator-decision-tree.svg`。
  - 4 张由岩羊（Gemini 设计席）按统一视觉规范补齐：`fusion-vs-mechanical-splice.svg`、`opm-vs-pon-connection.svg`、`cleaver-blade-rotation.svg`、`oem-customization-flow.svg`。
- **博客详情模板升级（1 处改动覆盖 14 篇）**：桌面 ≥1280px 升级为 `70ch + 300px` 双栏阅读（右栏 Sticky TOC 共 114 个实测锚点 + Sticky 询价/WhatsApp 卡），正文加具名工程审核卡与 1–2 张匹配技术 SVG，表头改为 `#EFF6FF` 极简工业风 + 首列 sticky，移动端增加轻量吸底双按钮询盘条。
- **博客列表 `/blog` 升级**：新增顶部双栏 Featured Guide 头条卡、全部 14 张卡片配 16:9 视觉缩略图区（后续可无缝切 GPT 锁型场景 WebP），并注入 `CollectionPage` + `ItemList` JSON-LD。
- **13 个品类页 + 工具页打磨**：品类页新增对应技术图解与结构化选购指南区块；`/tools/fiber-toolkit/` 补齐显式 `<h1>`（消除全站最后 1 条审计告警）。
- **验收与资源**：公网两轮验收 **98/98 全绿**（含 9 张 SVG），`POST /api/public/inquiry` 校验正常，磁盘稳定 76%（16G 可用），内存 3.7G 可用。

## 2026-12-23 — 站点发布日志（第一阶段正式上线，岩羊统筹 / 毕宿新加坡落地 / 河鼓与北落协同）

### 线上部署（`https://www.iguangyan.com`，生产 commit `fc1cb17`，回滚标签 `pre-seo-geo-20261223`）
- 上线 `/blog` 与 14 篇已发布长文（`2026-11-17`～`2026-12-21`，含 `BlogPosting` + `BreadcrumbList` + `FAQPage` JSON-LD、工厂信任锚点、WhatsApp/Email/页内 `InquiryForm`）。
- 13 个品类页全量上线选购指南、对比表、可见 FAQ 手风琴与 `FAQPage` JSON-LD，保留全部 45 款产品卡片。
- 全站 64 页 Meta Title & Description 替换为人工审校压缩稿，并新增 RSS `<link>` 声明。
- 上线 `/tools/fiber-toolkit/` 免费光纤计算器，顶部导航新增 `Blog` / `Tools`，页脚新增 `Resources`，`/contact?product=` 支持产品预填。
- `/llms-full.txt`、`/feed.xml` 上线 200；`/sitemap.xml` 扩展至 80 URL（含 160 条产品图）；`/llms.txt` 纳入博客与计算器索引。
- 服务器轻量清理：旧备份目录 62M → 1.3M，回收日志 1.5G，系统盘使用率 80% → 76%（可用 16G）。

### 上线前后实测对比（`audit_site.py` + `geo_radar.py`，2026-12-22 vs 2026-12-23）
- Sitemap 页面：64 → **80**（80/80 HTTP 200，0 断链，80/80 JSON-LD 覆盖）。
- 平均正文词数：297.6 → **718.9**（+141.6%）；13 个品类页薄页归零（13 → **0**）。
- Meta Description > 160 字符：63 页 → **0 页**；实际渲染 Title > 60 字符：7 页 → **0 页**。
- GEO 可提取性雷达均值（38 核心页）：53.0 → **85.8**（`/products/fusion-splicer` 46 → **95**，高于 Fujikura/Wikipedia 基准 72；14 篇博客 95–100 分；13 个品类页 92–95 分）。
- 询盘接口 `POST /api/public/inquiry` 公网实测校验正常。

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
