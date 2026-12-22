# 05 · 内链建设方案

## 1. 当前内链图谱（2026-12-22 实测）

工具：`python3 scripts/linkgraph.py`，基于 `data/site-crawl/audit-2026-12-22.json`。

- 页面总数：64；内链目标：64；**孤岛页：0**（每个页面至少 1 条入链）
- 断链：**0**
- 导航/页脚链接高度集中：10 个核心页面（` /`、`/products`、`/solutions`、`/products/*` 品类页等）入链 63，来自全站头部/页脚
- 产品详情页入链稀疏：最低 1 条（仅来自所属品类页），多数仅 1–2 条
- 具体低入链页面：
  - 1 条入链：`b5-visual-fault-locator`、`b5s-visual-fault-locator`、`g11-optical-power-meter`、`g12-optical-power-meter`、`otdr-ot`、`optical-fiber-identifier-s2`、`fiber-optic-transceiver-sfq`
  - 2 条入链：`g10`、`b4`、`p1`、`p2`、`q1`、`q1s`、`x1`、`x2` 等

诊断：结构健康但**深度不够**——产品页之间、产品页与内容页之间缺少上下文链接，权重难以下沉到具体型号，用户也难以横向探索。

## 2. 目标内链结构

```
首页 ──→ 品类页(13) ──→ 产品页(45)
 │           │              │
 │           └─→ 博客指南 ───┘  (双向上下文链接)
 └──→ /solutions ──→ 场景相关型号
 └──→ /faq ──→ 相关品类/型号
 └──→ /about, /contact (转化)
```

规则：
- 每个产品页 ≥ 5 条入链（1 品类页 + 2 相关型号 + 1–2 博客/解决方案）
- 每个品类页 ≥ 3 条博客文章入链
- 每篇博客文章 → 1 品类页 + 2–3 型号页 + 1–2 相关文章
- 锚文本用描述性文字（如 `core alignment fusion splicer K5`），不用 `click here` / `more`
- 每页内链 4–10 条（正文内），不堆砌；相关性与用户体验优先

## 3. 具体落地位置

### 3.1 品类页（13 个）
在规格列表下方增加两个模块：
1. **Model Comparison / Related Models**：表格列出该品类全部型号（核心差异 + 「View specs」链接到每个产品页），解决当前型号页仅 1 条入链的问题。
2. **Guides & How-to**：2–3 条内链到相关博客文章（博客上线后）。

### 3.2 产品详情页（45 个）
现有 `Related Models` 模块保留并增强：
1. 增加 **「Which model fits your job?」** 小段，链接到 1–2 个相邻型号 + 品类页。
2. 增加 **「Application & Guides」**：链接到 1–2 篇相关博客 + `/solutions` 对应场景。
3. 增加 **「Common questions」** FAQ（同时上 FAQPage Schema，见 `docs/01` P1-3）。
4. 产品页面包屑已是 BreadcrumbList，保持。

### 3.3 博客文章
按 `content/templates/article.md` 模板：正文自然插入 4–6 条内链，文末「Related products / Related guides」模块。

### 3.4 /solutions 与 /faq
- `/solutions`：四大场景（FTTH access、backbone、field testing、OEM）每个场景至少链接 3–5 个对应型号页与 1 篇指南。
- `/faq`：每条答案中自然链接到对应品类/型号页或 `/contact`。

### 3.5 页脚（站点全局）
现有导航已覆盖 13 个品类页；博客上线后新增 `Guides` / `Resources` 栏目（指向 `/blog`、`/faq`、`/llms.txt`）。不要把所有产品页塞进页脚。

## 4. 锚文本规范示例

| 场景 | 推荐锚文本 | 避免 |
|---|---|---|
| 品类页 | `6-motor core-alignment fusion splicers` | `splicers`, `click here` |
| 具体型号 | `K5 fusion splicer specifications` | `K5`, `this product` |
| 博客 | `how to choose a fusion splicer for FTTH` | `read more` |
| 解决方案 | `FTTH field testing tool kit` | `solutions` |

## 5. 验收

```bash
python3 scripts/linkgraph.py            # 输出入度分布与低入链页
python3 scripts/audit_site.py           # 内链目标数、断链
```

目标（博客上线 + 内链模块完成后）：
- 产品页平均入链 ≥ 5
- 无入链 ≤ 2 的产品页
- 断链始终 = 0
- 每篇文章内链 4–6 条

## 6. 禁止事项

- 不做无关页面互链、不做链接农场、不批量交换首页友情链接
- 不用隐藏链接、JS 跳转欺骗爬虫
- 跨站互链（与 kaitengtx.com 等自有站）需标注关系，且仅在上下文有用时添加；避免跨域名 canonical 自动互指
