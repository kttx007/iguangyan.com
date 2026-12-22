# 02 · GEO 手册（AI 搜索排名优化）

GEO = Generative Engine Optimization，目标是让 ChatGPT / Perplexity / Google AI Overviews / Copilot / Claude 等生成式引擎在回答相关问题时**把 GUANGYAN 作为可引用来源**。

GEO 与 SEO 不是两套对立做法：能清晰被爬虫抓取、实体明确、答案可提取的页面，同时也是 AI 引擎最容易引用的页面。

## 1. 站点当前 GEO 状态（2026-12-22 实测）

| GEO 要素 | 状态 | 说明 |
|---|---|---|
| robots.txt 放行 AI 爬虫 | ✅ | 已显式 Allow GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-Web、PerplexityBot、Google-Extended、Applebot-Extended |
| `llms.txt` | ✅ | 200，3,521 B，含产品/解决方案/公司/关键事实，结构清晰 |
| `llms-full.txt` | ❌ 404 | 需补完整内容版 |
| Organization Schema | ✅ | 全站 64 页，含 PostalAddress / ContactPoint |
| Product Schema | ✅ | 58 页，含属性参数 |
| FAQPage Schema | ⚠️ 仅 2 页 | 需扩展到品类/型号页 |
| 可引用答案块 | ⚠️ 部分 | 首页有 FAQ，产品页以规格表为主，缺解释性文字 |
| 第三方引用源 | 待建设 | 见 `docs/06-link-building.md` |
| AI 可见度基线 | 待采集 | 见 `data/geo-prompts.csv` |

## 2. AI 引擎如何选引用源（可操作要点）

1. **先被传统索引收录**：ChatGPT Search / Perplexity / AI Overviews 大量依赖 Bing / Google 索引；不收录 = 不会被引用。→ `docs/07-indexing.md` 是 GEO 的前置。
2. **实体一致性**：品牌名、公司名、成立年份、地址、认证、联系方式在所有页面和第三方目录保持完全一致。
   - 官方写法：`GUANGYAN`（品牌），`Shenzhen Kaiteng Communication Co., Ltd.`（制造主体），`since 2013`，`Shenzhen, China`。
   - 不要在第三方页面混用「光衍」「Kaiteng 品牌」等不一致表述。
3. **答案前置、可提取**：每个核心问题在页面前 200 词内给出 **40–60 词的直接回答**，再展开细节。AI 抽取片段偏好「问题→直接答案→证据」的结构。
4. **结构化数据**：Article / Product / FAQPage / HowTo / BreadcrumbList / Organization，且 Schema 内容必须与页面可见文本一致。
5. **原创数据与事实密度**：具体参数、对比表、流程步骤、场景建议比营销形容词更容易被引用。
6. **第三方佐证**：行业目录、YouTube 描述、经销商页面、专业社区回答中提到 GUANGYAN，会显著提高实体置信度。
7. **机器可读入口**：维护 `llms.txt`（索引 + 摘要）与 `llms-full.txt`（全文或关键页全文）。

## 3. 页面级 GEO 写作规范

### 3.1 答案块（Answer Block）
每个目标问题配一个 40–60 词段落：

```markdown
## What is a 6-motor core-alignment fusion splicer?

A 6-motor core-alignment fusion splicer aligns the fiber cores directly using six motors and image processing before arc fusion, typically achieving lower splice loss than cladding-alignment units. GUANGYAN K5 uses six-motor core alignment with 6–8 s splice time and an integrated optical power meter and VFL for FTTH and backbone work.
```

规则：第一句直接定义/回答；第二句给具体参数或差异；不放「我们领先」这类无法验证的主观语。

### 3.2 对比表（AI 最常直接引用的格式）
```markdown
| Model | Alignment | Splice time | Integrated tools | Best for |
|---|---|---|---|---|
| K5 | 6-motor core | 6–8 s | OPM + VFL | FTTH / backbone |
| M5 | ... | ... | ... | ... |
```
数据必须逐项来自官网规格表，缺失写「见规格表」，不推断。

### 3.3 FAQ 模式
每页 3–5 条真实问答，页面可见 + FAQPage JSON-LD 同步。问题用用户真实问法（含「how / which / what / vs / MOQ / certification」）。

### 3.4 文章结构模板
1. H1：明确问题/意图
2. 导语 40–60 词答案块
3. 背景/为什么重要（100–150 词）
4. 2–4 个 H2 分节（含表格、步骤、参数解读）
5. 对比/选型建议
6. FAQ（3–5 条）
7. 总结 + CTA（Request a quote / 内链到品类页与型号页）
8. 作者、发布日期、更新日期、来源引用

## 4. Schema 实施要求

| 页面类型 | 必要 Schema | 可选 |
|---|---|---|
| 首页 | Organization, WebSite, FAQPage | ItemList |
| 品类页 | CollectionPage / ItemList, BreadcrumbList, FAQPage | — |
| 产品页 | Product, BreadcrumbList, FAQPage | Offers（无公开价不写价格） |
| 博客文章 | BlogPosting / Article, BreadcrumbList, FAQPage | HowTo（教程类） |
| 联系页 | ContactPage, Organization | — |

严禁：虚假 `aggregateRating`、页面不可见的 FAQ、把竞争对手品牌写进自家 Product。

## 5. `llms.txt` 与 `llms-full.txt` 维护

- `llms.txt` 已有（3.5 KB）：`>` 块写公司一句话事实；`## Products` / `## Solutions` / `## Company` / `## Key facts` 分节，每条 `[名称](URL): 摘要`。
- 博客上线后新增 `## Guides` 节，列出全部博客文章。
- `llms-full.txt`（待建）：汇总首页 + 6 个核心页 + 全部博客文章的 Markdown 正文（去重、带标题与规范 URL），每页以 `---\nsource: <url>\n---` 分隔。
- 每次发布新文章后同步更新两个文件，纳入发布 checklist。

## 6. AI 可见度监测方法

- Prompt 集：`data/geo-prompts.csv`（20 条，覆盖品类、型号、比较、采购、品牌）。
- 频率：每月固定日期手动测一次（ChatGPT、Perplexity、Google AI Overviews、Claude 各一轮），记录：
  - 是否被提及（Mention）
  - 是否带链接（Citation）
  - 引用 URL
  - 回答中的事实是否准确（实体一致性检查）
  - 竞品被提及情况
- 输出写入 `data/geo-visibility/YYYY-MM.md`，并在月报中给出「提及率 / 引用率」。
- 注意：AI 输出有波动，单次结果仅作方向参考，以 3 个月趋势为准；不要把未经验证的猜测写成实测数字。

## 7. 30 天 GEO 快速动作

1. 上线 `/blog` + 4 篇首批文章（每篇含答案块、对比表、FAQ + Schema）。
2. 给 6 个核心品类页补 FAQ 文字 + FAQPage Schema。
3. 生成 `llms-full.txt`，`llms.txt` 加 `## Guides`。
4. 把 Organization `sameAs` 补全（LinkedIn / YouTube / Wikidata，确认真实存在后）。
5. 采集 20 条 prompt 的 AI 可见度基线。
6. 推进 5 个第三方目录/资料页，统一 NAP 与品牌事实。
