# 07 · 搜索引擎收录 SOP

> 收录是排名与 AI 引用的前提。本文档覆盖 Google、Bing、IndexNow、AI 爬虫与发布后校验。

## 1. 前置条件（已具备）

- `robots.txt` 200，`Allow: /`，显式放行 GPTBot / OAI-SearchBot / ChatGPT-User / ClaudeBot / Claude-Web / PerplexityBot / Google-Extended / Applebot-Extended / Bingbot
- `sitemap.xml` 200，含 64 个 URL 与 `<image:image>` 标记
- 64/64 页面 canonical 指向自身，无 noindex，无断链
- HTTPS + HSTS 已开启

## 2. 待接入（需站点所有者权限）

| 平台 | 用途 | 验证方式 |
|---|---|---|
| Google Search Console（域名资源 `iguangyan.com`） | 收录/索引/排名/查询/核心网页指标 | DNS TXT 记录 |
| Bing Webmaster Tools | 收录 + IndexNow + Bing 排名 | 从 GSC 一键导入或 DNS TXT |
| GA4 | 流量与转化 | GTM 或代码安装 |
| IndexNow Key | 新/改页面即时推送 | 站点根目录放置 `<key>.txt` |

## 3. 首次全站收录检查（接入 GSC/Bing 后）

1. GSC → 索引 → 页面：记录「已编入索引」/「已发现 – 尚未编入索引」/「已抓取 – 尚未编入索引」数量。
2. 在 GSC 搜索框输入 `site:www.iguangyan.com` 查看收录数；与 sitemap 64 对比。
3. 对「已抓取 – 尚未编入索引」按原因处理：
   - 内容重复/薄 → 按 `docs/01` 扩容
   - 抓取预算/优先级 → 内链加强、sitemap lastmod 更新
   - 软 404 / 重定向链 → 修复
4. Bing Webmaster → 站点探索 → 提交 sitemap，检查索引状态。
5. 记录基线到 `data/indexing/YYYY-MM-DD.md`。

## 4. 发布新页面 / 更新页面 SOP

每次上线新页面（尤其是博客文章）按顺序执行：

```bash
# 1. 本地校验
python3 scripts/check_content.py

# 2. 部署后确认 HTTP 200 + canonical + schema
python3 scripts/audit_site.py        # 或针对单页 curl -I

# 3. 更新 sitemap.xml（含该 URL 的 lastmod=今天）
# 4. 更新 llms.txt（新增 Guides 条目）与 llms-full.txt
```

5. **IndexNow 即时推送**（比等待爬虫快数小时至数天）：
```bash
INDEXNOW_KEY=<your-key> python3 scripts/indexnow.py --dry-run
INDEXNOW_KEY=<your-key> python3 scripts/indexnow.py
```
   - 站点根目录需存在 `https://www.iguangyan.com/<key>.txt`，内容为 key 字符串。
   - 推送端点：`https://api.indexnow.org/indexnow`（同时通知 Bing/Yandex 等）。
6. **GSC 请求编入索引**：URL 检查 → 输入完整 URL → 请求编入索引（每日有配额，优先新文章和重大更新页）。
7. **Bing Webmaster → URL 提交**（或由 IndexNow 自动处理）。
8. 1–2 周后复查 GSC 索引状态；未收录则检查抓取失败、robots、canonical、内容质量。

## 5. 全站定期任务

| 频率 | 动作 |
|---|---|
| 每周 | 跑 `scripts/audit_site.py`，检查新增 404/5xx、canonical 异常、薄页面 |
| 每周 | 提交新增/重大更新 URL 到 IndexNow + GSC |
| 每月 | 导出 GSC 索引覆盖率报告，对比 sitemap URL 数，清理「已排除」异常 |
| 每季度 | 检查旧 URL 重定向、sitemap 中已删除页面、hreflang（如启用多语言） |

## 6. 排除项与常见坑

- **不要把 noindex 页面放进 sitemap**（当前 sitemap 干净）。
- **canonical 自指**，不要把所有页面 canonical 到首页。
- **www 与非 www**：当前 canonical 统一 `https://www.iguangyan.com`，确保 301 从 `https://iguangyan.com` 到 `www` 且无重定向链。
- **lastmod 别造假**：只对该页真实修改日期更新，避免全站一次性刷日期导致爬虫忽略。
- **不要频繁改 URL**：确需改则保留 301 至少 1 年，并更新 sitemap 与内链。
