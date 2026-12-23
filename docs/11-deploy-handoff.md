# 11 · 资产包上线交接（建站侧）

> 目标：把本仓库 `dist/` 与 `content/` 的交付物上线到 `https://www.iguangyan.com`，使 `/blog`、`/llms-full.txt`、`/feed.xml` 从 404 变为 200，并完成 64 页 meta 压缩。
> 生成命令：`python3 scripts/build_assets.py`；校验：`python3 scripts/verify_dist.py`。

## 1. 交付清单

| 交付物 | 来源 | 上线位置 |
|---|---|---|
| 64 页新 title / description | `dist/meta-rewrite.csv`（`new_title` / `new_desc` 两列） | 各页面 `<title>`、`<meta name="description">`、`og:title`、`og:description` |
| 博客文章（14 篇） | `content/blog/*.md` | `/blog/<slug>` |
| 博客索引 | — | `/blog` |
| Article / FAQPage / BreadcrumbList JSON-LD | `dist/jsonld/<slug>.json` | 对应文章页 `<script type="application/ld+json">` |
| RSS | `dist/feed.xml` | `/feed.xml`，并在 `<head>` 加 `<link rel="alternate" type="application/rss+xml" href="/feed.xml">` |
| 全站 LLM 索引 | `dist/llms-full.txt` | `/llms-full.txt`，并在 `/llms.txt` 增加链接 |
| sitemap | `dist/sitemap.xml` | `/sitemap.xml`（含 `/blog` 与全部文章及 lastmod） |
| 路由清单 | `dist/routes.txt` | 供建站侧确认全部路由已创建 |
| 品类页扩写稿（13 页） | `content/pages/*.md` | 对应 `/products/<slug>` 正文区（≥500 词 + 表格 + FAQ） |

## 2. 上线步骤

1. **博客路由**：新增 `/blog`（列表，按 `date` 倒序）与 `/blog/[slug]`（正文，Markdown 渲染）。每篇：`<title>` 用 frontmatter `title`，description 用 `description`，canonical 用 `canonical`，注入 `dist/jsonld/<slug>.json`。
2. **RSS 与 sitemap**：把 `dist/feed.xml`、`dist/sitemap.xml` 作为静态文件输出；确认 `/sitemap.xml` 中文章 `lastmod` 与 frontmatter `updated` 一致。
3. **llms-full.txt**：输出 `dist/llms-full.txt`；在 `/llms.txt` 增加 `Blog` 与 `Full reference` 两个链接。事实变更时先改 `docs/10-site-facts.md` 再重新生成。
4. **Meta 压缩**：按 `dist/meta-rewrite.csv` 替换 64 页 title/description（`source=manual` 为人工审校稿）。替换时注意 HTML 实体（`&amp;` 在 CSV 中已按原文保留）。
5. **品类页扩容**：把 `content/pages/<slug>.md` 正文合并进对应品类页模板，保留原有产品列表模块；FAQ 同步输出 FAQPage JSON-LD。
6. **内链**：文章内链已使用绝对 URL 并指向现存页面；上线后跑 `python3 scripts/linkgraph.py` 确认入链提升。
7. **收录提交**：部署后在站点根目录放置 IndexNow `<key>.txt`，然后
   `INDEXNOW_KEY=<key> python3 scripts/indexnow.py --dry-run` 确认 URL 列表，再去掉 `--dry-run` 提交；GSC / Bing 各请求一次收录。
8. **日志**：把上线日期与变更写入 `CHANGELOG.md`（站点发布日志）。

## 2.1 同步发布要求（博客内链）

14 篇文章之间存在 9 条文章→文章内链（涉及 4 篇文章指向 5 篇文章）。文章路由 `/blog/<slug>` 上线前这些链接均返回 404，因此**必须一次性同步发布全部 14 篇文章与 `/blog` 索引**，不能只发单篇。发布前在预发布环境复测：

```bash
# 检查全部文章内链目标可访问（200）
python3 - <<'EOF'
import re, subprocess
from pathlib import Path
for p in sorted(Path("content/blog").glob("*.md")):
    for u in sorted(set(re.findall(r"\((https://www\.iguangyan\.com/blog/[a-z0-9-]+)\)", p.read_text()))):
        code = subprocess.run(["curl","-sS","-o","/dev/null","-w","%{http_code}","-L","-m","20",u],capture_output=True,text=True).stdout
        print(code, p.stem, "->", u.rsplit("/",1)[1])
EOF
```

另：两篇试点（选型指南 + fusion-splicer 品类页）已通过海豚的选型与询价入口验收。询价入口目前只验证到 `/contact` 可访问（200），表单提交与 GA4 事件归因需在预发布环境验证后接入。

## 3. 上线后验收（逐条可执行）

```bash
python3 scripts/verify_dist.py --live     # /blog /llms-full.txt /feed.xml /llms.txt /sitemap.xml 均须 200
python3 scripts/audit_site.py             # 重跑全站审计，对比 data/site-crawl/audit-2026-12-22.json
python3 scripts/linkgraph.py              # 产品页平均入链
python3 scripts/check_content.py          # 14 篇文章 0 问题
python3 scripts/check_pages.py            # 13 个品类页 0 问题
```

| 指标 | 基线 2026-12-22 | 上线验收目标 |
|---|---|---|
| `/blog`、`/llms-full.txt`、`/feed.xml` | 404 | 200 |
| title > 60 字符 | 7 页 | 0 |
| description > 160 字符 | 63 页 | 0 |
| 博客文章 | 0（4 篇草稿） | 14 篇已发布 |
| 品类页正文 < 300 词 | 13 个品类页全部 | 0 |
| FAQPage Schema | 2 页 | 博客 + 品类页 ≥ 20 页 |

## 4. 当前无权限项（标注「待接入」，不估算）

- GSC（域名资源）、Bing Webmaster Tools、GA4：需站点所有者授权后填真实基线。
- IndexNow key 文件：需站点根目录写入权限。
- 官方 LinkedIn / YouTube / Alibaba / Made-in-China 链接：需真实账号，用于 `Organization.sameAs` 与站外分发；**不得虚构**。
- 线上 Next.js 源码仓与部署权限：本仓只产出可导入资产，不直接改线上代码。

## 5. 回滚

所有改动均为页面级文本/静态文件替换，无数据库变更。回滚 = 恢复上一版 title/description 与路由配置；`dist/` 可随时由 `scripts/build_assets.py` 重新生成。
