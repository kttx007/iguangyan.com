# 03 · 关键词地图

> 目标：把每个搜索意图映射到**唯一一个承接 URL**，避免自相竞争（keyword cannibalization）。
> 数据文件：`data/keywords.csv`（可按搜索量、难度、意图导入/更新；当前未接入关键词工具，搜索量与难度留空/待填，不编造数字）。

## 1. 关键词分层与 URL 映射

### 1.1 品牌词（Brand）
| 关键词 | 意图 | 承接 URL | 优先级 |
|---|---|---|---|
| GUANGYAN / iguangyan / iguangyan.com | 导航 | `/` | P0 |
| GUANGYAN fusion splicer | 品牌+品类 | `/products/fusion-splicer` | P0 |
| GUANGYAN OTDR / OPM / VFL | 品牌+品类 | 对应品类页 | P1 |
| Shenzhen Kaiteng Communication | 实体核实 | `/about` | P1 |

### 1.2 核心品类词（Money / Category）
| 关键词 | 承接 URL | 当前页面状态 |
|---|---|---|
| fiber optic fusion splicer / core alignment fusion splicer | `/products/fusion-splicer` | 薄(需扩写) |
| optical power meter / fiber optic power meter | `/products/opm` | 薄 |
| visual fault locator / VFL / fiber fault locator | `/products/vfl` | 薄 |
| OTDR / optical time domain reflectometer | `/products/otdr` | 极薄(168词) |
| all-in-one fiber multimeter | `/products/multimeter` | 薄 |
| PON optical power meter / GPON power meter | `/products/pon-opm` | 薄 |
| stabilized light source / fiber light source | `/products/light-source` | 薄 |
| fiber optic cleaver / precision fiber cleaver | `/products/cleaver` | 极薄(188词) |
| optical fiber identifier / live fiber identifier | `/products/fiber-identifier` | 极薄 |
| fiber optic transceiver / media converter | `/products/transceiver` | 极薄 |
| network cable tester / PoE tester | `/products/network-tester` | 极薄 |
| laser range finder / laser distance meter | `/products/laser-rangefinder` | 薄 |
| rangefinder telescope / laser rangefinder monocular | `/products/rangefinder-telescope` | 薄 |

### 1.3 型号词（Product / Transactional）
45 个产品详情页各承接「型号 + 品类」词，例如：
- `K5 fiber optic fusion splicer` → `/products/fusion-splicer/k5-fiber-optic-fusion-splicer`
- `G7 optical power meter` → `/products/opm/g7-optical-power-meter`
- `B3 visual fault locator` → `/products/vfl/b3-visual-fault-locator`
- `OTDR OT` → `/products/otdr/otdr-ot`
- `J1 laser range finder` → `/products/laser-rangefinder/j1-laser-range-finder`

原则：型号页 title/H1/Product Schema `name` 统一用「型号 + 品类英文全称」，不与品类页完全同词。

### 1.4 采购/商业词（Commercial）
| 关键词 | 承接 URL | 说明 |
|---|---|---|
| fiber optic equipment manufacturer / factory | `/about` | 强化 2013 工厂、2,600 m²、ISO9001 |
| OEM fusion splicer / private label fiber optic instruments | `/solutions` + `/faq` | 10 pcs OEM，logo/开机画面/外壳颜色 |
| fiber optic test equipment supplier China | `/about` → `/contact` | 实体一致性 |
| fusion splicer MOQ / payment terms / warranty | `/faq` | 已含 FAQPage Schema |
| low MOQ fiber optic tools | `/faq` | 1 pc 零售 / 10 pcs OEM |

### 1.5 长尾问题词（Blog，待建 `/blog`）
| 关键词 / 问题 | 承接文章 | 状态 |
|---|---|---|
| how to choose a fiber optic fusion splicer | `how-to-choose-fiber-optic-fusion-splicer.md` | 草稿 |
| fusion splicer vs mechanical splice | `fusion-splicer-vs-mechanical-splice.md` | 草稿 |
| FTTH installation tools checklist | `ftth-installation-tools-checklist.md` | 草稿 |
| optical power meter vs PON power meter | `opm-vs-pon-power-meter.md` | 草稿 |
| how to use a visual fault locator | 计划第 5 周 | 待写 |
| how to read OTDR trace / event loss | 计划第 6 周 | 待写 |
| causes of high splice loss | 计划第 7 周 | 待写 |
| fiber optic cleaver blade replacement | 计划第 8 周 | 待写 |
| OTDR vs VFL: which to use | 计划第 9 周 | 待写 |
| GPON vs XGS-PON testing | 计划第 10 周 | 待写 |
| laser rangefinder vs rangefinder telescope | 计划第 11 周 | 待写 |
| fusion splicer electrode maintenance | 计划第 12 周 | 待写 |

## 2. 意图冲突检查规则

- 品类词只指向品类页，博客不抢「buy fusion splicer」这类纯交易词，改攻「how / vs / guide / troubleshoot」。
- 型号词只指向对应产品页；博客中提及型号时链接回产品页。
- 若某关键词出现两个 URL 同时排名或互相链接为唯一关联，视为竞食，需要用 canonical 或调整标题/内容定位解决。

## 3. 关键词库维护

`data/keywords.csv` 字段：
`keyword,cluster,intent,primary_url,secondary_url,priority,search_volume,difficulty,notes`

接入 Ahrefs / Semrush / GSC 后，按月把真实搜索量、点击、平均位置补入 `search_volume`、`difficulty`，并新增 GSC 已展现但未进前 10 的词（低悬果实）。

## 4. 低悬果实流程（接入 GSC 后）

1. GSC → 效果 → 筛选「平均位置 4–20」的查询。
2. 按 `primary_url` 归类，优先处理有转化意图的词。
3. 动作：补 inner link、优化 title/H1/答案块、补 FAQ、扩写内容。
4. 2–4 周后复测位置变化，记录到周报。
