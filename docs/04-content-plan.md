# 04 · 内容集群与 12 周内容日历

> 内容阵地：`content/blog/*.md`（Markdown + frontmatter），由站点侧渲染到 `/blog/[slug]`。
> 发布后：更新 sitemap `lastmod`、`llms.txt`、`llms-full.txt`，提交 IndexNow，GSC 请求收录。
> 写作规范见 `docs/02-geo-playbook.md` §3；模板见 `content/templates/`。

## 1. 内容支柱（Pillars）

| 支柱 | 核心品类页 | 文章数目标 | 商业价值 |
|---|---|---|---|
| Fusion Splicing | `/products/fusion-splicer` | 4 | 高（核心营收品类） |
| Fiber Testing | `/products/otdr`, `/opm`, `/vfl` | 4 | 高（采购频次高） |
| FTTH & Field Work | `/solutions`, `/products/multimeter` | 2 | 中高（套装/连带销售） |
| PON Maintenance | `/products/pon-opm` | 1 | 中高（运营商运维） |
| Laser Measurement | `/products/laser-rangefinder` | 1 | 中（独立小集群） |

## 2. 12 周内容日历

| 周 | 文章 slug | 主关键词 | 支柱 | 状态 |
|---|---|---|---|---|
| W1 | `how-to-choose-fiber-optic-fusion-splicer` | how to choose fiber optic fusion splicer | Fusion | 草稿已备 |
| W1 | `fusion-splicer-vs-mechanical-splice` | fusion splicer vs mechanical splice | Fusion | 草稿已备 |
| W2 | `ftth-installation-tools-checklist` | FTTH installation tools checklist | FTTH | 草稿已备 |
| W2 | `opm-vs-pon-power-meter` | optical power meter vs PON power meter | Testing | 草稿已备 |
| W3 | `how-to-use-visual-fault-locator` | how to use a visual fault locator | Testing | 待写 |
| W4 | `how-to-read-otdr-trace` | how to read an OTDR trace | Testing | 待写 |
| W5 | `causes-of-high-splice-loss` | causes of high splice loss | Fusion | 待写 |
| W6 | `fiber-cleaver-blade-replacement` | fiber cleaver blade replacement | Fusion | 待写 |
| W7 | `otdr-vs-vfl-fiber-testing` | OTDR vs VFL | Testing | 待写 |
| W8 | `gpon-vs-xgs-pon-testing` | GPON vs XGS-PON testing | PON | 待写 |
| W9 | `laser-rangefinder-vs-rangefinder-telescope` | laser rangefinder vs rangefinder telescope | Laser | 待写 |
| W10 | `fusion-splicer-electrode-maintenance` | fusion splicer electrode maintenance | Fusion | 待写 |
| W11 | `fiber-optic-loss-budget-basics` | fiber optic loss budget | Testing | 待写 |
| W12 | `oem-custom-fiber-optic-instruments` | OEM fiber optic instruments | Commercial | 待写 |

## 3. 每篇文章交付标准（Checklist）

- [ ] ≥ 1,200 词（支柱页 ≥ 1,800 词），正文非模板化
- [ ] frontmatter 完整：`title`、`slug`、`description`(140–155)、`date`、`updated`、`author`、`cluster`、`primary_keyword`、`schema`
- [ ] 开头 40–60 词直接答案块
- [ ] 至少 1 张对比表或参数表（数据来自官网规格）
- [ ] 至少 3 条真实 FAQ（同步 FAQPage JSON-LD）
- [ ] 4–6 条站内链接（1 品类页 + 2–3 型号页 + 1–2 相关文章）
- [ ] 2–3 条权威外链引用（ITU-T、TIA、FS/CommScope 技术文档等，不链竞品销售页）
- [ ] H1 唯一，H2/H3 层级合理，短段落，移动可读
- [ ] 图片 WebP + 描述性 alt + 明确宽高
- [ ] `python3 scripts/check_content.py` 通过
- [ ] 事实核对：所有参数、认证、公司信息对照 `docs/10-site-facts.md`
- [ ] 作者与日期真实；AI 辅助写作需人工审校后发布

## 4. 薄页面扩容同步进行（与博客并行）

每周除 1–2 篇博客外，从 48 个薄页面里挑 4–6 个按 `docs/01-technical-seo-audit.md` P0-2 模板扩容，优先 13 个品类页。

## 5. 内容更新与再优化

- 每季度复盘 GSC 数据：点击高但排名 4–10 的页面优先更新（刷新日期、补新问答、加内链）。
- 产品型号更新时同步更新产品页、`llms.txt`、`llms-full.txt`、Schema 与 CHANGELOG。
- 不删除仍有外链的旧 URL；如必须变更，保留 301 映射。
